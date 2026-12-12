# Contributing

Thanks for helping improve **Awesome Free AI Tools**! We welcome accurate, useful, and clearly described additions.

## Before you submit

- Check that the tool is relevant to artificial intelligence.
- Use the official website or official source-code repository.
- Confirm the link works and is not a referral/tracking URL.
- Check that the tool is not already listed.
- Describe what it does in one concise sentence.
- Use an honest access label. A free tier may have quotas, credits, or regional limits.
- Do not claim that a tool is open source unless its source/model license supports that claim.

## Add a tool

1. Fork this repository.
2. Add the entry to the most relevant category in `README.md` and add the matching record to `docs/tools.json`.
3. Keep both files in sync: use the same tool name, official URL, category, and factual description. The website reads from `docs/tools.json`.
4. Keep the table format: `| [Tool](OFFICIAL_URL) | Short factual description. | Access label |`.
5. Keep entries alphabetically ordered by tool name within each category. Avoid duplicate listings across categories; choose the single best-fit category.
6. Open a pull request explaining what you added and how you checked it.

## Access labels

- **Free:** usable free access exists; mention limits when relevant.
- **Freemium:** free basic access with paid upgrades.
- **Open source:** include the official source link and respect the project's license.
- **Paid / usage-based:** payment is generally required.

If pricing is unclear or changes often, say **"Check current pricing"** rather than guessing.

## Validate your changes

Before opening a pull request, validate the directory data with `node scripts/validate-directory.mjs`. This checks required fields, duplicate names, allowed access types, and secure official URLs. You can also preview the website locally by following [`docs/README.md`](docs/README.md).

## Quality standards

We may decline entries that are:

- Broken, duplicate, misleading, or unrelated.
- Primarily promotional, affiliate, or referral links.
- Missing a useful description or official link.
- Unsupported by a public product page or source repository.

Please be respectful in issues and pull requests. See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

Thank you for contributing!
