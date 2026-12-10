# MOE Student Hub — desktop demonstration

An Electron demonstration of the MOE Student Hub concept. It includes a student web and school staff web that share an original LMS-inspired design system, plus a separate Azure-inspired admin console.

## Demonstration workspaces
- **Student Web:** courses, lessons, homework, quizzes, results, certificates, cafeteria ordering and rewards, Calling Wallet preview, notifications, support, and profile.
- **School Staff Web:** teaching and learning, student learning overview, homework, support requests, activities, and profile. The Special Education Teacher demo role includes additional sample support-plan and accommodation views.
- **Admin Console:** separate Principal, School Administration, and Special Education demo workspaces.

Use the **Preview role** selector to explore the role-specific screens. Student and staff pages share the same LMS visual system; admin pages use a separate enterprise administration theme.

## Build locally
1. Install Node.js 20 or later.
2. Run `npm install`.
3. Run `npm start` to preview.
4. Run `npm run dist` to build Windows packages.

## Automated Windows build
Open **Actions → Build Windows app → Run workflow**. When the build finishes, download the `MOE-Student-Hub-Windows` artifact from the workflow run.

## Important
This application uses sample content and an in-process Electron demo backend. Its role checks demonstrate navigation and action boundaries, but role switching is not authentication and is not sufficient protection for real student or staff data. No data or actions are saved or sent. There is no Ministry sign-in, connected student record, live messaging, payment, Calling Wallet, or Ministry integration.

A production service requires an authenticated identity provider, server-side authorization on every data request, approved APIs, data protection and security review, and authorization from the Ministry of Education. The client-side demo must not be used as the security boundary for production data.

The MSIX identity and publisher in this starter configuration are placeholders. A production MSIX must use the correct organization identity and a trusted signing certificate. Do not distribute it as an official Ministry application until authorized.
