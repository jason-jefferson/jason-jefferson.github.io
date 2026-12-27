# Adding Your Real Headshot & Project Screenshots

Drop your real images into this folder (`public/images/`), then update the matching `null` paths in `src/data/portfolio.ts`:

| Asset | Recommended Filename | Recommended Aspect Ratio | Where to Set |
| --- | --- | --- | --- |
| Personal headshot | `headshot.jpg` | `1:1` or `4:5` (min `800×800`) | `PROFILE.headshotSrc = "/images/headshot.jpg"` |
| Safety Champion Hub | `safety-champion-hub.png` | `16:10` (min `1280×800`) | `PROJECTS[0].screenshotSrc = "/images/safety-champion-hub.png"` |
| PixelPolish | `pixelpolish.png` | `16:10` (min `1280×800`) | `PROJECTS[1].screenshotSrc = "/images/pixelpolish.png"` |
| YouTube AI Knowledge Hub | `youtube-ai-knowledge-hub.png` | `16:10` (min `1280×800`) | `PROJECTS[2].screenshotSrc = "/images/youtube-ai-knowledge-hub.png"` |

After replacing any `null` value, rebuild with `npm run build` so the static GitHub Pages export in `out/` includes the images.
