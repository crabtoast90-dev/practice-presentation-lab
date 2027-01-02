# Packs the page's own code into one file:   sh tools/swordswoman-fight/page.sh
npx --yes esbuild@0.28.2 src/swordswoman-fight/main.js --bundle --minify --format=esm --outfile=public/swordswoman-fight/page.js --legal-comments=none --log-level=warning
