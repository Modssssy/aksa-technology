# Add all AKSA photos and videos to the website

The user uploaded **Downloads.zip** to ChatGPT containing **84 JPG photos and 10 MP4 videos** (94 files).

A new **AKSA_94_MEDIA_UPLOAD.zip** has been prepared, optimized for the website and sized around **11 MB**, well under GitHub's typical browser file size limit.

## One-step publication

1. Download **AKSA_94_MEDIA_UPLOAD.zip** from the ChatGPT conversation.
2. On GitHub, open this `incoming` directory on branch `main`.
3. Select **Add file → Upload files**.
4. Upload **AKSA_94_MEDIA_UPLOAD.zip** (the optimized version, not the 105 MB original).
5. Click **Commit changes**.
6. Open **Actions → Import AKSA Workshop Photos & Videos** to verify the import succeeds.

The GitHub Actions workflow `.github/workflows/import-customer-gallery.yml` will:
- Unpack the archive into `assets/aksa-photos/` and `assets/aksa-videos/`
- Commit 84 WebP photos, 84 image thumbnails, 10 MP4 videos and 10 video poster images
- Remove the uploaded ZIP from `incoming/`

The existing `gallery.html` uses the optimized media paths and automatically displays the real photos and videos when the files have been imported.

## Notes
- GitHub's browser uploader cannot accept the 105 MB original archive as one file. Use the optimized 11 MB archive provided in ChatGPT.
- Machine brands and exact machine travel sizes have not been mapped to individual photos; avoid asserting those from imagery.
- The customer enquiry email is separate from the gallery and still requires Vercel email configuration.
- ChatGPT's GitHub connector cannot send local binary files directly. This one GitHub upload is required.
