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

## Directory sections and offer data

The website has three navigation sections:

- **Free AI Tools** — the existing `tools.json` directory, including its search, category filter, and access-model filter.
- **Student Offers & Discounts** — verified education pricing, student plans, and student-only benefits.
- **Limited-Time Deals** — time-limited promotions and campaigns.

Student and deal records live in `offers.json`. Keep the two arrays separate. Each published record must include:

- `name`, `description`, and `benefit`
- `eligibility` and `country` (use explicit wording such as “Not confirmed” when unknown)
- `status` (for example, Active, Expiring soon, or Expired)
- `verification` (ISO date, `YYYY-MM-DD`)
- `source` (the official provider offer or terms URL)

Add `expiry` when the provider publishes an end date. Do not invent discounts, eligibility, expiry dates, or country availability. Recheck active offers regularly and remove or mark expired offers promptly. A free plan is not automatically a student offer or a limited-time deal.
