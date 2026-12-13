#!/usr/bin/env bash
# Diz `tag=vX.Y.Z`, a versão que os commits desde a última tag pedem, ou `tag=` se eles não mudam nada para quem usa.
set -euo pipefail
atual=$(git describe --tags --abbrev=0 --match 'v[0-9]*' 2>/dev/null || true)
nova=$(git cliff --bumped-version)
[ "$nova" = "$atual" ] && nova=
echo "tag=$nova"
