import React, { useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { useAdvocateProfile } from './hooks/useAdvocateProfile';
import {
  Header,
  Footer,
  HeroSection,
  AboutSection,
  PracticeSection,
  RecordSection,
  CorporateSection,
  ProcessSection,
  ClosingContactSection
} from './components/sections';
import { OwnerAuthModal, OwnerDashboard, AdminTab } from './components/admin';

export function App() {
  const {
    profile,
    inquiries,
    isOwner,
    storageMode,
    ownerEmail,
    toast,
    saveProfile,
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
  } = useAdvocateProfile();

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isStudioOpen, setIsStudioOpen] = useState(false);
  const [studioTab, setStudioTab] = useState<AdminTab>('identity');

  const openOwnerEntry = (targetTab: AdminTab = 'identity') => {
    setStudioTab(targetTab);
    if (isOwner) {
      setIsStudioOpen(true);
    } else {
      setIsAuthOpen(true);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen flex flex-col bg-[#0F1B2D] text-[#1A2332] font-sans">
      {/* Subtle transient confirmation toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-lg bg-[#0F1B2D] text-[#FAF9F6] border border-[#B86A28]/50 shadow-xl text-[13px] flex items-center gap-2.5"
          >
            <CheckCircle2 className="w-4 h-4 text-[#D48A45] shrink-0" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Public Single-Profile Website */}
      <Header
        advocateName={profile.identity.name}
        isOwner={isOwner}
        onOpenOwner={() => openOwnerEntry('identity')}
      />

      <main className="flex-1">
        <HeroSection identity={profile.identity} />

        <AboutSection
          about={profile.about}
          motto={profile.identity.motto}
          experiences={profile.experiences}
          qualifications={profile.qualifications}
          isOwner={isOwner}
          onAddQualification={() => openOwnerEntry('qualifications')}
        />

        <PracticeSection
          corePractices={profile.corePractices}
          detailedVerticals={profile.detailedVerticals}
        />

        <RecordSection
          forums={profile.recordForums}
          pillars={profile.recordPillars}
        />

        <CorporateSection
          clients={profile.corporateClients}
          retainerServices={profile.retainerServices}
          matters={profile.selectedMatters}
        />

        <ProcessSection
          steps={profile.processSteps}
          retainershipSummary={profile.corporateRetainershipSummary}
        />

        <ClosingContactSection
          identity={profile.identity}
          matterOptions={profile.corePractices.map((p) => p.title)}
          onSubmitInquiry={submitInquiry}
        />
      </main>

      <Footer
        identity={profile.identity}
        isOwner={isOwner}
        onOpenOwner={() => openOwnerEntry('identity')}
      />

      {/* Owner-Only Sign-In Modal */}
      <OwnerAuthModal
        isOpen={isAuthOpen}
        ownerEmail={ownerEmail}
        storageMode={storageMode}
        onClose={() => setIsAuthOpen(false)}
        onSignIn={(email, pin) => {
          signInOwner(email, pin);
          setIsStudioOpen(true);
        }}
      />

      {/* Single-Profile Owner CRUD Studio */}
      {isOwner && isStudioOpen && (
        <OwnerDashboard
          profile={profile}
          inquiries={inquiries}
          storageMode={storageMode}
          ownerEmail={ownerEmail}
          initialTab={studioTab}
          onClose={() => setIsStudioOpen(false)}
          onSignOut={() => {
            signOutOwner();
            setIsStudioOpen(false);
          }}
          onSaveProfile={saveProfile}
          onUploadImage={uploadImage}
          onUpdateInquiryStatus={updateInquiryStatus}
          onDeleteInquiry={deleteInquiry}
          onExportJson={exportJson}
          onImportJson={importJson}
          onResetProfile={resetProfile}
          onUpdateOwnerPin={updateOwnerPin}
        />
      )}
    </div>
    </MotionConfig>
  );
}

export default App;
