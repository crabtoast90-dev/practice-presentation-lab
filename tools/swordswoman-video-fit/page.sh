# Packs the page's own code into one file:   sh tools/swordswoman-video-fit/page.sh
npx --yes esbuild@0.28.2 src/swordswoman-video-fit/main.js --bundle --minify --format=esm --outfile=public/swordswoman-video-fit/page.js --legal-comments=none --log-level=warning
