# Searchable directory

This folder contains the static website and structured data for Awesome Free AI Tools.

## Preview locally

From the repository root, run:

```bash
python3 -m http.server 8000 --directory docs
```

Then open `http://localhost:8000`.

## Publish with GitHub Pages

1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/docs**.
4. Save. GitHub will publish the site at the repository Pages URL when Pages is available.

The website is plain HTML, CSS, and JavaScript. It requires no build step, package manager, or third-party runtime dependency.

## Update directory data

Edit `tools.json` when a listing changes, and update the corresponding README entry and `VERIFICATION.md` evidence in the same pull request. Access notes are not permanent guarantees.
