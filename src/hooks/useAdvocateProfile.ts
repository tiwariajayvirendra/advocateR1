import { useState, useCallback } from 'react';
import {
  AdvocateProfileDocument,
  ClientInquiry,
  OwnerSession
} from '../types/profile';
import { profileRepository, getStorageMode, getOwnerEmail } from '../services/profileRepository';

export function useAdvocateProfile() {
  const [profile, setProfile] = useState<AdvocateProfileDocument>(() =>
    profileRepository.loadProfile()
  );
  const [inquiries, setInquiries] = useState<ClientInquiry[]>(() =>
    profileRepository.loadInquiries()
  );
  const [ownerSession, setOwnerSession] = useState<OwnerSession | null>(() =>
    profileRepository.loadOwnerSession()
  );
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3600);
  }, []);

  const saveProfile = useCallback(
    (next: AdvocateProfileDocument, message = 'Profile updated successfully.') => {
      try {
        const persisted = profileRepository.saveProfile(next);
        setProfile(persisted);
        notify(message);
      } catch (err) {
        console.error('Save profile error:', err);
        notify('Could not save changes — image may exceed browser storage limit.');
      }
    },
    [notify]
  );

  const updateSection = useCallback(
    <K extends keyof AdvocateProfileDocument>(
      key: K,
      value: AdvocateProfileDocument[K],
      message?: string
    ) => {
      setProfile((prev) => {
        const next = { ...prev, [key]: value };
        try {
          const persisted = profileRepository.saveProfile(next);
          if (message) notify(message);
          return persisted;
        } catch {
          notify('Storage limit reached. Try a smaller image or connect Firebase.');
          return prev;
        }
      });
    },
    [notify]
  );

  const resetProfile = useCallback(() => {
    const baseline = profileRepository.resetProfile();
    setProfile(baseline);
    notify('Restored original PDF profile baseline.');
  }, [notify]);

  const uploadImage = useCallback(
    async (file: File, folder: 'portrait' | 'qualifications' | 'matters') => {
      return profileRepository.uploadImage(file, folder);
    },
    []
  );

  const submitInquiry = useCallback(
    (input: Omit<ClientInquiry, 'id' | 'createdAt' | 'status'>) => {
      const created = profileRepository.submitInquiry(input);
      setInquiries((prev) => [created, ...prev]);
      notify('Your inquiry has been submitted. The chambers will respond shortly.');
      return created;
    },
    [notify]
  );

  const updateInquiryStatus = useCallback(
    (id: string, status: ClientInquiry['status']) => {
      const updated = profileRepository.updateInquiryStatus(id, status);
      setInquiries(updated);
      notify(`Inquiry marked as ${status}.`);
    },
    [notify]
  );

  const deleteInquiry = useCallback(
    (id: string) => {
      const updated = profileRepository.deleteInquiry(id);
      setInquiries(updated);
      notify('Inquiry removed.');
    },
    [notify]
  );

  const signInOwner = useCallback(
    (email: string, pin: string) => {
      const session = profileRepository.signInOwner(email, pin);
      setOwnerSession(session);
      notify('Signed in as Profile Owner.');
      return session;
    },
    [notify]
  );

  const signOutOwner = useCallback(() => {
    profileRepository.signOutOwner();
    setOwnerSession(null);
    notify('Signed out of Owner Studio.');
  }, [notify]);

  const exportJson = useCallback(() => {
    const blob = new Blob([profileRepository.exportProfileJson(profile)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `utkarsh-pandey-profile-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Profile backup exported as JSON.');
  }, [profile, notify]);

  const importJson = useCallback(
    (rawJson: string) => {
      const imported = profileRepository.importProfileJson(rawJson);
      setProfile(imported);
      notify('Profile imported successfully.');
    },
    [notify]
  );

  const updateOwnerPin = useCallback(
    (newPin: string) => {
      if (newPin.trim().length < 4) {
        throw new Error('Passcode must be at least 4 characters.');
      }
      profileRepository.updateLocalPin(newPin);
      notify('Owner passcode updated.');
    },
    [notify]
  );

  return {
    profile,
    inquiries,
    ownerSession,
    isOwner: Boolean(ownerSession),
    storageMode: getStorageMode(),
    ownerEmail: getOwnerEmail(),
    toast,
    notify,
    saveProfile,
    updateSection,
    resetProfile,
    uploadImage,
    submitInquiry,
    updateInquiryStatus,
    deleteInquiry,
    signInOwner,
    signOutOwner,
    exportJson,
    importJson,
    updateOwnerPin
  };
}
