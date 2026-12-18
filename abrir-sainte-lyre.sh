#!/bin/sh
# Dedicated local game window. The user's regular Chrome profile stays unchanged.
set -eu
profile="${XDG_DATA_HOME:-$HOME/.local/share}/sainte-lyre/chrome"
url=http://127.0.0.1:8261/
if ! curl --silent --fail --head --max-time 4 "$url" >/dev/null; then
    project_dir=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)
    /opt/lampp/bin/httpd -f "$project_dir/tren/.local/httpd.conf" -k start
    if ! curl --silent --fail --head --retry 2 --retry-connrefused --max-time 4 "$url" >/dev/null; then
        echo "No se pudo abrir Sainte-Lyre en $url." >&2
        exit 1
    fi
fi
exec google-chrome --user-data-dir="$profile" --no-first-run --no-default-browser-check \
    --autoplay-policy=no-user-gesture-required --app="$url"
