# Firebase Setup Guide — IELTS Path (`ilets-b38c4`)

This guide covers configuring and operating the Firebase backend for **IELTS Path** with Next.js App Router.

---

## 1. Firebase Project Requirements

- **Firebase Project ID:** `ilets-b38c4`
- **Target Plan:** **Blaze (Pay-as-you-go)** is required before enabling Cloud Functions v2, Firebase Storage buckets in all regions, and App Check at scale.
- **Provisioned Config:** AI Studio generated `firebase-applet-config.json` containing the web app config and named Firestore database ID (`firestoreDatabaseId`).

---

## 2. Where to Find Web App Configuration

1. Open the [Firebase Console](https://console.firebase.google.com/) and select project **`ilets-b38c4`**.
2. Go to **Project Settings (gear icon) → General → Your apps**.
3. Select the registered Web App (`1:240272102900:web:079f875be1b62ab96595a1`) and copy the `firebaseConfig` values.
4. If using Analytics, copy the `measurementId` (`G-...`) from the same panel or **Analytics → Dashboard**.

---

## 3. Environment Variable Setup

Copy `.env.example` to `.env.local` (never commit `.env.local`):

```bash
cp .env.example .env.local
```

Populate the public `NEXT_PUBLIC_FIREBASE_*` keys:

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID=ilets-b38c4`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID` *(optional — required only for Analytics)*
- `NEXT_PUBLIC_FIREBASE_DATABASE_ID` *(matches `firestoreDatabaseId` in `firebase-applet-config.json`)*
- `NEXT_PUBLIC_FIREBASE_APP_CHECK_SITE_KEY` *(optional in dev — reCAPTCHA Enterprise site key for production)*

**Security rule:** Never prefix `GEMINI_API_KEY` or `FIREBASE_ADMIN_*` credentials with `NEXT_PUBLIC_`.

---

## 4. Authentication Provider & Email Template Setup (Manual Console Action Required)

Auth providers are **not** enabled automatically for your custom flows. In **Firebase Console → Authentication → Sign-in method**:

1. Enable **Email/Password** (leave passwordless email link optional unless needed).
2. Enable **Google** (select a project support email and confirm the Web SDK client ID).
3. Under **Authentication → Settings → Authorized domains**, verify `localhost`, your Cloud Run/AI Studio preview domain, and your production domain are listed.
4. Under **Authentication → Templates**, review and customize the **Email address verification** and **Password reset** templates:
   - Verify the sender name (`IELTS Path`) and reply-to support address.
   - Confirm the action URL points to your hosted domain's Firebase auth handler (`https://ilets-b38c4.firebaseapp.com/__/auth/action` or your custom verified domain).

---

## 5. Firestore Activation

1. In **Firebase Console → Firestore Database**, verify the database is active (`ai-studio-ieltspractice-1b22769b-fb68-411f-a50f-862df9d58ac8` or `(default)` if migrating).
2. Do not seed production collections manually with unrestricted rules.
3. Keep `NEXT_PUBLIC_FIREBASE_DATABASE_ID` aligned with your active database ID so `getFirestore(app, databaseId)` connects to the right instance.

---

## 6. Firebase Storage Activation

1. In **Firebase Console → Storage**, click **Get started**.
2. Choose **Start in production mode** (never test mode) and select the same region as Firestore where possible.
3. Deploy the repository's `storage.rules` before accepting any user uploads.

---

## 7. App Check Configuration (Abuse Prevention)

1. In Google Cloud Console, create a **reCAPTCHA Enterprise** site key for your production and preview domains.
2. Open **Firebase Console → App Check → Apps**, register your Web app with **reCAPTCHA Enterprise**, and copy the public site key into `NEXT_PUBLIC_FIREBASE_APP_CHECK_SITE_KEY`.
3. **Local Development:** Leave `NEXT_PUBLIC_FIREBASE_APP_CHECK_SITE_KEY` blank to skip App Check locally without breaking SSR/dev, or configure a registered App Check debug token strictly in `.env.local` (never in production).
4. **Enforcement:** Keep App Check **unenforced** until verified across all domains, then enable enforcement for Firestore, Storage, and Cloud Functions.

---

## 8. Security Rules Deployment Instructions

Install the Firebase CLI (`npm install -g firebase-tools`) and deploy rules explicitly when authorized:

```bash
firebase login
firebase use ilets-b38c4
firebase deploy --only firestore:rules,storage
```

Review `docs/FIREBASE_SECURITY.md` and run ESLint security-rule checks before every deployment.

---

## 9. Local Development Instructions

```bash
npm install
npm run lint    # Runs ESLint (including Firestore rules checks) and tsc --noEmit
npm run build   # Verifies Next.js SSR + production bundle
npm run dev     # Starts Next.js on http://localhost:3000
```

For isolated offline backend testing, run the Firebase Emulator Suite (`firebase emulators:start`) in future stages.

---

## 10. Production Deployment Checklist

- [ ] Email/Password and Google Auth providers enabled in Firebase Console (`ilets-b38c4`).
- [ ] Authorized domains include production and staging URLs.
- [ ] Firestore and Storage activated in production mode with `firestore.rules` and `storage.rules` deployed.
- [ ] reCAPTCHA Enterprise App Check key configured and verified before enforcing.
- [ ] Analytics `measurementId` configured (with user consent gating respected).
- [ ] Server-only secrets (`GEMINI_API_KEY`, Admin SDK, Stripe keys) stored in Cloud Secret Manager, never `NEXT_PUBLIC_*`.
- [ ] `npm run lint` and `npm run build` pass cleanly on CI before release.
