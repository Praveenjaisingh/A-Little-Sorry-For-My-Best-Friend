# A Little Sorry For You

## Run on your computer (Node 20.6 or newer)
1. `npm install`
2. Copy `.env.example` to `.env` and fill it in.
3. `npm start`, then open http://localhost:3000

## Put it online with Vercel
1. Upload this folder to GitHub (`.env` is left out automatically) and import it in Vercel. Set the project Root Directory to this repository's root; Vercel serves the page from `public/` and the endpoints from `api/`.
2. In Vercel: Project Settings > Environment Variables, add MAIL_USER, MAIL_PASS, MAIL_TO and WHATSAPP_NUMBER.
3. Deploy (or redeploy), open the link and test both buttons before sending it to her.

## Gmail app password
Turn on 2-Step Verification in your Google account, then create an app password and use it as MAIL_PASS.
