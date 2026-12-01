# Firestore Security Specification — Auth, Profiles & LMS (Steps 05–08)

## 1. Data Invariants

1. **Default-Deny Catch-All:** Every collection not explicitly matched is denied for both `read` and `write`.
2. **Owner-Only Profile & Progress Access:** `/users/{userId}` and its subcollections (`private`, `courseProgress`, `lessonProgress`) can only be accessed by the owning user (`request.auth.uid == userId`) or a server-verified admin (`/admins/{uid}`).
3. **Immutable `student` Role on Client Writes:** Client creation of `/users/{userId}` strictly enforces `role == "student"`. Client updates cannot change `role`, `uid`, `email`, or `createdAt`.
4. **Read-Only Published Course Content:** `/courses/{courseId}`, `/courses/{courseId}/modules/{moduleId}`, and `/courses/{courseId}/lessons/{lessonId}` deny all client `create`, `update`, and `delete` operations (`if false`), and only permit `get`/`list` for documents explicitly marked `published == true`.
5. **Owner-Scoped Verified Learner Progress:** Writes to `users/{userId}/courseProgress/{courseId}` and `users/{userId}/lessonProgress/{lessonId}` require `isVerifiedUser()`, exact `isOwner(userId)`, parent `/users/{userId}` Master Gate existence, bounded `completedLessonIds.size() <= 500`, `progressPercentage` in `0..100`, `request.time` server timestamps, and immutable `userId`, `courseId`, `lessonId`, and `startedAt`.
6. **Secure List Queries (Query Enforcer):** `allow list` on `courseProgress` and `lessonProgress` enforces `resource.data.userId == request.auth.uid && userId == request.auth.uid` without costly `get()` calls inside list rules.

## 2. Adversarial "Dirty Dozen" Payloads

1. Unauthenticated `get` on `/users/u1` or `/users/u1/courseProgress/c1` -> `PERMISSION_DENIED`
2. Cross-user `get` or `list` on `/users/u2/courseProgress` as `u1` -> `PERMISSION_DENIED`
3. Collection listing (`getDocs(collection(db, "users"))`) as student -> `PERMISSION_DENIED`
4. Student `create`, `update`, or `delete` on `/courses/c1` or `/courses/c1/lessons/l1` -> `PERMISSION_DENIED`
5. Reading an unpublished course/lesson (`published: false`) as student -> `PERMISSION_DENIED`
6. Registration payload attempting `role: "admin"` -> `PERMISSION_DENIED`
7. Shadow update injecting extra key (`isPro: true`) on `courseProgress` or `lessonProgress` -> `PERMISSION_DENIED`
8. Unverified user attempting to write `courseProgress` or `lessonProgress` -> `PERMISSION_DENIED`
9. Updating immutable `courseId`, `lessonId`, `userId`, or `startedAt` in progress docs -> `PERMISSION_DENIED`
10. Out-of-range `progressPercentage: 150` or oversized `completedLessonIds` (> 500) -> `PERMISSION_DENIED`
11. Client-forged `lastAccessedAt` / `lastViewedAt` (`!= request.time`) -> `PERMISSION_DENIED`
12. Invalid path ID (`> 128` chars or non-alphanumeric characters) -> `PERMISSION_DENIED`
