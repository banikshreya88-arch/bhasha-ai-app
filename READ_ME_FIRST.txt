================================================================
BHASHA AI - COMPLETE READY-TO-BUILD REPOSITORY ZIP
================================================================

Ei ZIP extract korle pabe ekta complete working project!
Jodi tomar purono `src/` folder-er code thake, sudhu `src/` folder-ta
tomar purono `src/` diye replace kore dio—baki sob file ready ache!

1. NOTUN REPO BANAO:
   - GitHub-e giye New repository kholo (dhoro `bhasha-ai-apk`),
     "Add a README file" tick diye Create koro.

2. UPLOAD KORO:
   - Repo-te giye "Add file -> Upload files" chapo.
   - Extract kora folder-er BITORER sob file ar folder (`src`, `.github`,
     `package.json`, `capacitor.config.json`, `index.html`, `vite.config.ts`,
     `tsconfig.json`, `tailwind.config.js`, `postcss.config.js`) drag-and-drop
     kore "Commit changes" chapo.
   *(Note: GitHub web upload-e `.github` hidden folder upload na hole,
     "Add file -> Create new file" diye `.github/workflows/build-apk.yml`
     nam likhe bhetorer content paste kore commit kore dio.)*

3. API KEYS BOSHAO:
   - Settings -> Secrets and variables -> Actions -> New repository secret:
     * GEMINI_API_KEY
     * SUPABASE_URL
     * SUPABASE_ANON_KEY
     * CLOUDFLARE_ACCOUNT_ID
     * CLOUDFLARE_API_TOKEN

4. APK DOWNLOAD KORO:
   - `Actions` tab-e giye "Build BHASHA AI Android APK" green tick (✓) asle
     run-e click kore ekdom niche `Artifacts` theke `app-debug` download koro!
