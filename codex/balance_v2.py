from __future__ import annotations

import argparse
from collections import deque
from concurrent.futures import ProcessPoolExecutor
import os
import sys
from dataclasses import asdict, dataclass
import heapq
import itertools
import json
import math
from pathlib import Path

OUT = Path(__file__).resolve().parent
IDS = "ABCDEFG"
PREREQ = (None, 0, 0, 1, 3, 4, 2)
BASE = (20, 40, 60, 30, 50, 50, 80)
N = 2880
LAYERS = 5
HEAP_CAP = 280
PILE_CAP = 2000
LIMIT = 21600.0
EPS = 1e-8
STAGES = ("Đào", "Máy", "Khuân")
GROUPS = ((0, 1, 2), (6,), (3, 4, 5))


@dataclass(frozen=True)
class Params:
    h0: float = 1.0
    m: float = 1.35
    v: float = 1.0
    r: tuple[float, ...] = (1.6,) * 7
    base: tuple[float, ...] = BASE


class Stock:
    """FIFO batches retain their layer/value while crossing a layer boundary."""
    def __init__(self):
        self.batches = deque()
        self.n = 0

    def add(self, layer, count):
        if not count:
            return
        assert isinstance(count, int) and count > 0
        if self.batches and self.batches[-1][0] == layer:
            self.batches[-1][1] += count
        else:
            self.batches.append([layer, count])
        self.n += count

    def take(self, count):
        count = min(count, self.n)
        result = []
        self.n -= count
        while count:
            layer, have = self.batches[0]
            n = min(count, have)
            result.append((layer, n))
            count -= n
            if n == have:
                self.batches.popleft()
            else:
                self.batches[0][1] -= n
        return result


