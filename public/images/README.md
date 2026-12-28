# Headshot & Project Screenshots

This folder holds the active portrait and project screenshots served from `/images/` on the static GitHub Pages export:

| Asset | Active Filename | Current Dimensions | Where Set |
| --- | --- | --- | --- |
| Personal headshot | `headshot.jpg` | `969×968` | `PROFILE.headshotSrc = "/images/headshot.jpg"` |
| Safety Champion Hub | `safety-champion-hub.png` | `1280×900` | `PROJECTS[0].screenshotSrc = "/images/safety-champion-hub.png"` |
| PixelPolish | `pixelpolish.png` | `1440×900` | `PROJECTS[1].screenshotSrc = "/images/pixelpolish.png"` |
| YouTube AI Knowledge Hub | `youtube-ai-knowledge-hub.png` | `1280×712` | `PROJECTS[2].screenshotSrc = "/images/youtube-ai-knowledge-hub.png"` |

To swap any image later, overwrite the matching file (keeping the recommended `1:1` headshot or `16:9`–`16:10` screenshot aspect ratio) and run `npm run build` so `out/images/` updates.
