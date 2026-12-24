#!/bin/sh
# Installs an Orbit server on Linux with Docker:  curl -fsSL https://orbit.mawin.dev/install.sh | sudo sh
set -eu
FROM="${ORBIT_FROM:-https://orbit.mawin.dev}"; TO="${ORBIT_TO:-/opt/orbit}"; BIN="${ORBIT_BIN:-/usr/local/bin/orbit}"
say() { printf '%s\n' "$*"; }
stop() { say "$*" >&2; exit 1; }
[ "$(id -u)" = 0 ] || stop "Run this as root, for example with sudo."
command -v docker >/dev/null 2>&1 || stop "Docker is missing. Install it first: https://docs.docker.com/engine/install/"
docker compose version >/dev/null 2>&1 || stop "Docker Compose is missing. Install it first: https://docs.docker.com/compose/install/linux/"
docker info >/dev/null 2>&1 || stop "Docker is installed but not running. Start it and try again."
mkdir -p "$TO"
case "$FROM" in http*) curl -fsSL "$FROM/compose.yml" -o "$TO/compose.yml.part" ;; *) cp "$FROM/compose.yml" "$TO/compose.yml.part" ;; esac
grep -q '^name: orbit' "$TO/compose.yml.part" || { rm -f "$TO/compose.yml.part"; stop "The download was not complete. Try again."; }
mv "$TO/compose.yml.part" "$TO/compose.yml"
cat > "$BIN" <<END
#!/bin/sh
# Looks after the Orbit server in $TO
C="docker compose -f $TO/compose.yml"
give() { \$C cp "\$1" "orbit:/tmp/\$(basename "\$1")" >/dev/null 2>&1 && \$C exec -T -u root orbit chown node "/tmp/\$(basename "\$1")"; }
case "\${1:-help}" in
  start) exec \$C up -d --wait --wait-timeout 300 ;;
  stop) exec \$C stop ;;
  upgrade) \$C pull && \$C up -d --wait --wait-timeout 300 && \$C exec -T orbit orbit status ;;
esac
# Files named on the command line are handed over, because the command runs inside the container.
if [ "\${1:-}" = address ]; then
  for f in "\$@"; do case "\$f" in *.pem|*.crt|*.key|*.cer) [ -f "\$f" ] && give "\$f" ;; esac; done
  set -- \$(for a in "\$@"; do case "\$a" in *.pem|*.crt|*.key|*.cer) printf '/tmp/%s ' "\$(basename "\$a")" ;; *) printf '%s ' "\$a" ;; esac; done)
fi
if [ "\${1:-}" = download ]; then [ -n "\${2:-}" ] || { echo "Use: orbit download <copy> [folder]"; exit 1; }; exec \$C cp "orbit:/data/backups/\$2" "\${3:-.}"; fi
if [ "\${1:-}" = upload ]; then [ -f "\${2:-}" ] || { echo "Use: orbit upload <file>"; exit 1; }; give "\$2" && exec \$C exec -T orbit orbit take "/tmp/\$(basename "\$2")"; fi
if [ -t 0 ] && [ -t 1 ]; then exec \$C exec orbit orbit "\$@"; else exec \$C exec -T orbit orbit "\$@"; fi
END
chmod 755 "$BIN"
say "Starting Orbit. The first time takes a few minutes."
"$BIN" start || { docker compose -f "$TO/compose.yml" logs --tail 20 orbit >&2 || true; stop "Orbit did not start. The reason is in the lines above."; }
say ""
"$BIN" setup
say ""
say "To see every command, type: orbit help"
