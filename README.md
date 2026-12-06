# AWA Agriculture Limited website

A static, enquiry-based website. No build step, no database. Enquiries open in WhatsApp (or email) with the customer's details filled in.

## Contact settings

These are already set in `script.js`. Change them here if your details ever change:

```js
const SETTINGS = {
  WHATSAPP_NUMBER: "2349073757945",   // WhatsApp Business number
  EMAIL: "awaagriculturefarm@gmail.com",  // business email
  INSTAGRAM: "awaagriculturefarm"     // your Instagram handle without @
};
```

## Deploy to Vercel

1. Create a new GitHub repository (for example `awa-agriculture-website`) and upload every file in this folder, keeping the `assets` folder structure.
2. Go to vercel.com, sign in with GitHub, click **Add New → Project**, and import the repository.
3. Framework preset: **Other**. Leave build command and output directory empty. Click **Deploy**.
4. Your site is live at `your-project.vercel.app`.
5. To use your own domain: Project → **Settings → Domains** → add the domain and follow the DNS instructions shown.

Alternative without GitHub: install the Vercel CLI (`npm i -g vercel`), open this folder in a terminal and run `vercel`, then `vercel --prod`.

## Updating content

- Photos live in `assets/img`. Replace a file with one of the same name to swap a photo, or add a new `<img>` line in the gallery section of `index.html`.
- Videos live in `assets/video`. Keep them short (under 1 minute) and compressed.
- Logos live in `assets/brand`.
