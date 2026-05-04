# From backend/: starts API with reload; ignores .venv file changes
Set-Location $PSScriptRoot
.\.venv\Scripts\Activate.ps1
# Watch only app/ so .venv changes never trigger reload (avoids PowerShell glob issues with --reload-exclude)
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 --reload-dir app
