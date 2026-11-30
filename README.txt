Udaipur wedding — local copy

Open http://localhost:3000 while the server is running.
To restart: open a terminal in this folder and run npm start.
No dependency installation is required (Node.js is required).

The supplied site's public HTML, compiled JavaScript, CSS, artwork and music
are retained locally. This is a static production mirror, not the original
uncompiled React source project. mobile.css contains the mobile refinements.
Optimized WebP copies reduce referenced image bytes by approximately 67%.
Original image files are also retained for editing/reference.

Google Fonts needs internet. Maps, calendar and WhatsApp links retain the
original destinations. RSVP opens WhatsApp to the original site's number;
there is no local RSVP database. No messages were sent during verification.

Start the server with: node server.cjs
Stop it by stopping the corresponding Node process.

Vercel deployment
Run npm run build to copy browser assets into dist/.
vercel.json selects the static framework and dist output directory.
The localhost server is intentionally excluded from the deployment output.
