# AKSA — REPLACE THE OLD PHOTO AND VIDEO GALLERY

The website is configured to show **only the newest eight photos and two videos** from the latest ChatGPT upload.

The GitHub code has already been updated. To transfer the binary media, upload the prepared file `AKSA_NEW_8_PHOTOS_2_VIDEOS.zip` to THIS `incoming/` folder (GitHub → Add file → Upload files → Commit changes).

The GitHub Actions workflow `.github/workflows/import-customer-gallery.yml` will:

1. Verify that the archive contains the expected eight photos and two videos.
2. Delete old gallery files inside `assets/aksa-photos` and `assets/aksa-videos`.
3. Extract the new optimized images, thumbnails, video posters and MP4s.
4. Commit and deploy the new files through GitHub → Vercel.

**Important:** Do not upload the previous 94-media archive. Only upload `AKSA_NEW_8_PHOTOS_2_VIDEOS.zip`.

The old 84-photo, 10-video gallery is no longer referenced in `index.html` or `gallery.html`. The rest of the AKSA website, CNC machining specifications, ATC and enquiry form remain intact.

Do not add login credentials, private email passwords or API secrets to GitHub.
