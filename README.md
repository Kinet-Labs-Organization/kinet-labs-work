# Kinet Labs website (React + Vite)

## Put it online with Vercel

Option A, with GitHub
1. Create a new GitHub repository and upload everything in this folder (not `node_modules` or `dist`).
2. On vercel.com choose Add New, then Project, and pick that repository.
3. Vercel detects Vite by itself. Leave the settings as they are and press Deploy.
4. In the project's Settings, then Domains, add kinetlabswork.com and follow the DNS steps.

Option B, from your computer
1. Install Node 18 or newer.
2. In this folder run `npm install`, then `npx vercel`, and answer the questions.
3. Run `npx vercel --prod` to publish.

## Change your details

Open `public/config.js`. Email, phone, address, Facebook, Instagram, office hours, prices and the Nudge Beat
text are all there. Change a value, redeploy, and every page updates. A blank price shows "Custom quote".
Put the web app link in `nudgeBeatUrl` to show an "Open Nudge Beat" button.

## Change wording

Each page's text is in `src/pages/<name>.html`. The menu is `src/components/Header.jsx`
and the footer is `src/components/Footer.jsx`. Colours and layout are in `public/assets/style.css`.

## Run it on your computer

    npm install
    npm run dev

Before you launch, read the notes in the chat about the legal pages: they are drafts for your lawyer to check.
