
# Deployment Guide for "Happy Birthday" Website

Since your project is already on GitHub, you have several excellent free options for deployment.

## Option 1: Netlify (Easiest / Drag & Drop)
Great for quick deployment without configuration.

1.  Go to [Netlify.com](https://www.netlify.com/) and sign up/log in.
2.  Navigate to the **"Sites"** tab.
3.  Locate your project folder on your computer: `c:\Users\deepa\Documents\GitHub\solid-spoon\dist`.
    *   **Note**: Make sure you drag the `dist` folder, not the whole project.
4.  Drag and drop the `dist` folder into the Netlify "drag and drop" area.
5.  **Done!** Netlify will give you a live URL immediately.

## Option 2: Vercel (Recommended for long term)
Great automatic updates whenever you push to GitHub.

1.  Go to [Vercel.com](https://vercel.com/) and sign up/log in with GitHub.
2.  Click **"Add New..."** -> **"Project"**.
3.  Import your `solid-spoon` repository from the list.
4.  Vercel will detect it's a Vite project.
5.  Click **"Deploy"**.
6.  **Done!** Your site will automatically update whenever you push code changes to GitHub.

## Option 3: GitHub Pages (Free & Integrated)
Hosts directly from your repository.

1.  **Install the gh-pages package**:
    Run this command in your terminal:
    ```powershell
    npm install gh-pages --save-dev
    ```

2.  **Update `package.json`**:
    Add these lines to your `package.json` file:
    ```json
    // Add inside "scripts"
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
    ```

3.  **Update `vite.config.js`**:
    Add your repository name as the base:
    ```javascript
    export default defineConfig({
      plugins: [react()],
      base: '/solid-spoon/', // Add this line!
    })
    ```

4.  **Deploy**:
    Run:
    ```powershell
    npm run deploy
    ```
