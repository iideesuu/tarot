#!/bin/sh
# Local-only entry point. All checks and writes run inside containers.
set -eu
cd "$(dirname "$0")/.."
docker compose run --rm --build --no-deps browser
docker compose up --build -d --wait --wait-timeout 60 tarot
docker compose run --rm --no-deps --user "$(id -u):$(id -g)" \
  --volume "$PWD:/project" tarot sh /project/scripts/stage-static.sh
printf '%s\n' "已导出到 $PWD/dist" "本地预览 http://localhost:4321/"
