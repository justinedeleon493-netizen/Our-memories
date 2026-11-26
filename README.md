# Our little memories

A photo and video gallery with an upload button. Hosted on Vercel, with uploads stored in Vercel Blob.

## Project layout

    public/index.html     the page
    public/media/         the photos and videos that came with the site
    api/media.js          lists everything that was uploaded
    api/upload.js         gives the browser permission to upload (needs the password)
    api/delete.js         deletes an upload (needs the password)
    api/check.js          checks the password before an upload starts
    api/_auth.js          shared password check and wrong-password limiter
    vercel.json           security headers and caching
    public/404.html       the missing-page screen

## Setup

1. Put this folder on GitHub (new repository, upload or push these files).
2. On vercel.com choose Add New > Project, import the repository, and press Deploy.
   Leave every setting at its default.
3. Open the project > Storage > Create Database > Blob. Name it anything, keep it Public,
   and connect it to the project. Vercel adds the BLOB_READ_WRITE_TOKEN variable for you.
4. Project > Settings > Environment Variables: add UPLOAD_PASSWORD with a password only you know.
5. Project > Deployments > the latest one > Redeploy, so the new variables take effect.
6. Install the one dependency and commit it, so Vercel can build the API routes (do this before step 5):

       npm install @vercel/blob
       git add package.json package-lock.json
       git commit -m "add blob"
       git push

   (Do this before step 5 if you can; the push triggers a redeploy by itself.)

## Using it

- Press "+ Add memories", type the password, choose photos or videos.
- Big photos are shrunk in the browser before upload. Videos upload as they are (up to 500 MB each).
- Open any uploaded item and press Delete (top left) to remove it.

## Running locally (optional)

    npm install
    npm i -g vercel
    vercel link
    vercel env pull .env.local
    vercel dev

## What is built in

- Keyboard and screen reader friendly: skip link, labelled password fields, inline errors instead of pop-ups,
  photo counts announced in the viewer and 44px buttons.
- Motion is limited to a one-time bloom and fade-in. Nothing loops, and videos only play when opened,
  so no pause button is needed. Reduced-motion settings switch the animation off.
- Loading placeholders, a retry message if uploads cannot be fetched, and tab links such as `/#videos`.
- Passwords are compared in constant time. Wrong guesses are limited to 8 a minute per visitor. The limit lives
  in one server instance's memory, so it slows guessing but is not a hard cap.
- Uploads accept only listed photo and video types, at most 500 MB each. Server errors stay in the Vercel logs.
- The page asks search engines to stay away (`noindex`, `robots.txt`). That is not a lock: anyone with the link
  can still view the gallery.
- `vercel.json` sends the security headers. The Content-Security-Policy is report-only on purpose. After deploying,
  upload one photo with the browser console open; if it shows no policy warnings, rename the header to
  `Content-Security-Policy` to enforce it.

## Adding photos by hand

Copy the file into `public/media/`, then add one line to `BUILT_IN` in `public/index.html`
with its pixel size (`w`, `h`). An optional `alt` describes the picture for screen readers.
