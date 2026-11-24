# Our little memories

A photo and video gallery with an upload button. Hosted on Vercel, with uploads stored in Vercel Blob.

## Project layout

    public/index.html     the page
    public/media/         the photos and videos that came with the site
    api/media.js          lists everything that was uploaded
    api/upload.js         gives the browser permission to upload (needs the password)
    api/delete.js         deletes an upload (needs the password)

## Setup

1. Put this folder on GitHub (new repository, upload or push these files).
2. On vercel.com choose Add New > Project, import the repository, and press Deploy.
   Leave every setting at its default.
3. Open the project > Storage > Create Database > Blob. Name it anything, keep it Public,
   and connect it to the project. Vercel adds the BLOB_READ_WRITE_TOKEN variable for you.
4. Project > Settings > Environment Variables: add UPLOAD_PASSWORD with a password only you know.
5. Project > Deployments > the latest one > Redeploy, so the new variables take effect.
6. Install the one dependency and commit it, so Vercel can build the API routes:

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
