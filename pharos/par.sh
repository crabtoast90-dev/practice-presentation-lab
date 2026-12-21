#!/bin/bash
# par.sh out shots... : spread shots over 4 browsers
out=$1; shift; opts=(); s=(); for a in "$@"; do [[ $a == --* ]] && opts+=("$a") || s+=("$a"); done
n=${#s[@]}; k=$(( n<4?n:4 )); for ((i=0;i<k;i++)); do l=(); for ((j=i;j<n;j+=k)); do l+=("${s[j]}"); done; node shots.mjs "${l[@]}" "${opts[@]}" --out=$out > /tmp/claude-0/s/994148967664/scratchpad/par$i.log 2>&1 & done; wait; cat /tmp/claude-0/s/994148967664/scratchpad/par[0-$((k-1))].log | grep -v '^ PHAROS' ; head -1 /tmp/claude-0/s/994148967664/scratchpad/par0.log
