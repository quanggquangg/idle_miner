# Tram Codex: tu dong lay viec tu git, chay Codex, day ket qua len git.
# Chay: tram\chay_tram.bat   (hoac: powershell -ExecutionPolicy Bypass -File tram\tram_codex.ps1)
# Dung: Ctrl+C, hoac tao file tram\DUNG
param([int]$PollSeconds = 60, [int]$TimeoutMinutes = 45)
$ErrorActionPreference = 'Continue'
$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root
New-Item -ItemType Directory -Force -Path 'giao/hang-doi', 'giao/xong', 'tram/log' | Out-Null

function Sync-Git([string]$msg) {
  git add -A codex giao/xong tram/log 2>$null
  git diff --cached --quiet
  if ($LASTEXITCODE -ne 0) { git commit -q -m $msg }
  git pull --rebase --autostash -q
  git push -q
}

Write-Host "Tram Codex dang chay o $Root. Kiem viec moi moi $PollSeconds giay. Ctrl+C de dung."
while ($true) {
  if (Test-Path 'tram/DUNG') { Write-Host 'Thay file tram/DUNG, dung tram.'; break }
  git pull --rebase --autostash -q
  $tasks = Get-ChildItem 'giao/hang-doi' -Filter *.md -ErrorAction SilentlyContinue | Sort-Object Name
  foreach ($t in $tasks) {
    $name = $t.BaseName
    if (Test-Path "giao/xong/$name.done") { continue }
    Write-Host "[$(Get-Date -Format HH:mm:ss)] Bat dau: $name"
    Set-Content "giao/xong/$name.dang-lam" "start $(Get-Date -Format o)"
    Sync-Git "tram: bat dau $name"
    $prompt = "Read the file giao/hang-doi/$($t.Name) and complete the whole assignment described in it. Follow its boundaries exactly. Do not run git commands."
    $log = Join-Path $Root "tram/log/$name.log"
    $job = Start-Job -ScriptBlock {
      param($root, $prompt, $log)
      Set-Location $root
      codex exec --sandbox workspace-write $prompt 2>&1 | Out-File -Encoding utf8 $log
      $LASTEXITCODE
    } -ArgumentList $Root, $prompt, $log
    $finished = Wait-Job $job -Timeout ($TimeoutMinutes * 60)
    if ($finished) { $code = Receive-Job $job | Select-Object -Last 1 } else { Stop-Job $job; $code = 'timeout' }
    Remove-Job $job -Force
    Remove-Item "giao/xong/$name.dang-lam" -ErrorAction SilentlyContinue
    Set-Content "giao/xong/$name.done" "exit=$code end=$(Get-Date -Format o)"
    Sync-Git "tram: xong $name (exit=$code)"
    Write-Host "[$(Get-Date -Format HH:mm:ss)] Xong: $name (exit=$code)"
  }
  Start-Sleep -Seconds $PollSeconds
}