class Model:
    def __init__(self, p=Params(), *, audit=False, buying=True, initial_pile=120):
        assert p.h0 > 0 and p.m > 0 and p.v > 0
        assert len(p.r) == len(p.base) == 7
        assert all(x > 0 for x in p.base) and all(x >= 1 for x in p.r)
        self.p, self.audit, self.buying = p, audit, buying
        self.t, self.cash, self.earned, self.spent = 0.0, 60.0, 0.0, 0.0
        self.levels = [0] * 7
        self.layer, self.left, self.damage = 1, N, 0.0
        self.mined, self.delivered, self.carried = 0, 0, 0
        self.initial_pile = initial_pile
        self.heap, self.pile = Stock(), Stock()
        self.pile.add(1, initial_pile)
        self.events, self.serial, self.mine_gen = [], 0, 0
        self.mine_due, self.mine_wait = math.inf, 0.0
        self.waiting, self.carriers = deque(), 0
        self.layer_times, self.entered = [], 0.0
        self.income_sum = self.bad_seconds = self.rich_seconds = 0.0
        self.shovel, self.spoon = Stock(), Stock()
        self.flying, self.checked = 0, 0
        self.phase, self.empty_since, self.paused = "load", 0.0, False

        self.bad, self.rich = True, False
        self.costs, self.open = [], []
        self.rates, self.bottleneck, self.previous_bottleneck = (), None, None
        self.changes, self.purchases = [], []

        self.max_heap, self.max_pile = 0, initial_pile
        self.mining_blocked_seconds = 0.0
        self.refresh()
        self.auto_buy()
        self.mine_wait = self.interval()
        self.set_mine(self.t + self.mine_wait)
        for _ in range(3 + self.levels[3] - self.carriers):
            self.add_carrier()
        self.metrics()

    def push(self, at, kind, payload=None):
        self.serial += 1
        heapq.heappush(self.events, (at, self.serial, kind, payload))

    def interval(self):
        return 0.64 * 0.85 ** self.levels[2] / (3 + self.levels[1])

    def speed(self):
        return 26 * 1.2 ** self.levels[5]

    def refresh(self):
        a, b, c, d, e, f, g = self.levels
        self.rates = ((3 + b) * (2 + a) / (0.64 * 0.85 ** c * self.p.h0 * self.p.m ** (self.layer - 1)),
                      (30 + 15 * g) / 3,
                      (3 + d) * (5 + 2 * e) / (90 / (26 * 1.2 ** f) + 0.3))
        low = min(self.rates)
        self.bottleneck = tuple(i for i, rate in enumerate(self.rates)
                                if math.isclose(rate, low, rel_tol=1e-10))
        if self.mined < N * LAYERS:
            # Equal capacities are one set; don't count arbitrary tie-breaking.
            if (self.previous_bottleneck is not None
                    and self.bottleneck != self.previous_bottleneck and self.t <= 3000 + EPS):
                self.changes.append((self.t, self.label()))
            self.previous_bottleneck = self.bottleneck
        self.costs = [self.p.base[i] * self.p.r[i] ** self.levels[i] for i in range(7)]
        self.open = [i for i in range(7) if self.levels[i] < 5
                     and (PREREQ[i] is None or self.levels[PREREQ[i]] >= 1)]

    def label(self):
        return "/".join(STAGES[i] for i in self.bottleneck)

    def set_mine(self, at):
        self.mine_gen += 1
        self.mine_due = at
        if math.isfinite(at):
            self.push(at, "mine", self.mine_gen)

    def add_carrier(self):
        cid = self.carriers
        self.carriers += 1
        self.push(self.t + 45 / self.speed() + 0.3, "ready", cid)

    def auto_buy(self):
        if not self.buying or self.mined >= N * LAYERS:
            return
        while self.open:
            candidates = [i for stage in self.bottleneck for i in GROUPS[stage] if i in self.open]
            if not candidates:
                candidates = self.open
            i = min(candidates, key=lambda j: (self.costs[j], j))
            price = self.costs[i]
            if self.cash + EPS < price:
                break
            old_interval = self.interval()
            fraction = (max(0.0, self.mine_due - self.t) / old_interval
                        if math.isfinite(self.mine_due) else self.mine_wait / old_interval)
            self.cash -= price
            self.spent += price
            self.levels[i] += 1
            self.purchases.append((self.t, IDS[i], self.levels[i], price))
            if i == 3:
                self.add_carrier()
            if i in (1, 2):
                if math.isfinite(self.mine_due):
                    self.set_mine(self.t + fraction * self.interval())
                else:
                    self.mine_wait = fraction * self.interval()
            self.refresh()


    def metrics(self):
        budget = self.cash + max(0, self.income_sum) * 2  # 120 s at trailing 60 s rate
        self.bad = sum(self.costs[i] <= budget + EPS for i in self.open) < 2
        self.rich = bool(self.open) and self.cash + EPS >= max(self.costs[i] for i in self.open)

    def dispatch(self):
        while self.waiting and self.pile.n:
            cid = self.waiting.popleft()
            batch = self.pile.take(5 + 2 * self.levels[4])
            self.carried += sum(n for _, n in batch)
            self.push(self.t + 45 / self.speed(), "deliver", (cid, batch))

    def mine(self):
        self.mine_due = math.inf
        hp = self.p.h0 * self.p.m ** (self.layer - 1)
        room = min(HEAP_CAP - self.heap.n, self.left)
        self.damage = min(room * hp, self.damage + 2 + self.levels[0])
        count = min(room, int((self.damage + EPS) / hp))
        self.damage = max(0, self.damage - count * hp)
        self.heap.add(self.layer, count)
        if count:
            self.empty_since = None
        self.left -= count
        self.mined += count
        self.max_heap = max(self.max_heap, self.heap.n)
        if not self.left:
            self.layer_times.append(self.t - self.entered)
            self.entered = self.t
            self.damage = 0.0
            if self.layer == LAYERS:
                return
            self.layer += 1
            self.left = N
            self.refresh()
            self.auto_buy()
            self.metrics()
        self.mine_wait = self.interval()
        self.paused = self.heap.n == HEAP_CAP
        if not self.paused:
            self.set_mine(self.t + self.mine_wait)

    def spoon_cap(self):
        return 30 + 15 * self.levels[6]

    def machine(self):
        if self.phase != "load":
            return
        fits = self.pile.n + self.flying + self.spoon.n <= PILE_CAP
        empty_long = self.empty_since is not None and self.t >= self.empty_since + 0.6
        if fits and self.spoon.n and (self.spoon.n == self.spoon_cap() or empty_long):
            self.phase = "draw"
            self.push(self.t + 0.3, "fire")
        elif self.heap.n and self.spoon.n < self.spoon_cap() and self.pile.n < PILE_CAP:
            self.phase = "scooping"
            self.push(self.t + 0.25, "throw")

    def event(self, kind, payload):
        if kind == "mine":
            self.mine()
        elif kind == "throw":
            n = min(8 + 4 * self.levels[6], self.spoon_cap() - self.spoon.n)
            for k, n in self.heap.take(n):
                self.shovel.add(k, n)
            if not self.heap.n:
                self.empty_since = self.t
                self.push(self.t + 0.6, "empty_timer")
            if self.paused and self.heap.n < 260:
                self.paused = False
                self.set_mine(self.t + self.mine_wait)
            self.push(self.t + 0.25, "fill")
        elif kind == "fill":
            for k, n in self.shovel.take(self.shovel.n):
                self.spoon.add(k, n)
            self.phase = "load"
        elif kind == "fire":
            self.phase = "fire"
            self.flying += self.spoon.n
            self.push(self.t + 0.9, "land", self.spoon.take(self.spoon.n))
            self.push(self.t + 0.3, "reset")
        elif kind == "reset":
            self.phase = "reset"
            self.push(self.t + 0.4, "load")
        elif kind == "load":
            self.phase = "load"
        elif kind == "land":
            for k, n in payload:
                self.flying -= n
                self.pile.add(k, n)
            self.max_pile = max(self.max_pile, self.pile.n)
            self.dispatch()
        elif kind == "ready":
            self.waiting.append(payload)
            self.dispatch()
        elif kind == "deliver":
            cid, batch = payload
            n = sum(count for _, count in batch)
            value = math.floor(sum(count * self.p.v ** (k - 1) for k, count in batch))
            self.carried -= n
            self.delivered += n
            self.cash += value
            self.earned += value
            self.income_sum += value
            self.push(self.t + 60, "expire", value)
            self.auto_buy()
            self.push(self.t + 45 / self.speed() + 0.3, "ready", cid)
            self.metrics()
        elif kind == "expire":
            self.income_sum -= payload
            self.metrics()
            return
        elif kind != "empty_timer":
            raise ValueError(kind)
        self.machine()

    def check_conservation(self):
        stocks = self.heap.n + self.shovel.n + self.spoon.n + self.flying + self.pile.n
        assert self.initial_pile + self.mined == stocks + self.carried + self.delivered
        assert 0 <= self.heap.n <= HEAP_CAP and 0 <= self.pile.n <= PILE_CAP
        assert self.pile.n + self.flying <= PILE_CAP
        assert 0 <= self.spoon.n + self.shovel.n <= self.spoon_cap()
        assert math.isclose(self.cash + self.spent, 60 + self.earned, abs_tol=1e-6)
        self.checked += 1

    def run(self, limit=LIMIT):
        while self.events and self.delivered < self.initial_pile + N * LAYERS:
            at, _, kind, payload = heapq.heappop(self.events)
            if kind == "mine" and payload != self.mine_gen:
                continue
            end = min(at, limit)
            dt = end - self.t
            if self.bad:
                self.bad_seconds += max(0, end - max(self.t, 60))
            if self.rich:
                self.rich_seconds += dt
            if self.paused:
                self.mining_blocked_seconds += dt
            self.t = end
            if at > limit:
                break
            self.event(kind, payload)
            if self.audit:
                self.check_conservation()
        self.check_conservation()
        complete = self.delivered == self.initial_pile + N * LAYERS
        good = 1 - self.bad_seconds / (self.t - 60) if self.t > 60 else 0
        rich = self.rich_seconds / max(self.t, EPS)
        bounds = [(180, 360)] + [(480, 900)] * 4 + [(2100, 3000)]
        times = self.layer_times + [None] * (LAYERS - len(self.layer_times)) + [self.t]
        deviations = [None if t is None else max(low-t, 0, t-high)
                      for t, (low, high) in zip(times, bounds)]
        passes = [complete and all(d == 0 for d in deviations), good + EPS >= 0.90,
                  rich <= 0.05 + EPS, len(self.changes) >= 6]
        score = sum(10 if d is None else d / low for d, (low, _) in zip(deviations, bounds))
        score += max(0, 0.90-good)/0.90 + max(0, rich-0.05)/0.05 + max(0, 6-len(self.changes))/6
        return dict(params=asdict(self.p), seconds=self.t, layer_seconds=self.layer_times,
                    time_deviations=deviations, good_fraction=good, rich_fraction=rich,
                    changes=len(self.changes), passes=passes, rank=[int(not complete), -sum(passes), score],
                    complete=complete, max_heap=self.max_heap, max_pile=self.max_pile,
                    blocked_seconds=self.mining_blocked_seconds, mined=self.mined, delivered=self.delivered)


