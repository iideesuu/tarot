#!/bin/sh
# Runs inside the runtime image, after the same build passed verify:dist.
set -eu
cd /project
if [ -L dist ] || { [ -e dist ] && [ ! -d dist ]; }; then
  echo "导出已停止，dist 必须是普通目录。" >&2
  exit 1
fi

stage=$(mktemp -d .dist-export.XXXXXX)
cleanup() {
  if [ -d "$stage/previous" ] && [ ! -e dist ]; then
    mv "$stage/previous" dist || return 1
  fi
  rm -rf "$stage"
}
trap cleanup EXIT
trap 'exit 1' HUP INT TERM

mkdir "$stage/next"
cp -R /site/. "$stage/next/"
diff -rq /site "$stage/next"
if [ -d dist ]; then mv dist "$stage/previous"; fi
mv "$stage/next" dist
