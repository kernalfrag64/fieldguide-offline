#!/usr/bin/env bash
# FieldGuide Offline updater for Linux.
# Run ./update-fieldguide.sh or bash update-fieldguide.sh while connected to the internet.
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

fail() {
  echo
  echo "$1"
  echo "Your existing FieldGuide files were not changed."
  echo
  echo "Troubleshooting:"
  echo "  - Make sure this computer is connected to the internet."
  echo "  - The GitHub repository must be public for a no-login update."
  echo "  - If the repository is still private, the download will fail."
  exit 1
}

download_zip() {
  local url="$1"
  local out="$2"
  if command -v curl >/dev/null 2>&1; then
    curl -fsSL "${url}" -o "${out}"
  elif command -v wget >/dev/null 2>&1; then
    wget -qO "${out}" "${url}"
  else
    echo "Neither curl nor wget is available."
    return 1
  fi
}

extract_zip() {
  local zip="$1"
  local dest="$2"
  mkdir -p "${dest}"
  if command -v unzip >/dev/null 2>&1; then
    unzip -q "${zip}" -d "${dest}"
  elif command -v python3 >/dev/null 2>&1; then
    python3 -m zipfile -e "${zip}" "${dest}"
  else
    echo "Neither unzip nor python3 is available."
    return 1
  fi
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
if ! download_zip "${ZIP_URL}" "${WORK}/main.zip"; then
  fail "Download failed."
fi

if [[ ! -s "${WORK}/main.zip" ]]; then
  fail "The download was empty or incomplete."
fi

if ! extract_zip "${WORK}/main.zip" "${WORK}/extracted"; then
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

echo
echo "Update complete. FieldGuide Offline in this folder is now up to date."
echo "Open 'Survival Guide.html' to use the guide. It still works with no internet."
exit 0
