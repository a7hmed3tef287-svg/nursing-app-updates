# Nursing Study App (com.ahmed.nursing)

This repo is public: anyone with the link can download the APK and read the files.

## Install
1. Download `Nursing_Study_App_v6.apk` from the Releases page.
2. Open it on the phone. Allow "Install unknown apps" for your browser or file manager if Android asks.
3. It installs over the older version and keeps your saved words and progress.

## What is here
- `app/`: the unpacked app. The original source was lost, so this is what was recovered by unpacking the APK and editing it.
  - `app/assets/www/`: the whole UI. `index.html` (CSS), `app.js` (logic), `art/`, `fonts/` (Noto Naskh, Inter), `3d/` (three.js viewer and models).
  - `app/assets/data/`: quiz, words, glossary, summaries and meta JSON.
  - `app/AndroidManifest.xml`, `classes.dex`, `res/`, `resources.arsc`: the small native Android shell (a WebView that loads the www folder).
- `tools/sign.py`, `tools/verify.py`: rebuild and check scripts.
- `manifest.json` and `summ.json`: the in-app update files. The app reads `manifest.json` from this repo. To push new content, change `summ.json`, put its new sha256 in the manifest, and raise `v`. Raw GitHub caches for up to 5 minutes.

## Left out on purpose
- The signing key. Without the original key, a new APK will not install over the old one. Keep it private.
- `assets/pages/` (page images of the course PDFs). Course material, not published here. It is inside the APK; unzip `assets/pages` from the APK into `app/assets/pages` before rebuilding.

## Edit and rebuild
1. Edit files under `app/assets/www` or `app/assets/data`.
2. Copy `assets/pages` from the APK into `app/assets/pages`.
3. `python3 tools/sign.py Nursing_Study_App_v6.apk app out.apk` (needs `pip install cryptography`, and `key.pem` and `cert.pem` next to the script, run from that folder). Without them it makes a new key, and the result will not update old installs.
4. `python3 tools/verify.py out.apk`.
