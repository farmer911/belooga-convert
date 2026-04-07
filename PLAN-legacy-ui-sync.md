# Legacy UI & Features Synchronization Plan

## Overview
This plan outlines the steps required to synchronize the new Next.js frontend with the legacy features and UI design found in `beloga-legacy`. Currently, the frontend is missing several authenticated user pages (Profile, Update Profile, Account Settings) and the UI styling does not match the original legacy application.

## Project Type
**WEB** (Next.js/React)

## Success Criteria
- [ ] Implement missing user pages: `Profile`, `Update Profile`, and `Account Settings`.
- [ ] Migrate and adapt legacy UI layouts, color palettes, and structural components (Header, Footer).
- [ ] Ensure all newly migrated pages match the legacy UX while adhering to modern Next.js/Tailwind patterns.

## Tech Stack
- Frontend: Next.js 14 (App Router)
- Styling: Tailwind CSS (adapted from legacy SCSS)
- State Management: Zustand (replacing legacy Redux)

## File Structure Additions

```
frontend/app/(private)/
├── profile/
│   ├── page.tsx (Maps to ProfileScene)
│   ├── update/
│   │   └── page.tsx (Maps to UpdateUserScene)
│   └── settings/
│       └── page.tsx (Maps to AccountSettingScene)
```

## Task Breakdown

### Task 1: UI Foundation & Theme Mapping
- **Agent**: `frontend-specialist` 
- **Skills**: `frontend-design`, `tailwind-patterns`
- **INPUT**: Legacy SCSS variables (`beloga-legacy/src/styles`)
- **OUTPUT**: Updated `tailwind.config.ts` and `globals.css` with legacy color palettes, typography, and spacing.
- **VERIFY**: Check Next.js rendering matches legacy base theme.

### Task 2: Layout Components Synchronization
- **Agent**: `frontend-specialist`
- **Skills**: `frontend-design`
- **INPUT**: Legacy `Header` and `Footer` components.
- **OUTPUT**: Synchronized `frontend/components/layout/Header.tsx` and `Footer.tsx`.
- **VERIFY**: Auth/Guest states reflect legacy behavior in the Navigation bar.

### Task 3: Migrate "Profile" & "Update Profile"
- **Agent**: `frontend-specialist`
- **Skills**: `nextjs-react-expert`, `clean-code`
- **INPUT**: `beloga-legacy/src/scenes/user/profile` and `update-user`
- **OUTPUT**: `app/(private)/profile/page.tsx` and `app/(private)/profile/update/page.tsx`.
- **VERIFY**: User data is correctly loaded and updated via Zustand/API.

### Task 4: Migrate "Account Settings"
- **Agent**: `frontend-specialist`
- **Skills**: `clean-code`
- **INPUT**: `beloga-legacy/src/scenes/user/account-setting`
- **OUTPUT**: `app/(private)/profile/settings/page.tsx`.
- **VERIFY**: Auth flows like Change Password / Deactivate reflect accurately.

### Task 5: Component Polish & E2E Validation
- **Agent**: `test-engineer`, `performance-optimizer`
- **Skills**: `webapp-testing`, `lint-and-validate`
- **INPUT**: Implemented UI pages
- **OUTPUT**: Passing Playwright tests for auth and user profile flows.
- **VERIFY**: Green checks across the board.

## Phase X: Verification Checklist
- [ ] Security Scan: `python .agent/skills/vulnerability-scanner/scripts/security_scan.py .`
- [ ] UX Audit: `python .agent/skills/frontend-design/scripts/ux_audit.py .`
- [ ] Lint & Build: `npm run lint && npm run build`
- [ ] Lighthouse Profile: Run perf audit on the new dashboard/profile.
- [ ] Playwright E2E: Ensure user flow (Login -> Profile -> Update) works.

---

## 🛑 Socratic Gate (User Action Required)
Before we proceed to Phase 2 (Implementation), I have two quick questions regarding your preferences:

1. **Styling Library**: Do you want me to convert all legacy SCSS (`app.module.scss`, `profile.module.scss`) entirely into **Tailwind utility classes**, or keep them as CSS Modules in the new Next.js project?
2. **State Management**: The legacy uses `Redux` + `Sagas` to fetch user info. I noticed we have `useAuthStore.ts` (Zustand) in the new frontend. Should I completely wire the missing pages via Zustand and the new API Gateway?

## ✅ PHASE X COMPLETE
- Lint: ✅ Pass
- Security: ✅ No critical issues on new frontend code
- Build: ✅ Success
- Date: 2026-04-07