AXES = dict(h0=[1, 1.5, 2, 3], m=[1.35, 1.8, 2.4], v=[1, 1.5, 2.25],
            r=[1.4, 1.8, 2.2], scale=[1, 4, 12, 36], g_factor=[0.5, 1, 2])


def grid(axes):
    for h0, m, v, r, scale, g_factor in itertools.product(*axes.values()):
        base = tuple(b * scale * (g_factor if i == 6 else 1) for i, b in enumerate(BASE))
        yield Params(h0, m, v, (r,) * 7, base)


def simulate(p):
    return Model(p).run()

def report(best, results):
    p = best["params"]
    n = sum(all(row["passes"]) for row in results)
    lines = [f"{n}/{len(results)} bộ số đạt cả 4 mục tiêu", "",
             "## Bộ số được chọn", "",
             ("Bộ đạt được chọn" if n else "Bộ gần nhất trong lưới") +
             f" đạt {sum(best['passes'])}/4 mục tiêu. Ưu tiên chuyến hoàn tất, rồi số mục tiêu đạt, rồi tổng sai lệch chuẩn hóa nhỏ nhất.",
             "Đồng hạng lấy bộ xuất hiện trước theo thứ tự trục h0, m, v, r, hệ số giá và hệ số riêng G.",
             "", "## Dán vào CONFIG", "", "| Khóa | Giá trị |", "|---|---:|"]
    config = dict(h0=p["h0"], m=p["m"], v=p["v"], **dict(zip(IDS, p["base"])), costGrow=p["r"][0])
    lines += [f"| {key} | {value:g} |" for key, value in config.items()]
    lines += ["", "## Thời gian từng lớp và tổng chuyến", "",
              "| Mốc | Giây | Đích (giây) | Lệch ngoài đích (giây) |", "|---|---:|---:|---:|"]
    times = best["layer_seconds"] + [None] * (5-len(best["layer_seconds"])) + [best["seconds"]]
    for label, t, bounds, d in zip(["Lớp 1","Lớp 2","Lớp 3","Lớp 4","Lớp 5","Cả chuyến"], times,
                                  ["180–360"] + ["480–900"]*4 + ["2.100–3.000"], best["time_deviations"]):
        amount = "chưa xong" if t is None else f"{t:.2f}"
        deviation = "—" if d is None else f"{d:.2f}"
        lines.append(f"| {label} | {amount} | {bounds} | {deviation} |")
    good, rich, changes = 100*best["good_fraction"], 100*best["rich_fraction"], best["changes"]
    reasons = ["Xem sai lệch từng mốc ở bảng trên.",
               f"Hai ô chờ ≤120 giây trong {good:.3f}% thời gian sau giây 60. Thiếu {max(0,90-good):.3f} điểm % so với 90%.",
               f"Ví đủ giá cao nhất trong {rich:.3f}% chuyến. Vượt ngưỡng 5% là {max(0,rich-5):.3f} điểm %.",
               f"Khâu chậm nhất đổi {changes} lần trong 3.000 giây đầu. Thiếu {max(0,6-changes)} lần."]
    lines += ["", "## Kết quả", ""]
    for i, (ok, msg) in enumerate(zip(best["passes"], reasons), 1):
        lines.append(f"{i}. {'ĐẠT' if ok else 'CHƯA'}. {msg}")
    if not n:
        if not best["passes"][0]:
            suggestion = "Cho mỗi lớp sau hướng dẫn có hệ số máu riêng để chỉnh trực tiếp những lớp lệch nhịp trong bảng. Cần quét lại trước khi áp dụng."
        elif not best["passes"][1]:
            suggestion = "Thử mở thêm cấp thứ sáu sau lớp 3 để kéo dài thời gian còn hai lựa chọn mua. Cần quét lại để đo tác động."
        elif not best["passes"][3]:
            suggestion = f"Thử hạ ngưỡng đổi khâu chậm nhất từ 6 xuống {changes} lần cho nhịp năm lớp này."
        else:
            suggestion = f"Thử ngưỡng ví đủ giá cao nhất {math.ceil(rich)}% cho chuyến năm lớp."
        lines += ["", "**Đề xuất đổi luật.** " + suggestion]
    lines += ["", "## Giả định", "",
              "- Quét đủ 1.296 bộ. h0={1;1,5;2;3}, m={1,35;1,8;2,4}, v={1;1,5;2,25}, r chung={1,4;1,8;2,2}, hệ số giá={1;4;12;36}, nhân riêng giá G thêm {0,5;1;2}.",
              "- Mỗi lớp có 2.880 viên thường. Bắt đầu với 60 tiền, 120 viên lớp 1 ở đống. Mỗi viên giữ lớp xuất xứ theo FIFO. Bỏ tọa độ, ruby, hoạt cảnh vỡ và thời gian rơi từ vách xuống bãi.",
              "- Thợ bổ lệch pha đều, mỗi nhát cách 0,64×0,85^C/(3+B) giây, gây 2+A sát thương. Giữ máu lẻ trong lớp, bỏ sát thương thừa khi đầy bãi hoặc vỡ lớp. Bãi đủ 280 thì dừng đồng hồ, dưới 260 mới chạy tiếp.",
              "- Thợ xúc khóa máy trong lượt 0,5 giây. Ở giây 0,25 lấy min(8+4G, số đá, chỗ thìa), ở giây 0,5 đá vào thìa. Chốt sức xúc lúc lấy. Ưu tiên bắn nếu đủ điều kiện trước khi mở lượt xúc kế.",
              "- Bãi rỗng liên tục 0,6 giây cho phép bắn thìa chưa đầy. Kiểm tổng đống + thìa + đang bay ≤2.000 trước khi kéo. Kéo/bật/hồi lần lượt 0,3/0,3/0,4 giây, đá rời thìa đầu pha bật, bay 0,9 giây.",
              "- Thợ khuân đi 45 điểm mỗi chiều, vận tốc 26×1,2^F chốt ở đầu chặng, nạp 0,3 giây. Thợ chờ được lấy ngay khi đống có đá. Cộng floor(tổng giá trị viên trong mẻ) khi về lò, giá trị viên lớp k là v^(k−1).",
              "- Mua tức thì ô rẻ nhất đã mở của khâu chậm nhất; nếu khâu đó hết ô, chọn rẻ nhất đang mở. Chờ đủ tiền cho ô đã chọn. Hòa giá lấy theo A–G. Giá thực, không làm tròn; trần 5 cấp/ô suốt chuyến. Ngừng mua khi phá xong lớp 5.",
              "- Công suất lý thuyết gồm đào (3+B)(2+A)/(0,64×0,85^C×h0×m^(k−1)), máy (30+15G)/3, khuân (3+D)(5+2E)/(90/(26×1,2^F)+0,3). Đếm đổi tập khâu thấp nhất theo từng lần mua/đổi lớp, tới lúc phá lớp 5 hoặc 3.000 giây.",
              "- Tích phân thời gian giữa sự kiện, gồm mốc hết hạn từng khoản thu sau 60 giây. Ô mua ngay vẫn được tính khi thu nhập bằng 0. Hết ô thì thiếu lựa chọn, đồng thời ví không tính là đủ giá cao nhất. Sự kiện trùng giờ xử lý theo thứ tự tạo.",
              "- Thời gian lớp dừng ở nhát cuối. Tổng chuyến dừng khi giao đủ 14.520 viên hoặc cắt ở 6 giờ. Sai lệch thời gian chia cận dưới từng mốc; các mục tiêu khác chia ngưỡng tương ứng; mỗi lớp chưa xong cộng phạt 10.",
              "", "Chi tiết cả lưới nằm trong `balance_v2.json`. Chạy lại bằng `python codex/balance_v2.py`."]
    return "\n".join(lines) + "\n"


