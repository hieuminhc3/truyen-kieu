#!/bin/sh
# Xuất lại ../thumbnail-*.jpg (1920x1080) sau khi sửa file html
cd "$(dirname "$0")" || exit 1
C="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
T=$(mktemp -d)
for k in a b; do
  "$C" --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$T/c" --allow-file-access-from-files --window-size=1920,1080 --virtual-time-budget=4000 --screenshot="$T/$k.png" "file://$PWD/thumbnail-$k.html" 2>/dev/null
  sips -s format jpeg -s formatOptions 88 "$T/$k.png" --out "../thumbnail-$k.jpg" >/dev/null
done
rm -rf "$T"
