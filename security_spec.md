# Security Specification — Neema's Maths Quest Firestore Rules

## 1. Data Invariants
1. A parent account document at `/users/{userId}` can only be created by the verified owner (`request.auth.uid == userId && request.auth.token.email_verified == true`) with free-tier entitlement defaults (`unlockedLandIds == ['number']`, `hasFullQuestPass == false`, `fullQuestExpiresAt == ''`) or by an authorized administrator (`isAdmin()`) with any valid entitlements, and read by either that owner or an authorized administrator. Non-admin owners may update `/users/{userId}` **only** on profile fields (`email`, `displayName`, `photoURL`, `activeChildId`, `updatedAt`) and/or single-device session lock fields (`activeDeviceId`, `activeSessionId`, `activeDeviceLabel`, `updatedAt`); entitlement updates are restricted to `isAdmin()` (or trusted backend Firebase Admin SDK). Non-admin `list` on `/users` is forbidden.
2. Administrators are determined exclusively via verified root admin email (`daverins@gmail.com`) or existence of `/admins/{request.auth.uid}` managed solely by the root admin; client-writable admin flags on `/users/{userId}` are disallowed.
3. Admins may read `/users`, `/users/{userId}/children`, and `/users/{userId}/receipts` for support, may create initial family/child records for newly provisioned accounts, and may update `/users/{userId}` **only** on pass entitlement keys (`unlockedLandIds`, `hasFullQuestPass`, `fullQuestExpiresAt`, `updatedAt`) and/or single-device session lock keys (`activeDeviceId`, `activeSessionId`, `activeDeviceLabel`, `updatedAt`), preserving immutable `uid`, `email`, `displayName`, `photoURL`, `activeChildId`, and `createdAt`.
4. A child profile at `/users/{userId}/children/{childId}` can only exist when parent `/users/{userId}` exists (`exists(...)`), can be created by either the verified owner or an authorized admin, and can only be updated or deleted by the verified parent (`ownerId == userId == request.auth.uid`).
5. Payment receipts at `/users/{userId}/receipts/{receiptId}` can only be created by an authorized administrator (`isAdmin()`) or trusted backend (Firebase Admin SDK) — never directly by non-admin owners — are strictly append-only (`allow update: if false; allow delete: if false;`), require an existing parent `/users/{userId}`, and validate `ownerId == userId`, `currency == 'NGN'`, `mode in ['test', 'live']`, and bounded integer amounts.
6. `createdAt` and ownership fields (`uid`, `ownerId`, `id`, `reference`) are immutable after creation, and `createdAt` / `updatedAt` must equal `request.time`.
7. Single-device session lock fields (`activeDeviceId`, `activeSessionId`, `activeDeviceLabel`) on `/users/{userId}` are strictly bounded (`<= 64` chars), regex-validated for IDs (`^[a-zA-Z0-9_\-]*$`), and can only be written via allowlisted `affectedKeys().hasOnly(...)` action branches.

## 2. Adversarial Payloads ("Dirty Dozen") Tested Against Rules
1. Unauthenticated read of `/users/u1` or `/admins/a1` -> `PERMISSION_DENIED`.
2. Non-admin authenticated user `u2` attempting `get` on `/users/u1` (cross-user PII read) -> `PERMISSION_DENIED`.
3. Non-admin authenticated user `u1` attempting `list` on `/users` or `/admins` -> `PERMISSION_DENIED`.
4. Unverified token (`email_verified: false`) reading as admin or writing to `/users/u1` -> `PERMISSION_DENIED`.
5. Spoofed `uid` inside `/users/u1` (`uid: "u2"`) -> `PERMISSION_DENIED`.
6. Ghost/shadow field (`isAdmin: true` or `role: "admin"`) on `/users/u1` -> `PERMISSION_DENIED`.
7. Admin attempting to mutate `email` or `uid` on `/users/u1` -> `PERMISSION_DENIED`.
8. Non-root user attempting to create/delete `/admins/{adminUid}` -> `PERMISSION_DENIED`.
9. Client-forged `createdAt` or `updatedAt` timestamp not equal to `request.time` -> `PERMISSION_DENIED`.
10. Oversized `displayName` (> 80 chars), invalid `activeDeviceId` characters/size (> 64 chars), or `unlockedLandIds` with invalid land name -> `PERMISSION_DENIED`.
11. Orphaned child creation at `/users/u1/children/c1` when `/users/u1` does not exist -> `PERMISSION_DENIED`.
12. Attempt to update or delete an immutable payment receipt at `/users/u1/receipts/NMQ_12345678` -> `PERMISSION_DENIED`.
13. Non-admin owner attempting to create `/users/u1` with paid entitlements (`hasFullQuestPass: true` or extra `unlockedLandIds`) or update entitlement fields on `/users/u1` -> `PERMISSION_DENIED`.
14. Non-admin owner attempting to forge/create a payment receipt directly at `/users/u1/receipts/NMQ_12345678` -> `PERMISSION_DENIED`.
15. Admin attempting to mutate `activeChildId` on `/users/u1`, or update/delete `/users/u1/children/c1` -> `PERMISSION_DENIED`.
