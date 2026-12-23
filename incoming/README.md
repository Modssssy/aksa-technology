# Upload AKSA workshop photo archive here

**One-time action:** Open this `incoming` directory in GitHub and choose **Add file → Upload files**. Upload the original `Downloads.7z` file (about 11 MB). Commit to `main`.

The GitHub Actions workflow named **Import AKSA Workshop Photos** extracts the JPGs, makes web-friendly WebP images and thumbnails, commits them under `assets/aksa-photos/`, adds the **Real Photos** navigation link, and removes the 7z archive from the repository. You can use the link to `gallery.html` afterward.

Do not rename or unzip the file yourself. Please upload only trusted archives. The workflow will not try to label individual brands or travel sizes from photos.

Important: This workflow can only access a ZIP/7z archive uploaded **to GitHub**. The copy uploaded in ChatGPT is not directly accessible from GitHub Actions.
