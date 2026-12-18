# Murdoch's Vendor Platform documentation

The vendor user guide for Murdoch's Vendor Platform, built with [Mintlify](https://mintlify.com).

## Preview locally

```
npm i -g mint
mint dev
```

Check for broken links with `mint broken-links`.

## Structure

| Path | Contents |
| --- | --- |
| `index.mdx` | Welcome page |
| `getting-started/` | Accepting an invite, signing in, onboarding (new and existing vendors) |
| `portal/` | Portal overview, notifications, resources |
| `company-information/` | Each company information section, update requests, unlocking sections |
| `products/` | New Item Setup (NIS) and Product Images & Content (PIC) |
| `account/` | Adding and managing users |
| `issues/` | Reporting a problem with the platform |
| `faq/` | Q&A for common vendor questions |
| `images/` | Screenshots, grouped by section |

## Screenshots

Screenshots come from a fake "Example Vendor" account on an isolated local copy of the platform. See `scripts/docs_screenshots.py` and the `docs_demo` app in the Murdochs SRM repo. Each image in a page has a `SCREENSHOT` comment describing what it must show.
