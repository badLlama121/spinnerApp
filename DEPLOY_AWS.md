# AWS deployment (Amplify + GitHub)

This project is a static, client-side web app using [index.html](index.html), [styles.css](styles.css), and [script.js](script.js).

## Recommended setup
Use AWS Amplify Hosting connected directly to your GitHub repository.

### Why this is the best fit here
- No backend or build pipeline is required.
- Auto deploy runs on every push to your selected branch.
- Optional preview environments per branch/PR are built in.

## One-time setup steps
1. Open AWS Amplify Console → **Host web app**.
2. Choose **GitHub** as the source provider.
3. Authorize and select your repo.
4. Select the production branch (usually `main`).
5. Accept the generated build settings (or use [amplify.yml](amplify.yml)).
6. Save and deploy.

## Auto-update behavior
- Every push to the connected branch triggers a new deployment automatically.
- If you enable preview branches, pushes to feature branches create preview URLs.

## Optional next steps
- Add a custom domain in Amplify Console.
- Enable branch protection in GitHub for `main`.
- Add simple smoke checks in PRs before merge.
