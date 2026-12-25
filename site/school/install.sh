#!/bin/sh
# Installs SchoolOS on a Linux server:  curl -fsSL https://orbit.mawin.dev/school/install.sh | sudo sh
# The installer itself is in SchoolOS's repository. Options go after "sh -s --", for example: sudo sh -s -- --dir /srv/school
set -eu
main() {
  f=$(mktemp); trap 'rm -f "$f"' EXIT
  curl -fsSL https://raw.githubusercontent.com/orgos-labs/schoolOS/main/deploy/get.sh -o "$f" || { echo "ERROR: The installer could not be downloaded. Check the internet connection and try again." >&2; exit 1; }
  sh "$f" "$@"
}
main "$@"
