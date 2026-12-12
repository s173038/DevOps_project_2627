#!/bin/sh
# Maakt elke 24 uur een dump van alle databases en bewaart 7 dagen.
export PGPASSWORD="$(cat /run/secrets/postgres_password)"
while true; do
  file="/dumps/all-$(date +%Y%m%d-%H%M).sql"
  if pg_dumpall > "$file.tmp"; then
    mv "$file.tmp" "$file"
    echo "Backup gelukt: $file"
    find /dumps -name 'all-*.sql' -mtime +7 -delete
  else
    rm -f "$file.tmp"
    echo "Backup MISLUKT" >&2
  fi
  sleep 86400
done
