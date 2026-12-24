#!/usr/bin/env bash
# FieldGuide Offline updater for macOS.
# Double-click this file in Finder while connected to the internet.
# It downloads the latest copy from GitHub and updates this folder.
# The guide itself stays offline. This script only goes online when you run it.

set -euo pipefail

# Run from a temporary copy so this file can be replaced safely while it runs.
if [[ "${FIELDGUIDE_UPDATER_REEXEC:-}" != "1" ]]; then
  SELF_COPY="$(mktemp "${TMPDIR:-/tmp}/fieldguide-updater.XXXXXX")"
  cp "$0" "$SELF_COPY"
  export FIELDGUIDE_UPDATER_REEXEC=1
  export FIELDGUIDE_SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
  export FIELDGUIDE_SELF_COPY="$SELF_COPY"
  exec bash "$SELF_COPY" "$@"
fi

SCRIPT_DIR="${FIELDGUIDE_SCRIPT_DIR}"
ZIP_URL="${FIELDGUIDE_ZIP_URL:-https://github.com/kernalfrag64/fieldguide-offline/archive/refs/heads/main.zip}"

# Do not let macOS write AppleDouble (._*) files onto the USB drive.
export COPYFILE_DISABLE=1

WORK=""
cleanup() {
  if [[ -n "${WORK}" && -d "${WORK}" ]]; then
    rm -rf "${WORK}"
  fi
  if [[ -n "${FIELDGUIDE_SELF_COPY:-}" && -f "${FIELDGUIDE_SELF_COPY}" ]]; then
    rm -f "${FIELDGUIDE_SELF_COPY}"
  fi
}
trap cleanup EXIT

pause_end() {
  echo
  if [[ -t 0 ]]; then
    read -r -p "Press Enter to close..." || true
    echo
  fi
}

fail() {
  echo
  echo "$1"
  echo "Your existing FieldGuide files were not changed."
  echo
  echo "Troubleshooting:"
  echo "  - Make sure this computer is connected to the internet."
  echo "  - The GitHub repository must be public for a no-login update."
  echo "  - If the repository is still private, the download will fail."
  pause_end
  exit 1
}

echo
echo "FieldGuide Offline updater"
echo "Updating folder: ${SCRIPT_DIR}"
echo

if [[ ! -d "${SCRIPT_DIR}" ]]; then
  fail "Could not find the FieldGuide folder."
fi

WORK="$(mktemp -d "${TMPDIR:-/tmp}/fieldguide-update.XXXXXX")"

echo "Downloading the latest FieldGuide Offline..."
if ! curl -fsSL "${ZIP_URL}" -o "${WORK}/main.zip"; then
  fail "Download failed."
fi

if [[ ! -s "${WORK}/main.zip" ]]; then
  fail "The download was empty or incomplete."
fi

mkdir -p "${WORK}/extracted"
if ! unzip -q "${WORK}/main.zip" -d "${WORK}/extracted"; then
  fail "The download could not be unpacked."
fi

SRC=""
if [[ -f "${WORK}/extracted/Survival Guide.html" && -f "${WORK}/extracted/app.js" ]]; then
  SRC="${WORK}/extracted"
else
  while IFS= read -r -d '' candidate; do
    dir="$(dirname "${candidate}")"
    if [[ -f "${dir}/app.js" ]]; then
      SRC="${dir}"
      break
    fi
  done < <(find "${WORK}/extracted" -name "Survival Guide.html" -type f -print0)
fi

if [[ -z "${SRC}" || ! -f "${SRC}/Survival Guide.html" || ! -f "${SRC}/app.js" ]]; then
  fail "The download did not contain 'Survival Guide.html' and app.js."
fi

echo "Download checked. Updating files..."

copy_tree() {
  local from="$1"
  local to="$2"
  local item base
  mkdir -p "${to}"
  shopt -s nullglob dotglob
  for item in "${from}"/*; do
    base="$(basename "${item}")"
    case "${base}" in
      .git|.gitignore|uploads|.DS_Store|._*) continue ;;
    esac
    if [[ -d "${item}" && ! -L "${item}" ]]; then
      copy_tree "${item}" "${to}/${base}"
    else
      cp -f "${item}" "${to}/${base}"
    fi
  done
  shopt -u nullglob dotglob
}

if command -v rsync >/dev/null 2>&1; then
  rsync -a \
    --exclude='.git' \
    --exclude='.gitignore' \
    --exclude='.DS_Store' \
    --exclude='._*' \
    --exclude='uploads' \
    "${SRC}/" "${SCRIPT_DIR}/"
else
  copy_tree "${SRC}" "${SCRIPT_DIR}"
fi

if [[ -f "${SCRIPT_DIR}/Update-FieldGuide.command" ]]; then
  chmod +x "${SCRIPT_DIR}/Update-FieldGuide.command" || true
fi
if [[ -f "${SCRIPT_DIR}/update-fieldguide.sh" ]]; then
  chmod +x "${SCRIPT_DIR}/update-fieldguide.sh" || true
fi

# Remove the old entry file so an older USB drive does not keep both.
if [[ -f "${SCRIPT_DIR}/index.html" ]]; then
  rm -f "${SCRIPT_DIR}/index.html"
fi

# chmod on ExFAT can create AppleDouble files, so clean those up last.
find "${SCRIPT_DIR}" \( -name '._*' -o -name '.DS_Store' \) -type f -delete 2>/dev/null || true

# Apply the survival logo as the Finder icon for the guide on macOS.
# This runs after the AppleDouble cleanup above, because on ExFAT the custom
# icon is stored in the hidden ._ file next to the guide.
# Best effort only: a failure here never fails the update.
if [[ "$(uname -s 2>/dev/null)" == "Darwin" ]] && command -v osascript >/dev/null 2>&1 \
  && [[ -f "${SCRIPT_DIR}/images/fieldguide-icon.png" && -f "${SCRIPT_DIR}/Survival Guide.html" ]]; then
  osascript -l JavaScript - "${SCRIPT_DIR}/images/fieldguide-icon.png" "${SCRIPT_DIR}/Survival Guide.html" >/dev/null 2>&1 <<'JXA' || true
ObjC.import('AppKit');
function run(argv) {
  var icon = $.NSImage.alloc.initWithContentsOfFile(argv[0]);
  if (icon.isNil()) { return 'no icon'; }
  var ok = $.NSWorkspace.sharedWorkspace.setIconForFileOptions(icon, argv[1], 0);
  return ok ? 'ok' : 'failed';
}
JXA
fi

echo
echo "Update complete. FieldGuide Offline in this folder is now up to date."
echo "Open 'Survival Guide.html' to use the guide. It still works with no internet."
pause_end
exit 0
