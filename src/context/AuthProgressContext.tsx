import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  isFirebaseConfigured,
  OperationType,
} from '../lib/firebase';
import type {
  CertificateRecord,
  LessonProgressRecord,
  StudentProgressState,
} from '../types/curriculum';

const LOCAL_PROGRESS_KEY = 'lps_student_progress_v1';
const LOCAL_CERTS_KEY = 'lps_student_certificates_v1';

const DEFAULT_PROGRESS: StudentProgressState = {
  completedLessons: [],
  recentLessons: [],
  lessonProgress: {},
};

function loadLocalProgress(): StudentProgressState {
  try {
    const raw = localStorage.getItem(LOCAL_PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      recentLessons: Array.isArray(parsed.recentLessons) ? parsed.recentLessons : [],
      lessonProgress:
        parsed.lessonProgress && typeof parsed.lessonProgress === 'object'
          ? parsed.lessonProgress
          : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function saveLocalProgress(state: StudentProgressState) {
  try {
    localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota failures
  }
}

function loadLocalCertificates(): CertificateRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_CERTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CertificateRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalCertificates(certs: CertificateRecord[]) {
  try {
    localStorage.setItem(LOCAL_CERTS_KEY, JSON.stringify(certs));
  } catch {
    // ignore storage quota failures
  }
}

interface AuthProgressContextValue {
  authReady: boolean;
  user: User | null;
  firebaseEnabled: boolean;
  progress: StudentProgressState;
  certificates: CertificateRecord[];
  syncNotice: string | null;
  signInWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  resendVerificationEmail: () => Promise<void>;
  updateStudentDisplayName: (name: string) => Promise<void>;
  markLessonVisited: (slug: string) => Promise<void>;
  toggleLessonComplete: (slug: string, completed?: boolean) => Promise<void>;
  recordExerciseSolved: (slug: string, exerciseId: string) => Promise<void>;
  recordQuizScore: (slug: string, score: number, total: number) => Promise<void>;
  issueCertificate: (studentName: string, totalLessonsCount: number) => Promise<CertificateRecord>;
}

const AuthProgressContext = createContext<AuthProgressContextValue | undefined>(undefined);

export function AuthProgressProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(!isFirebaseConfigured);
  const [user, setUser] = useState<User | null>(null);
  const [progress, setProgress] = useState<StudentProgressState>(() => loadLocalProgress());
  const [certificates, setCertificates] = useState<CertificateRecord[]>(() =>
    loadLocalCertificates()
  );
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  const ensureCloudProfile = useCallback(async (firebaseUser: User, localState: StudentProgressState) => {
    if (!db || !firebaseUser.emailVerified) {
      if (firebaseUser && !firebaseUser.emailVerified) {
        setSyncNotice(
          'Verify your email address to sync progress to your cloud student account. Progress is saved locally in the meantime.'
        );
      }
      return;
    }

    setSyncNotice(null);
    const userPath = `users/${firebaseUser.uid}`;
    const userRef = doc(db, 'users', firebaseUser.uid);

    let cloudCompleted = localState.completedLessons.slice(0, 35);
    let cloudRecent = localState.recentLessons.slice(0, 15);
    const mergedLessonProgress: Record<string, LessonProgressRecord> = {
      ...localState.lessonProgress,
    };

    try {
      const snap = await getDoc(userRef);
      if (!snap.exists()) {
        await setDoc(userRef, {
          uid: firebaseUser.uid,
          displayName: (firebaseUser.displayName || 'Python Student').slice(0, 100),
          email: (firebaseUser.email || 'student@learnpythonschool.org').slice(0, 254),
          completedLessons: cloudCompleted,
          recentLessons: cloudRecent,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        const data = snap.data() as {
          completedLessons?: string[];
          recentLessons?: string[];
        };
        const existingCompleted = Array.isArray(data.completedLessons)
          ? data.completedLessons
          : [];
        const existingRecent = Array.isArray(data.recentLessons) ? data.recentLessons : [];
        cloudCompleted = Array.from(new Set([...existingCompleted, ...cloudCompleted])).slice(0, 35);
        cloudRecent = Array.from(new Set([...cloudRecent, ...existingRecent])).slice(0, 15);

        if (
          cloudCompleted.length !== existingCompleted.length ||
          cloudRecent.length !== existingRecent.length
        ) {
          await updateDoc(userRef, {
            completedLessons: cloudCompleted,
            recentLessons: cloudRecent,
            updatedAt: serverTimestamp(),
          });
        }
      }

      const lpSnapshot = await getDocs(
        collection(db, 'users', firebaseUser.uid, 'lessonProgress')
      );
      lpSnapshot.forEach((docSnap) => {
        const item = docSnap.data() as LessonProgressRecord;
        const localItem = mergedLessonProgress[item.lessonSlug];
        mergedLessonProgress[item.lessonSlug] = {
          lessonSlug: item.lessonSlug,
          completed: Boolean(item.completed || localItem?.completed),
          solvedExercises: Array.from(
            new Set([...(item.solvedExercises || []), ...(localItem?.solvedExercises || [])])
          ).slice(0, 10),
          quizScore: Math.max(item.quizScore || 0, localItem?.quizScore || 0),
          quizTotal: Math.max(item.quizTotal || 0, localItem?.quizTotal || 0),
        };
      });

      const certSnapshot = await getDocs(
        collection(db, 'users', firebaseUser.uid, 'certificates')
      );
      const cloudCerts: CertificateRecord[] = [];
      certSnapshot.forEach((docSnap) => {
        const c = docSnap.data() as CertificateRecord;
        cloudCerts.push({
          certificateId: c.certificateId,
          studentName: c.studentName,
          courseName: c.courseName,
          completionDate: c.completionDate,
          lessonsCompleted: c.lessonsCompleted,
        });
      });

      const nextState: StudentProgressState = {
        completedLessons: cloudCompleted,
        recentLessons: cloudRecent,
        lessonProgress: mergedLessonProgress,
      };
      setProgress(nextState);
      saveLocalProgress(nextState);

      if (cloudCerts.length > 0) {
        setCertificates(cloudCerts);
        saveLocalCertificates(cloudCerts);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, userPath);
    }
  }, []);

  useEffect(() => {
    if (!auth) {
      setAuthReady(true);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        void ensureCloudProfile(nextUser, loadLocalProgress()).catch((err) => {
          console.error('Cloud profile sync warning:', err);
        });
      } else {
        setSyncNotice(null);
      }
    });

    return unsubscribe;
  }, [ensureCloudProfile]);

  const signInWithGoogle = useCallback(async () => {
    if (!auth) {
      throw new Error('Firebase authentication is not configured in this environment.');
    }
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  }, []);

  const loginWithEmail = useCallback(async (email: string, password: string) => {
    if (!auth) {
      throw new Error('Firebase authentication is not configured in this environment.');
    }
    await signInWithEmailAndPassword(auth, email.trim(), password);
  }, []);

  const registerWithEmail = useCallback(async (name: string, email: string, password: string) => {
    if (!auth) {
      throw new Error('Firebase authentication is not configured in this environment.');
    }
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    if (name.trim()) {
      await updateProfile(cred.user, { displayName: name.trim().slice(0, 100) });
    }
    try {
      await sendEmailVerification(cred.user);
    } catch {
      // Verification email dispatch is best-effort
    }
  }, []);

  const logout = useCallback(async () => {
    if (!auth) return;
    await signOut(auth);
  }, []);

  const resendVerificationEmail = useCallback(async () => {
    if (!auth?.currentUser) return;
    await sendEmailVerification(auth.currentUser);
  }, []);

  const updateStudentDisplayName = useCallback(
    async (name: string) => {
      const trimmed = name.trim().slice(0, 100);
      if (!trimmed) return;
      if (auth?.currentUser) {
        await updateProfile(auth.currentUser, { displayName: trimmed });
        if (db && auth.currentUser.emailVerified) {
          const userPath = `users/${auth.currentUser.uid}`;
          try {
            await updateDoc(doc(db, 'users', auth.currentUser.uid), {
              displayName: trimmed,
              updatedAt: serverTimestamp(),
            });
          } catch (error) {
            handleFirestoreError(error, OperationType.UPDATE, userPath);
          }
        }
      }
    },
    []
  );

  const syncUserSummary = useCallback(
    async (next: StudentProgressState) => {
      if (!db || !user || !user.emailVerified) return;
      const path = `users/${user.uid}`;
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          completedLessons: next.completedLessons.slice(0, 35),
          recentLessons: next.recentLessons.slice(0, 15),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [user]
  );

  const syncLessonDoc = useCallback(
    async (slug: string, record: LessonProgressRecord) => {
      if (!db || !user || !user.emailVerified) return;
      const path = `users/${user.uid}/lessonProgress/${slug}`;
      const ref = doc(db, 'users', user.uid, 'lessonProgress', slug);
      try {
        const existingSnap = await getDoc(ref);
        if (!existingSnap.exists()) {
          await setDoc(ref, {
            uid: user.uid,
            lessonSlug: slug,
            completed: record.completed,
            solvedExercises: record.solvedExercises.slice(0, 10),
            quizScore: Math.min(10, Math.max(0, record.quizScore)),
            quizTotal: Math.min(10, Math.max(0, record.quizTotal)),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          await updateDoc(ref, {
            completed: record.completed,
            solvedExercises: record.solvedExercises.slice(0, 10),
            quizScore: Math.min(10, Math.max(0, record.quizScore)),
            quizTotal: Math.min(10, Math.max(0, record.quizTotal)),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [user]
  );

  const markLessonVisited = useCallback(
    async (slug: string) => {
      setProgress((prev) => {
        if (prev.recentLessons[0] === slug) return prev;
        const recent = [slug, ...prev.recentLessons.filter((s) => s !== slug)].slice(0, 10);
        const next: StudentProgressState = { ...prev, recentLessons: recent };
        saveLocalProgress(next);
        void syncUserSummary(next).catch((err) => console.error(err));
        return next;
      });
    },
    [syncUserSummary]
  );

  const toggleLessonComplete = useCallback(
    async (slug: string, forcedState?: boolean) => {
      let updatedRecord: LessonProgressRecord | null = null;
      let nextStateSnapshot: StudentProgressState | null = null;

      setProgress((prev) => {
        const currentlyDone = prev.completedLessons.includes(slug);
        const nextDone = forcedState !== undefined ? forcedState : !currentlyDone;
        const completedLessons = nextDone
          ? Array.from(new Set([...prev.completedLessons, slug])).slice(0, 35)
          : prev.completedLessons.filter((s) => s !== slug);

        const existingRecord = prev.lessonProgress[slug] || {
          lessonSlug: slug,
          completed: false,
          solvedExercises: [],
          quizScore: 0,
          quizTotal: 0,
        };

        updatedRecord = { ...existingRecord, completed: nextDone };
        const next: StudentProgressState = {
          ...prev,
          completedLessons,
          lessonProgress: {
            ...prev.lessonProgress,
            [slug]: updatedRecord,
          },
        };
        nextStateSnapshot = next;
        saveLocalProgress(next);
        return next;
      });

      if (nextStateSnapshot) {
        void syncUserSummary(nextStateSnapshot).catch((err) => console.error(err));
      }
      if (updatedRecord) {
        void syncLessonDoc(slug, updatedRecord).catch((err) => console.error(err));
      }
    },
    [syncLessonDoc, syncUserSummary]
  );

  const recordExerciseSolved = useCallback(
    async (slug: string, exerciseId: string) => {
      let updatedRecord: LessonProgressRecord | null = null;
      setProgress((prev) => {
        const existingRecord = prev.lessonProgress[slug] || {
          lessonSlug: slug,
          completed: prev.completedLessons.includes(slug),
          solvedExercises: [],
          quizScore: 0,
          quizTotal: 0,
        };
        const solvedExercises = Array.from(
          new Set([...existingRecord.solvedExercises, exerciseId])
        ).slice(0, 10);
        updatedRecord = { ...existingRecord, solvedExercises };
        const next: StudentProgressState = {
          ...prev,
          lessonProgress: {
            ...prev.lessonProgress,
            [slug]: updatedRecord,
          },
        };
        saveLocalProgress(next);
        return next;
      });

      if (updatedRecord) {
        void syncLessonDoc(slug, updatedRecord).catch((err) => console.error(err));
      }
    },
    [syncLessonDoc]
  );

  const recordQuizScore = useCallback(
    async (slug: string, score: number, total: number) => {
      let updatedRecord: LessonProgressRecord | null = null;
      setProgress((prev) => {
        const existingRecord = prev.lessonProgress[slug] || {
          lessonSlug: slug,
          completed: prev.completedLessons.includes(slug),
          solvedExercises: [],
          quizScore: 0,
          quizTotal: 0,
        };
        updatedRecord = {
          ...existingRecord,
          quizScore: Math.max(existingRecord.quizScore, score),
          quizTotal: Math.max(existingRecord.quizTotal, total),
        };
        const next: StudentProgressState = {
          ...prev,
          lessonProgress: {
            ...prev.lessonProgress,
            [slug]: updatedRecord,
          },
        };
        saveLocalProgress(next);
        return next;
      });

      if (updatedRecord) {
        void syncLessonDoc(slug, updatedRecord).catch((err) => console.error(err));
      }
    },
    [syncLessonDoc]
  );

  const issueCertificate = useCallback(
    async (studentName: string, totalLessonsCount: number): Promise<CertificateRecord> => {
      const cleanName = studentName.trim().slice(0, 100) || 'Python Learner';
      const certId = `LPS-${Date.now().toString(36).toUpperCase()}-${Math.random()
        .toString(36)
        .slice(2, 6)
        .toUpperCase()}`;
      const record: CertificateRecord = {
        certificateId: certId,
        studentName: cleanName,
        courseName: 'Complete Python Programming Curriculum (27 Chapters)',
        completionDate: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
        lessonsCompleted: totalLessonsCount,
      };

      setCertificates((prev) => {
        const next = [record, ...prev].slice(0, 10);
        saveLocalCertificates(next);
        return next;
      });

      if (db && user && user.emailVerified) {
        const path = `users/${user.uid}/certificates/${certId}`;
        try {
          await setDoc(doc(db, 'users', user.uid, 'certificates', certId), {
            uid: user.uid,
            ...record,
            createdAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, path);
        }
      }

      return record;
    },
    [user]
  );

  // Keep limit imported for future bounded queries if needed
  void limit;

  return (
    <AuthProgressContext.Provider
      value={{
        authReady,
        user,
        firebaseEnabled: isFirebaseConfigured,
        progress,
        certificates,
        syncNotice,
        signInWithGoogle,
        loginWithEmail,
        registerWithEmail,
        logout,
        resendVerificationEmail,
        updateStudentDisplayName,
        markLessonVisited,
        toggleLessonComplete,
        recordExerciseSolved,
        recordQuizScore,
        issueCertificate,
      }}
    >
      {children}
    </AuthProgressContext.Provider>
  );
}

export function useAuthProgress() {
  const ctx = useContext(AuthProgressContext);
  if (!ctx) {
    throw new Error('useAuthProgress must be used within AuthProgressProvider');
  }
  return ctx;
}
