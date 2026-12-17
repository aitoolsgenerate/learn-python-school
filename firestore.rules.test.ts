// Security rule verification specification (Dirty Dozen adversarial checks)
// Covers users/{userId}, users/{userId}/lessonProgress/{lessonSlug}, and users/{userId}/certificates/{certId}.

export const dirtyDozenCases = [
  { name: '1. Unauthenticated read of user profile', path: 'users/userA', op: 'get', auth: null },
  { name: '2. Cross-user read of user profile', path: 'users/userA', op: 'get', auth: { uid: 'userB', email_verified: true } },
  { name: '3. Collection list on users', path: 'users', op: 'list', auth: { uid: 'userB', email_verified: true } },
  { name: '4. Shadow field injection on profile create', path: 'users/userA', op: 'create', payload: { isAdmin: true } },
  { name: '5. Identity spoofing on profile create', path: 'users/userA', op: 'create', payload: { uid: 'userB' } },
  { name: '6. Oversized displayName (>100 chars)', path: 'users/userA', op: 'create', payload: { displayName: 'x'.repeat(200) } },
  { name: '7. Client-forged createdAt timestamp', path: 'users/userA', op: 'create', payload: { createdAt: '2025-01-01T00:00:00Z' } },
  { name: '8. Unverified email write blocked', path: 'users/userA', op: 'create', auth: { uid: 'userA', email_verified: false } },
  { name: '9. Immutable uid modification on update', path: 'users/userA', op: 'update', payload: { uid: 'userB' } },
  { name: '10. Unbounded array attack (>35 items)', path: 'users/userA', op: 'update', payload: { completedLessons: Array.from({ length: 40 }, (_, i) => `l${i}`) } },
  { name: '11. Invalid lessonSlug path poisoning', path: 'users/userA/lessonProgress/Bad_Slug!', op: 'create' },
  { name: '12. Immutable certificate mutation blocked', path: 'users/userA/certificates/LPS-1001', op: 'update' },
];
