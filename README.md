# Our Little Universe — romantic New Year website

A small, mobile-first romantic website made with plain HTML, CSS and JavaScript. It can be hosted free using GitHub Pages.

## 1. Personalise it
Open `script.js` and edit the `CONFIG` values:
- `partnerName`: the name shown on the welcome screen
- `letter`: the secret love letter
- `gift`: the message inside the surprise gift
- `newYear`: countdown target (currently Jan 1, 2027, India time)

## 2. Add your photos
Replace the four sample image files in `assets/` with your own photos. Keep the exact filenames:
- `memory-1.jpg`
- `memory-2.jpg`
- `memory-3.jpg`
- `memory-4.jpg`

For best results, use portrait photos. If your image is PNG, either convert it to JPG or update the matching image filename in `index.html`.

## 3. Add your song
Put an MP3 you are allowed to use in the `assets` folder and name it `our-song.mp3`. The music button starts playback after the visitor taps it (iPhone browsers generally block autoplay).

## 4. Publish free with GitHub Pages from an iPhone
1. In Safari, open https://github.com and sign in or create a free account.
2. Tap `+` → `New repository`.
3. Name it `our-little-universe`, choose `Public`, and create it.
4. Open the repository and use `Add file` → `Upload files`.
5. Upload `index.html`, `style.css`, `script.js`, and the entire `assets` folder. If the mobile upload flow cannot upload a folder, upload the four image/audio files individually after creating `assets` with a placeholder file, or use GitHub's web editor to create each file at `assets/filename`.
6. Commit the files.
7. Open repository `Settings` → `Pages`.
8. Under `Build and deployment`, choose `Deploy from a branch`, branch `main`, folder `/ (root)`, then Save.
9. Wait a minute or two. Your link will look like:
   `https://YOUR-GITHUB-USERNAME.github.io/our-little-universe/`

## 5. Test before sharing
Open the published link in a private Safari tab and check:
- photos load
- music plays after tapping
- letter opens
- gift opens
- countdown shows the correct time

## Privacy note
A public GitHub Pages website can be viewed by anyone with the link (and may be discoverable). Do not upload intimate/private photos or sensitive information. Use photos you both consent to share. Anyone who has the link can view the page.
