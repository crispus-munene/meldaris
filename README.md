# Coming Soon — Angular

A polished "Coming Soon" landing page built with Angular, ready to deploy on GitHub Pages.

## 🚀 Deploy to GitHub Pages (step-by-step)

### 1. Create a GitHub repository
Go to https://github.com/new and create a new **public** repo.

### 2. Push this code
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### 3. Enable GitHub Pages
1. Go to your repo → **Settings** → **Pages**
2. Under **Source**, select **GitHub Actions**
3. Save

The workflow in `.github/workflows/deploy.yml` will automatically build and publish every time you push to `main`.

### 4. (Optional) Custom domain
1. In **Settings → Pages**, enter your domain under **Custom domain**
2. At your DNS provider, add a CNAME record:
   - Name: `www`  →  Value: `YOUR_USERNAME.github.io`
3. For an apex domain (`yourdomain.com`), also add these A records:
   ```
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```
4. Wait for DNS propagation, then enable **Enforce HTTPS** in Pages settings.

## 🛠 Local development
```bash
npm install
npx ng serve
```
Open http://localhost:4200
