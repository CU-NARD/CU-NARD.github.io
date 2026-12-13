# Deepanjan Mitra — Personal Academic Website

Personal academic homepage for **Deepanjan Mitra**, Senior Research Fellow & Ph.D. Scholar, Department of Computer Science and Engineering, University of Calcutta.

## Deploying to GitHub Pages

1. Create a public GitHub repository named **`<your-github-username>.github.io`**.
2. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: personal academic website"
   git branch -M main
   git remote add origin https://github.com/<your-github-username>/<your-github-username>.github.io.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. GitHub Actions will automatically run `.github/workflows/deploy.yml` and publish your site to **`https://<your-github-username>.github.io`**.

## Updating Your Photo, Publications & Profile

- **Replace the hero photo:** Place your photo in `src/assets/images/` (for example `src/assets/images/portrait.jpg`) and update `IMAGES.workspace` in `src/data/scholarData.ts`.
- **Add publications or update bio/collaborators:** Edit `src/data/scholarData.ts`, then commit and push to `main`—GitHub Pages will rebuild automatically.
- **Activate contact form emails:** Submit one test message via the **Send a Note** form on your live site and click the one-time FormSubmit activation link sent to `dmcomp_rs@caluniv.ac.in`.
