#!/usr/bin/env bash
set -euo pipefail

usage() {
  cat <<'EOF'
Uso:
  scripts/install-web-skills.sh --global
  scripts/install-web-skills.sh --project /ruta/al/proyecto

--global instala las skills para tu usuario de Codex en este equipo.
--project instala las mismas skills en otro repositorio Git.
EOF
}

if [[ $# -eq 1 && $1 == --global ]]; then
  scope=(-g)
elif [[ $# -eq 2 && $1 == --project ]]; then
  [[ -d $2/.git ]] || { echo "No se encontro un repositorio Git en $2" >&2; exit 2; }
  cd "$2"
  scope=(-p --copy --no-gitignore)
else
  usage >&2
  exit 2
fi

command -v node >/dev/null || { echo 'Instala Node.js antes de continuar.' >&2; exit 1; }
command -v npm >/dev/null || { echo 'Instala npm antes de continuar.' >&2; exit 1; }

install() {
  local repo=$1
  shift
  local skills=()
  local skill
  for skill in "$@"; do skills+=(-s "$skill"); done
  npx --yes skills add "$repo" "${scope[@]}" -a codex "${skills[@]}" -y --no-telemetry
}

install nextlevelbuilder/ui-ux-pro-max-skill ui-ux-pro-max
install heydamir/unslop unslop
install vercel-labs/agent-skills web-design-guidelines vercel-react-best-practices
install addyosmani/web-quality-skills web-quality-audit core-web-vitals seo
install microsoft/playwright-cli playwright-cli
install Intopia/intopia-web-accessibility-skill intopia-web-accessibility
install blader/humanizer humanizer
install cloudflare/skills cloudflare turnstile-spin

echo 'Instalacion terminada. Abre una sesion nueva de Codex para cargar las skills.'
