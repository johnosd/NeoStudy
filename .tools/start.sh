#!/usr/bin/env sh
set -eu

# Resolve the repository even when invoked from another working directory.
SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
PROJECT_ROOT=$(CDPATH= cd -- "$SCRIPT_DIR/.." && pwd)
cd "$PROJECT_ROOT"

if ! command -v node >/dev/null 2>&1; then
  printf '%s\n' 'Erro: instale Node.js 22 ou superior e disponibilize node no PATH.' >&2
  exit 1
fi

if ! node -e 'process.exit(Number(process.versions.node.split(".")[0]) >= 22 ? 0 : 1)'; then
  printf '%s\n' 'Erro: o NeoStudy requer Node.js 22 ou superior.' >&2
  exit 1
fi

# The existing server serves both the web interface and the local API.
# Forward options such as --port 4318, --no-research and --root PATH.
exec node scripts/painel.cjs "$@"
