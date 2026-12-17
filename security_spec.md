# Security Specification — Learn Python School

## 1. Data Invariants

1. **PII & Profile Isolation**: `users/{userId}` contains `email` and `displayName` and is strictly readable and writable only by the authenticated owner (`request.auth.uid == userId`) with verified email (`request.auth.token.email_verified == true` for writes). No collection-level `list` is allowed on `users`.
2. **Master Gate Ownership**: Subcollections `users/{userId}/lessonProgress/{lessonSlug}` and `users/{userId}/certificates/{certId}` verify both `request.auth.uid == userId` and existence of the parent `/users/{userId}` document via `get()` / `exists()`.
3. **Immutable Ownership & Creation Timestamps**: `uid` and `createdAt` cannot be modified on update; `createdAt` and `updatedAt` must equal `request.time`.
4. **Strict Key & Size Bounds**: Every document enforces `keys().hasAll(...)` and `keys().hasOnly(...)` on create, `affectedKeys().hasOnly(...)` per action on update, string `.size()` limits, bounded list lengths (`completedLessons <= 35`, `recentLessons <= 15`, `solvedExercises <= 10`), and numeric range checks (`quizScore >= 0 && quizScore <= 10`).

## 2. Dirty Dozen Adversarial Payloads

1. Unauthenticated read of `/users/userA`.
2. Authenticated `userB` attempting `get` on `/users/userA`.
3. Authenticated `userB` attempting `list` on `/users`.
4. Shadow field injection on `/users/userA` create (`isAdmin: true`).
5. Identity spoofing on `/users/userA` create (`uid: "userB"`).
6. Oversized `displayName` (500 characters) on `/users/userA`.
7. Client-forged `createdAt` timestamp (not `request.time`) on `/users/userA`.
8. Unverified email user attempting write to `/users/userA`.
9. Modifying immutable `uid` or `createdAt` during update of `/users/userA`.
10. Unbounded array attack (`completedLessons` with 40 entries) on `/users/userA`.
11. Orphaned `lessonProgress` write where parent `/users/userA` does not exist or path `lessonSlug` fails regex.
12. Modifying an issued certificate (`users/userA/certificates/cert1`) after creation (immutable record).
