# Yail Dominic Lebrillo — Portfolio

Personal portfolio for Yail Dominic E. Lebrillo, BS Computer Engineering student at Holy Cross of Davao College.

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Files

```
index.html            page content and sections
style.css             black and red theme, layout, animations
script.js             projects, skills filter, typing effect, cursor glow, contact form
assets/profile.webp   portrait
assets/cursor.svg     custom cursor
assets/cursor-hover.svg  custom cursor over links and buttons
assets/favicon.svg    browser tab icon
```

## Run it locally

Open `index.html` in a browser, or run a small local server:

```
npx serve .
```

## Put it on GitHub

1. Create a new repository on GitHub, for example `portfolio`.
2. Upload all of these files, keeping the `assets` folder as it is. Either drag them into "Add file > Upload files" on GitHub, or run:

```
git init
git add .
git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

## Deploy on Vercel

1. Go to vercel.com and sign in with GitHub.
2. Click "Add New > Project" and import the `portfolio` repository.
3. Framework preset: **Other**. Leave the build command empty and the output directory as the root.
4. Click **Deploy**. Every push to `main` redeploys the site automatically.

## Contact form

The form sends messages to `dominiclebrillo@gmail.com` through FormSubmit (formsubmit.co), so no server is needed.

- The **first** time someone submits the form on the live site, FormSubmit emails an activation link to dominiclebrillo@gmail.com. Click it once, and every message after that goes to the inbox.
- Send yourself a test message right after deploying so the activation happens before a recruiter writes in.
- To change the inbox, edit `const TO = ...` near the bottom of `script.js`.

## Editing content

- Projects and skills: the `projects` and `skills` lists at the top of `script.js`.
- Everything else (intro, education, process, involvement, contact details): `index.html`.
- Facebook link: replace the search link in `index.html` with your profile URL.
- Colors: the `--red`, `--bg` and related variables at the top of `style.css`.
