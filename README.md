# MOE Student Hub — Windows desktop preview

A Windows desktop shell for the MOE Student Hub concept, built with Electron.

## Build locally
1. Install Node.js 20 or later.
2. Run `npm install`.
3. Run `npm start` to preview.
4. Run `npm run dist` to build Windows packages.

## Automated Windows build
Open **Actions → Build Windows app → Run workflow**. When the build finishes, download the `MOE-Student-Hub-Windows` artifact from the workflow run.

## Important
This is a front-end demonstration only. It does not authenticate with Ministry accounts or access student records, grades, messages, cafeteria payments, or other Ministry systems. Those require approved APIs, security review, and authorization from the Ministry of Education.

The MSIX identity and publisher in this starter configuration are placeholders. A production MSIX must use the correct organization identity and a trusted signing certificate. Do not distribute it as an official Ministry application until authorized.
