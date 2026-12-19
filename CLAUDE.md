# CLAUDE.md — graspello.com

This repo is the live marketing site for Graspello Enterprises (authorised channel and
distribution partner for M.M. Traders, IS 694 BIS-licensed PVC wire manufacturer).

## The site is LIVE from `main`
- GitHub Pages publishes `main` to https://graspello.com within a minute or two of a push.
- Custom domain is set by the `CNAME` file (`graspello.com`). Never delete or change it.
- DNS is at GoDaddy (A records 185.199.108-111.153, `www` CNAME -> realpradyumn.github.io).

## Workflow rules
1. **Pull first.** Run `git pull origin main` before any edit. Changes are made from several
   places (VS Code, Claude Code on the web, GitHub web editor), so a stale copy overwrites fixes.
2. **Experiments go on a branch** (e.g. `exp/new-hero`). Only push to `main` when the change is
   ready to be public. Prefer a pull request so the change is reviewable.
3. **Log every change in `CHANGELOG.md`.** Add one line at the top under today's date:
   `- YYYY-MM-DD · <who/where: VS Code | Claude web | GitHub> · <what changed and why>`.
   The project coordinator and the cockpit's tech lane read this file and the commit log to
   keep track of website work, so keep it short and plain.
4. Write clear commit messages (not "Update index.html").

## Cockpit rule

When you ship, finish a step, get stuck, or need Prady, update the cockpit. In a Claude project thread, send the cockpit thread (cmsg_01VJ7e1WEDfBCWwBmhcqskAs9t3JQGnnFeNNnxkN9fpFsT) a one-line update. In Claude Code on Prady's Mac, also log it in CHANGELOG.md.

## Site structure
- `index.html` — single-page site (all CSS and JS inline). `syles.css` is a small extra file.
- Images: `G..png`, `G. (2).png`, `G.-3.png`, `graspelloblue.png`.

## Enquiry form
- The "Submit Enquiry" form (`#enquiryForm`) posts JSON (as text/plain) to a Google Apps Script
  web app in Graspello's own Google account. Its URL is `ENQUIRY_ENDPOINT` in `index.html`.
- Script source: `apps-script/enquiry-handler.gs`. It appends each enquiry to the "Enquiries"
  tab of the bound Google Sheet and emails an alert to pradyumn@graspello.com (ALERT_EMAIL). Editing the copy in this repo
  does NOT change the live script: paste it into the Apps Script editor and redeploy
  (Manage deployments > Edit > New version) so the URL stays the same.
- Keep the hidden `_honey` field (spam trap) and the error fallback message.

## Business facts to keep consistent
- Phone +91 8882847378, email contact@graspello.com, B-35/3 Jhilmil Industrial Area, Shahdara, Delhi 110095.
- BIS License No. 8700194217 (IS 694). Products: PVC insulated copper/aluminium wires up to 25 sq mm.
