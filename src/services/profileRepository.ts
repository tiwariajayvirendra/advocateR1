import {
  AdvocateProfileDocument,
  ClientInquiry,
  OwnerSession
} from '../types/profile';
import {
  DEFAULT_LOCAL_OWNER_PIN,
  DEFAULT_OWNER_EMAIL,
  INITIAL_UTKARSH_PROFILE
} from '../data/utkarshProfile';
import { firebaseEnvConfig, isFirebaseConfigured } from '../config/firebase';

const STORAGE_KEYS = {
  profile: 'adv_utkarsh_profile_v1',
  inquiries: 'adv_utkarsh_inquiries_v1',
  ownerPin: 'adv_utkarsh_owner_pin_v1',
  session: 'adv_utkarsh_owner_session_v1'
} as const;

export const getStorageMode = (): 'local' | 'firebase' =>
  isFirebaseConfigured() ? 'firebase' : 'local';

export const getOwnerEmail = (): string =>
  firebaseEnvConfig.ownerEmail || DEFAULT_OWNER_EMAIL;

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export const profileRepository = {
  /** Load single advocate profile document */
  loadProfile(): AdvocateProfileDocument {
    // Firebase drop-in:
    //   const snap = await getDoc(doc(db, FIRESTORE_COLLECTIONS.profiles, 'utkarsh-pandey'));
    //   return snap.exists() ? (snap.data() as AdvocateProfileDocument) : INITIAL_UTKARSH_PROFILE;
    return safeRead<AdvocateProfileDocument>(STORAGE_KEYS.profile, INITIAL_UTKARSH_PROFILE);
  },

  /** Persist updated advocate profile document */
  saveProfile(profile: AdvocateProfileDocument): AdvocateProfileDocument {
    const stamped: AdvocateProfileDocument = {
      ...profile,
      updatedAt: new Date().toISOString()
    };
    // Firebase drop-in:
    //   await setDoc(doc(db, FIRESTORE_COLLECTIONS.profiles, 'utkarsh-pandey'), stamped, { merge: true });
    safeWrite(STORAGE_KEYS.profile, stamped);
    return stamped;
  },

  /** Reset profile back to original PDF baseline */
  resetProfile(): AdvocateProfileDocument {
    localStorage.removeItem(STORAGE_KEYS.profile);
    return INITIAL_UTKARSH_PROFILE;
  },

  /** Upload portrait / certificate / exhibit image */
  async uploadImage(file: File, folder: 'portrait' | 'qualifications' | 'matters'): Promise<string> {
    if (!file.type.startsWith('image/')) {
      throw new Error('Please select a valid image file (JPG, PNG, or WebP).');
    }
    if (file.size > 3 * 1024 * 1024) {
      throw new Error('Please choose an image smaller than 3 MB for fast loading.');
    }

    // Firebase Storage drop-in:
    //   const storageRef = ref(storage, `profiles/utkarsh-pandey/${folder}/${Date.now()}-${file.name}`);
    //   await uploadBytes(storageRef, file);
    //   return await getDownloadURL(storageRef);

    // Local preview fallback: resize-safe Data URL stored directly in browser state/localStorage
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result);
        } else {
          reject(new Error('Could not read the selected image.'));
        }
      };
      reader.onerror = () => reject(new Error('Failed to read image file.'));
      reader.readAsDataURL(file);
    });
  },

  /** Inquiries CRUD */
  loadInquiries(): ClientInquiry[] {
    return safeRead<ClientInquiry[]>(STORAGE_KEYS.inquiries, []);
  },

  submitInquiry(input: Omit<ClientInquiry, 'id' | 'createdAt' | 'status'>): ClientInquiry {
    const newInquiry: ClientInquiry = {
      ...input,
      id: `inq-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'New'
    };
    const existing = safeRead<ClientInquiry[]>(STORAGE_KEYS.inquiries, []);
    // Firebase drop-in:
    //   await addDoc(collection(db, FIRESTORE_COLLECTIONS.inquiries), newInquiry);
    safeWrite(STORAGE_KEYS.inquiries, [newInquiry, ...existing]);
    return newInquiry;
  },

  updateInquiryStatus(id: string, status: ClientInquiry['status']): ClientInquiry[] {
    const updated = safeRead<ClientInquiry[]>(STORAGE_KEYS.inquiries, []).map((inq) =>
      inq.id === id ? { ...inq, status } : inq
    );
    safeWrite(STORAGE_KEYS.inquiries, updated);
    return updated;
  },

  deleteInquiry(id: string): ClientInquiry[] {
    const updated = safeRead<ClientInquiry[]>(STORAGE_KEYS.inquiries, []).filter(
      (inq) => inq.id !== id
    );
    safeWrite(STORAGE_KEYS.inquiries, updated);
    return updated;
  },

  /** Single-Profile Owner Auth (local preview gate; swaps cleanly to Firebase Auth) */
  loadOwnerSession(): OwnerSession | null {
    return safeRead<OwnerSession | null>(STORAGE_KEYS.session, null);
  },

  getLocalPin(): string {
    return safeRead<string>(STORAGE_KEYS.ownerPin, DEFAULT_LOCAL_OWNER_PIN);
  },

  updateLocalPin(newPin: string): void {
    safeWrite(STORAGE_KEYS.ownerPin, newPin.trim());
  },

  signInOwner(email: string, pinOrPassword: string): OwnerSession {
    const expectedEmail = getOwnerEmail().toLowerCase().trim();
    if (email.toLowerCase().trim() !== expectedEmail) {
      throw new Error(`Only the registered profile holder (${expectedEmail}) can sign in.`);
    }

    // Firebase Auth drop-in:
    //   const cred = await signInWithEmailAndPassword(auth, email, pinOrPassword);
    //   Verify cred.user.uid === firebaseEnvConfig.ownerUid

    const expectedPin = this.getLocalPin();
    if (pinOrPassword.trim() !== expectedPin) {
      throw new Error('Incorrect owner passcode. Please try again.');
    }

    const session: OwnerSession = {
      email: expectedEmail,
      mode: getStorageMode(),
      authenticatedAt: new Date().toISOString()
    };
    safeWrite(STORAGE_KEYS.session, session);
    return session;
  },

  signOutOwner(): void {
    // Firebase Auth drop-in: await signOut(auth);
    localStorage.removeItem(STORAGE_KEYS.session);
  },

  /** Export / Import JSON backup for painless migration to Firestore */
  exportProfileJson(profile: AdvocateProfileDocument): string {
    return JSON.stringify(profile, null, 2);
  },

  importProfileJson(rawJson: string): AdvocateProfileDocument {
    const parsed = JSON.parse(rawJson) as AdvocateProfileDocument;
    if (!parsed?.identity?.name || !parsed?.about || !Array.isArray(parsed.corePractices)) {
      throw new Error('Invalid profile JSON format. Missing required advocate sections.');
    }
    return this.saveProfile(parsed);
  }
};