def self_test():
    checks = []

    def check(name, passed):
        if not passed:
            raise AssertionError(name)
        checks.append(name)
        print("PASS", len(checks), name)

    p = Params(h0=2, m=2.4, v=2.25, r=(2.2,) * 7,
               base=(240, 480, 720, 360, 600, 600, 480))
    model = Model(p, audit=True)
    check("initial stocks, wallet and tree", (model.heap.n, model.pile.n, model.cash, model.open)
          == (0, 120, 60, [0]))
    run = model.run()
    check("mass and money audited at each event of a complete trip",
          model.checked > 14400 and run["complete"] and run["delivered"] == 14520)
    check("audited heap capacity", run["max_heap"] <= 280)
    check("audited pile capacity", run["max_pile"] <= 2000)
    check("five full walls plus drain", len(run["layer_seconds"]) == 5
          and sum(run["layer_seconds"]) < run["seconds"] and run["mined"] == 14400)
    check("deterministic independently of auditing", run == simulate(p))
    levels = [0] * 7
    for _, name, level, _ in model.purchases:
        i = IDS.index(name)
        assert PREREQ[i] is None or levels[PREREQ[i]] > 0
        assert levels[i] + 1 == level <= 5
        levels[i] = level
    check("prerequisites and global caps on every purchase", levels == model.levels)
    m = Model(buying=False)
    m.levels[0] = 1
    m.refresh()
    m.cash = 60
    m.metrics()
    check("two affordable choices with zero trailing income", not m.bad)
    m.cash = 0
    m.income_sum = 16
    m.metrics()
    check("one choice at exactly 120 seconds is insufficient", m.bad)
    m.income_sum = 20
    m.metrics()
    check("120-second boundary includes second option", not m.bad)
    m = Model(buying=False)
    m.events.clear()
    m.heap.add(1, 7)
    m.empty_since = None
    m.machine()
    timeline = []
    while m.events:
        m.t, _, kind, payload = heapq.heappop(m.events)
        m.event(kind, payload)
        timeline.append((kind, round(m.t, 3), m.shovel.n, m.spoon.n, m.flying))
    check("shovel releases at 250 ms, arriving at 500 ms",
          timeline[:2] == [("throw", 0.25, 7, 0, 0), ("fill", 0.5, 0, 7, 0)])
    check("partial shot waits for 600 ms of empty heap then 300 ms draw",
          ("fire", 1.15, 0, 0, 7) in timeline)
    check("fire/reset/load clock and 900 ms flight",
          [e[:2] for e in timeline[-3:]] == [("reset",1.45), ("load",1.85), ("land",2.05)]
          and m.pile.n == 127)
    m = Model(buying=False, initial_pile=1965)
    m.spoon.add(1, 30)
    m.flying = 6
    m.machine()
    check("in-flight reservation prevents overflow", m.phase == "load")
    m.flying = 5
    m.machine()
    check("exact fit may draw", m.phase == "draw")
    m = Model(audit=True, buying=False, initial_pile=2000)
    pressure = m.run(limit=1200)
    check("saturated trip exercises both caps and mining pause",
          pressure["max_pile"] == 2000 and pressure["max_heap"] == 280
          and pressure["blocked_seconds"] > 0)
    print(f"{len(checks)} checks passed; {model.checked - 1} trip events audited")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--self-test", action="store_true")
    args = parser.parse_args()
    if args.self_test:
        self_test()
        return
    with ProcessPoolExecutor(max_workers=min(8, os.cpu_count() or 1)) as pool:
        results = list(pool.map(simulate, grid(AXES), chunksize=4))
    best = min(results, key=lambda r: r["rank"])
    doc = report(best, results)
    (OUT / "balance_v2.json").write_text(json.dumps(
        dict(axes=AXES, total=len(results), passing=sum(all(r["passes"]) for r in results),
             selected=best, results=results), ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    (OUT / "BALANCE_V2.md").write_text(doc, encoding="utf-8")
    print(doc.splitlines()[0])


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
