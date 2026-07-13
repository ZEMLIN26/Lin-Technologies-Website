# LIN TECHNOLOGIES — Company Website

A 4-page static site: **Home, Services, Client Intake, About.** No backend server required — the intake form emails you directly from the browser via EmailJS, so it deploys as a plain static site (Vercel, Netlify, Render Static Site, GitHub Pages, or even a shared host).

## Files

```
lin-technologies-site/
├── index.html          Home
├── services.html        Services + $25/hr rate
├── contact.html         Intake form
├── thank-you.html        Redirect target after form submit
├── about.html            Legal name / trade name
├── style.css              Shared styles
├── script.js               Mobile nav + EmailJS logic  ← edit this
├── favicon.ico
└── assets/                 Logo + favicon files
```

## 1. View it locally

No build step needed. Easiest way to preview with working relative links:

```bash
cd lin-technologies-site
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser. (Opening `index.html` directly by double-clicking also works, but a local server is closer to production.)

## 2. Set up email delivery (EmailJS) — required for the form to work

The form currently shows an error until you connect it to a real EmailJS account (takes about 5 minutes, free tier is plenty for a contact form).

1. Go to **https://www.emailjs.com** and create a free account.
2. **Add an Email Service** (Email Services → Add New Service): connect the Gmail account you want the notification to arrive at, or any SMTP account. This is what actually sends the mail.
3. **Create an Email Template** (Email Templates → Create New Template) with a body that uses these variable names (they must match exactly — the form already sends them):
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{phone}}`
   - `{{location}}`
   - `{{message}}`

   Set the template's **"To Email"** field to `mark595795213@gmail.com`.
4. Grab three values from your EmailJS dashboard:
   - **Public Key** — Account → General
   - **Service ID** — Email Services page
   - **Template ID** — Email Templates page
5. Open `script.js` and replace the three placeholder values near the top:

   ```js
   const EMAILJS_PUBLIC_KEY  = "YOUR_PUBLIC_KEY";
   const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";
   const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
   ```

6. Save, refresh `contact.html`, and submit a test entry. On success it redirects to `thank-you.html`; check your inbox (and spam folder the first time).

EmailJS's free tier includes 200 emails/month, which is generally enough for a contact form — upgrade later if volume grows.

## 3. Deploy to Vercel

No configuration file is needed since this is a static site.

**Option A — Vercel dashboard (no command line):**
1. Push this folder to a GitHub repository (or use Vercel's "drag and drop a folder" import on vercel.com).
2. On vercel.com, click **Add New → Project**, import the repo.
3. Leave all build settings blank/default (Framework Preset: "Other", no build command, output directory: `.`).
4. Click **Deploy**. Vercel will host it at a `*.vercel.app` URL, and you can attach a custom domain afterward in Project → Settings → Domains.

**Option B — Vercel CLI:**
```bash
npm install -g vercel
cd lin-technologies-site
vercel --prod
```

Either way, make sure you've already added your real EmailJS keys to `script.js` **before** deploying (or redeploy after editing).

## 4. Customizing content

- **Rates / services:** edit the cards in `services.html`.
- **Logo:** `assets/icon.svg` is the vector mark used in the nav/footer; `favicon.ico` and the PNGs in `assets/` are pre-generated from it for browser/device compatibility. Regenerate them if you change the design.
- **Legal info:** `about.html` contains the legal name (15516871 Canada Inc.) and trade name (LIN TECHNOLOGIES).
- **Colors:** defined once as CSS variables at the top of `style.css` (`--blue`, `--cyan`, `--navy`, etc.) — change them there to restyle the whole site.

## Notes

- No AI chatbot is included in this build (skipped per your request) — the Services/About/Contact pages carry that information instead. It can be added later either as a simple FAQ widget or an AI-powered one using an LLM API.
- All email handling happens client-side through EmailJS; no server, database, or API keys beyond EmailJS are required to run this site as-is.
