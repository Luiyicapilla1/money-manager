# init.ps1 — Verificación e inicialización del entorno (runner nativo de Windows/PowerShell)
#
# Equivalente a init.sh para máquinas Windows donde no hay un Bash/WSL funcional.
# Realiza las MISMAS comprobaciones que init.sh y devuelve el mismo código de salida.
#
# Uso:  pwsh ./init.ps1   (o)   ./init.ps1
# Salida: bloques marcados con [OK]/[WARN]/[FAIL] y exit code 0 (listo) / 1 (no listo).

$ErrorActionPreference = 'Continue'

function Write-Ok   { param($m) Write-Host "[OK]    $m"   -ForegroundColor Green }
function Write-Warn { param($m) Write-Host "[WARN]  $m"   -ForegroundColor Yellow }
function Write-Fail { param($m) Write-Host "[FAIL]  $m"   -ForegroundColor Red }

$ExitCode = 0

Write-Host "-- 1. Verificando entorno --------------------------------"

# Node.js disponible
$node = Get-Command node -ErrorAction SilentlyContinue
if (-not $node) {
  Write-Fail "node no esta instalado"
  exit 1
}
$nodeVersion = (& node --version)
Write-Ok "node -> $nodeVersion"

# Version minima 18.18 (requisito de Next.js 14/15 y React 18/19)
$versionOk = & node -e 'const [maj,min]=process.versions.node.split(".").map(Number); process.stdout.write(String(maj>18||(maj===18&&min>=18)?1:0))'
if ($versionOk -ne "1") {
  Write-Fail "Se requiere Node.js >= 18.18"
  exit 1
}
Write-Ok "Version de Node compatible"

# npm disponible
$npm = Get-Command npm -ErrorAction SilentlyContinue
if (-not $npm) {
  Write-Fail "npm no esta instalado"
  exit 1
}
$npmVersion = (& npm --version)
Write-Ok "npm -> $npmVersion"

Write-Host ""
Write-Host "-- 2. Verificando archivos base del arnes ----------------"

$baseFiles = @(
  "AGENTS.md", "feature_list.json", "progress/current.md",
  "docs/architecture.md", "docs/conventions.md", "docs/verification.md",
  "CHECKPOINTS.md"
)
foreach ($f in $baseFiles) {
  if (-not (Test-Path $f)) {
    Write-Fail "Falta archivo base: $f"
    $ExitCode = 1
  } else {
    Write-Ok "Existe $f"
  }
}

Write-Host ""
Write-Host "-- 3. Validando feature_list.json y specs ----------------"

$validationScript = @'
const fs = require("fs");
const path = require("path");
try {
  const data = JSON.parse(fs.readFileSync("feature_list.json", "utf8"));
  const valid = new Set(["pending", "spec_ready", "in_progress", "done", "blocked"]);
  const requiresSpec = new Set(["spec_ready", "in_progress", "done"]);

  const inProgress = data.features.filter(f => f.status === "in_progress");
  if (inProgress.length > 1) {
    console.log(`[FAIL]  Hay ${inProgress.length} features en in_progress (maximo 1)`);
    process.exit(1);
  }

  const specErrors = [];
  for (const f of data.features) {
    if (!valid.has(f.status)) {
      console.log(`[FAIL]  Estado invalido en feature ${f.id}: ${f.status}`);
      process.exit(1);
    }
    const sdd = f.sdd === true || f.sdd === "true";
    if (sdd && requiresSpec.has(f.status)) {
      const specDir = path.join("specs", f.name);
      for (const fname of ["requirements.md", "design.md", "tasks.md"]) {
        if (!fs.existsSync(path.join(specDir, fname))) {
          specErrors.push(
            `feature ${f.id} (${f.name}) en ${f.status} sin ${specDir}/${fname}`
          );
        }
      }
    }
  }

  if (specErrors.length) {
    for (const e of specErrors) console.log(`[FAIL]  ${e}`);
    process.exit(1);
  }

  console.log(`[OK]    feature_list.json valido (${data.features.length} features)`);
  console.log(`[OK]    Specs presentes para features sdd con estado no-pending`);
} catch (e) {
  console.log(`[FAIL]  feature_list.json o specs invalidos: ${e.message}`);
  process.exit(1);
}
'@

$validationScript | & node -
if ($LASTEXITCODE -ne 0) { $ExitCode = 1 }

Write-Host ""
Write-Host "-- 4. Verificando dependencias y ejecutando tests --------"

if (Test-Path "package.json") {
  Write-Ok "Existe package.json"

  if (-not (Test-Path "node_modules")) {
    Write-Warn "node_modules/ no existe. Ejecuta 'npm install' antes de implementar."
  } else {
    Write-Ok "node_modules/ presente"
  }

  $hasTestScript = & node -e 'try{const p=require("./package.json");const t=(p.scripts&&p.scripts.test)||"";process.stdout.write(t&&!/no test specified/.test(t)?"1":"0")}catch(e){process.stdout.write("0")}'
  if ($hasTestScript -eq "1") {
    & npm test --silent
    if ($LASTEXITCODE -eq 0) {
      Write-Ok "Todos los tests pasan"
    } else {
      Write-Fail "Hay tests rotos"
      $ExitCode = 1
    }
  } else {
    Write-Warn "No hay script 'test' definido en package.json todavia"
  }
} else {
  Write-Warn "package.json no existe todavia (proyecto sin inicializar)"
}

Write-Host ""
Write-Host "-- 5. Resumen --------------------------------------------"

if ($ExitCode -eq 0) {
  Write-Ok "Entorno listo. Puedes empezar a trabajar."
} else {
  Write-Fail "Entorno NO esta listo. Resuelve los errores antes de avanzar."
}

exit $ExitCode
