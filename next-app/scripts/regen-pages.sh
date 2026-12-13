#!/bin/sh
# Re-creates the page files from the old site's HTML (run from the repo root's public/ folder of the old site).
cd "$(dirname "$0")/../../public" || exit 1
gen(){ f=$1; g=$2; r=$3; d="../next-app/src/pages"; mkdir -p "$d/$(dirname "${r:-/index}")"; node ../next-app/scripts/html-to-tsx.mjs "$f" "$d${r:-/index}.tsx" "$g" "${r:-/}" >/dev/null; }
gen index.html plain ""; gen create-plan.html plain /create-plan; gen review.html plain /review
for p in how-it-works plans programs why-us privacy terms refund contact data-request account; do gen $p.html inner /$p; done
for p in diabetes eat-better muscle-gain pcos thyroid weight-loss; do gen programs/$p.html inner /programs/$p; done
