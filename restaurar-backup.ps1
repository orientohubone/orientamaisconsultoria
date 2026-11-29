$ErrorActionPreference = "Stop"
$backupFile = Join-Path $PSScriptRoot "orientamaisconsultoria_261128.backup"
$outFile = Join-Path $PSScriptRoot "supabase\dados_para_importar.sql"
$authTmp = Join-Path $PSScriptRoot "supabase\_tmp_auth.sql"
$publicTmp = Join-Path $PSScriptRoot "supabase\_tmp_public.sql"

if (-not (Test-Path $backupFile)) {
  Write-Host "Arquivo de backup não encontrado: $backupFile" -ForegroundColor Red
  exit 1
}

$pgRestore = (Get-Command pg_restore -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Source -First 1)
if (-not $pgRestore) {
  $pgRestore = Get-ChildItem "C:\Program Files\PostgreSQL\*\bin\pg_restore.exe" -ErrorAction SilentlyContinue |
    Sort-Object FullName -Descending |
    Select-Object -ExpandProperty FullName -First 1
}

if (-not $pgRestore) {
  Write-Host "pg_restore não encontrado. Instale rodando:" -ForegroundColor Yellow
  Write-Host "  winget install PostgreSQL.PostgreSQL.17" -ForegroundColor Cyan
  exit 1
}

function Convert-CopyToInserts {
  param([string]$InputPath)

  $lines = [System.IO.File]::ReadAllLines($InputPath, [System.Text.Encoding]::UTF8)
  $sb = [System.Text.StringBuilder]::new()
  $inCopy = $false
  $currentHeader = ""

  foreach ($line in $lines) {
    if (-not $inCopy) {
      if ($line -match '^COPY\s+(.+?)\s+FROM\s+stdin;$') {
        $currentHeader = $Matches[1]
        $inCopy = $true
      }
      continue
    }

    if ($line -eq '\.') {
      $inCopy = $false
      $currentHeader = ""
      [void]$sb.AppendLine("")
      continue
    }

    $fields = $line -split "`t"
    $values = foreach ($f in $fields) {
      if ($f -ceq '\N') {
        "NULL"
      } else {
        $escaped = $f.Replace("'", "''")
        "E'$escaped'"
      }
    }
    [void]$sb.AppendLine("INSERT INTO $currentHeader VALUES ($($values -join ', ')) ON CONFLICT DO NOTHING;")
  }

  return $sb.ToString()
}

Write-Host "Extraindo usuários (auth) do backup..." -ForegroundColor Cyan
& $pgRestore --data-only --schema=auth --table=users --table=identities --no-owner --no-acl -f $authTmp $backupFile
if ($LASTEXITCODE -ne 0) {
  Write-Host "Erro ao extrair usuários do backup (codigo $LASTEXITCODE)." -ForegroundColor Red
  exit $LASTEXITCODE
}

Write-Host "Extraindo dados da aplicação (public) do backup..." -ForegroundColor Cyan
& $pgRestore --data-only --schema=public --no-owner --no-acl -f $publicTmp $backupFile
if ($LASTEXITCODE -ne 0) {
  Write-Host "Erro ao extrair dados de public do backup (codigo $LASTEXITCODE)." -ForegroundColor Red
  exit $LASTEXITCODE
}

Write-Host "Convertendo para INSERTs SQL (ordenados por dependencias)..." -ForegroundColor Cyan
$allInserts = ((Convert-CopyToInserts -InputPath $authTmp) + "`n" + (Convert-CopyToInserts -InputPath $publicTmp)) -split "`r?`n"
$order = @(
  'auth.users',
  'auth.identities',
  'public.user_roles',
  'public.services_catalog',
  'public.leads',
  'public.diagnostic_appointments',
  'public.lead_proposals',
  'public.proposal_items'
)
$buckets = @{}
foreach ($t in $order) { $buckets[$t] = [System.Collections.Generic.List[string]]::new() }
$other = [System.Collections.Generic.List[string]]::new()
foreach ($line in $allInserts) {
  if ($line -match '^INSERT INTO\s+([^\s(]+)') {
    $tbl = $Matches[1]
    if ($buckets.ContainsKey($tbl)) { $buckets[$tbl].Add($line) } else { $other.Add($line) }
  }
}
$sb = [System.Text.StringBuilder]::new()
[void]$sb.AppendLine("-- Dados extraidos de orientamaisconsultoria_261128.backup")
[void]$sb.AppendLine("-- Cole e execute este arquivo no SQL Editor do novo Supabase (apos rodar full_migration_supabase.sql).")
[void]$sb.AppendLine("")
foreach ($t in $order) {
  if ($buckets[$t].Count -gt 0) {
    [void]$sb.AppendLine("-- $t ($($buckets[$t].Count) linhas)")
    foreach ($l in $buckets[$t]) { [void]$sb.AppendLine($l) }
    [void]$sb.AppendLine("")
  }
}
if ($other.Count -gt 0) {
  foreach ($l in $other) { [void]$sb.AppendLine($l) }
}
[System.IO.File]::WriteAllText($outFile, $sb.ToString(), [System.Text.UTF8Encoding]::new($false))

Remove-Item $authTmp, $publicTmp -Force -ErrorAction SilentlyContinue

Write-Host ""
Write-Host "Pronto! Arquivo SQL gerado em:" -ForegroundColor Green
Write-Host "  $outFile" -ForegroundColor Cyan
Write-Host ""
Write-Host "Agora abra o SQL Editor do novo Supabase, cole o conteudo desse arquivo e clique em Run." -ForegroundColor White
