# Firebase Security Rules Overview — IELTS Path

## Purpose & Posture

The rules in `firestore.rules` and `storage.rules` enforce a **strict default-deny, owner-isolated posture**:

1. **Default-Deny Catch-All:** Every unmatched Firestore path and Firebase Storage path denies all reads and writes (`if false`).
2. **Owner-Only Profile Reads (`users/{uid}`):** Profiles contain learner email and study preferences; `allow get` is strictly scoped to `isOwner(userId)` or `isAdmin()`, and `allow list` is denied (`if false`) to prevent user enumeration.
3. **Immutable `student` Role & No Hardcoded Admin Emails:** Client registration can only create `role: "student"`. Updates cannot modify `uid`, `role`, `email`, or `createdAt`. Admin permissions are never inferred from hardcoded email addresses or profile fields—they require a server-managed `/admins/{uid}` marker (`allow write: if false` for clients).
4. **Truthful Verification Enforcement:** Clients cannot falsely set `emailVerified: true`; both create and update enforce `incoming().emailVerified == (request.auth.token.email_verified == true)`.
5. **Storage Isolation:** User uploads are scoped strictly under `user-submissions/{uid}/...` with MIME type and file-size caps (`15 MB` audio, `5 MB` images, `2 MB` PDF/text), while public learning assets allow authenticated reads and deny all client writes.

## Known Limitations (Current Auth Stage)

- **Server-Side Admin Role Assignment Not Yet Provisioned:** Promoting a user to `admin` requires writing a marker document at `/admins/{uid}` (or setting custom claims) via Firebase Admin SDK / a protected Cloud Function in a later stage. Client-side `/admin` route guards are UX-level only and do not substitute for server-side verification.
- **Storage Rules Deployment:** `storage.rules` must be deployed explicitly via Firebase CLI (`firebase deploy --only storage`) once Firebase Storage is activated in the console.
