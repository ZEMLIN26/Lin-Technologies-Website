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


## 2. Customizing content

- **Rates / services:** edit the cards in `services.html`.
- **Logo:** `assets/icon.svg` is the vector mark used in the nav/footer; `favicon.ico` and the PNGs in `assets/` are pre-generated from it for browser/device compatibility. Regenerate them if you change the design.
- **Legal info:** `about.html` contains the legal name (15516871 Canada Inc.) and trade name (LIN TECHNOLOGIES).
- **Colors:** defined once as CSS variables at the top of `style.css` (`--blue`, `--cyan`, `--navy`, etc.) — change them there to restyle the whole site.