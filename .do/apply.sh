#!/usr/bin/env bash
# Apply this repo's DigitalOcean App Platform spec (PLA-775): .do/apply.sh dev|prod
# Updates the app named in .do/<env>.yaml, or creates it if it does not exist yet.
# Build settings are public VITE_* values read from files in the repo, never secrets in the spec.
set -euo pipefail
env="${1:?usage: .do/apply.sh dev|prod}"
spec="$(dirname "$0")/$env.yaml"
name="$(awk '/^name:/{print $2; exit}' "$spec")"
id="$(doctl apps list -o json | python3 -c "import json,sys; print(next((a['id'] for a in json.load(sys.stdin) if a['spec']['name']=='$name'),''))")"
if [ -n "$id" ]; then
  doctl apps update "$id" --spec "$spec" --format ID,Spec.Name,DefaultIngress
else
  doctl apps create --spec "$spec" --format ID,Spec.Name,DefaultIngress
fi
