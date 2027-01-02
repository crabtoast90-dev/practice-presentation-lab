# Packs the page's own code into one file:   sh tools/video-fit-scaling/page.sh
npx --yes esbuild@0.28.2 src/video-fit-scaling/main.js --bundle --minify --format=esm --outfile=public/video-fit-scaling/page.js --legal-comments=none --log-level=warning
