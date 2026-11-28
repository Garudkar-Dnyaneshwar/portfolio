# Bundled Inter typography

Upright Inter SemiBold, retrieved 13 November 2026 from Google Fonts. Used by the local Next.js icon/sharing-image renderer and resume PDF generator; no runtime font-provider request is required for those outputs. The website's existing next/font configuration is unchanged.

- CSS authority: https://fonts.googleapis.com/css2?family=Inter:wght@600;700
- TTF: https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuGKYMZg.ttf
- License authority: https://raw.githubusercontent.com/google/fonts/main/ofl/inter/OFL.txt
- License: SIL Open Font License 1.1, preserved in OFL.txt.
- TTF SHA-256: e7a1aaf7eda9f2fad4131725fa556265ec75ca7b2d756260173a040363e8d4f7
- License SHA-256: 5b9321a4298cfeb6b34354164a1c3afc3db114569984c502b9b35d988fd58c57

The original sharing-image composition is code-owned in src/app/opengraph-image.tsx. It uses the existing profile facts, graphite/warm-white/coral palette and no third-party artwork. No portrait modification or personal-product material is involved.


## Resume typography - 13 November 2026

The resume PDF embeds upright Inter Regular and the existing SemiBold; both retain the same SIL Open Font License. Regular was downloaded from the official Google Fonts CSS response for `https://fonts.googleapis.com/css2?family=Inter:wght@400`, using the system-trusted curl TLS path. No font API or download is used during PDF generation.

- Regular TTF: https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyfMZg.ttf
- Regular SHA-256: `1b08e7fc267a5c7e1d614100f604b83e7e8a0be241f0f288faa2b3ac93a683ba`
- Renderer: `scripts/generate-resume.py`; source content remains `src/content/profile.ts`.
