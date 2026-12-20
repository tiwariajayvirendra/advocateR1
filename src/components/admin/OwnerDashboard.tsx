import React, { useState, useRef } from 'react';
import {
  User,
  Briefcase,
  Award,
  Scale,
  Building2,
  ListChecks,
  Mail,
  Database,
  Plus,
  Trash2,
  LogOut,
  X,
  Save,
  Download,
  Upload,
  RotateCcw
} from 'lucide-react';
import {
  AdvocateProfileDocument,
  ClientInquiry,
  QualificationItem,
  SelectedMatter,
  ExperienceItem,
  CorePracticeArea,
  RecordForumItem,
  RecordPillarItem,
  ProcessStep
} from '../../types/profile';
import { ImageUploadField } from './ImageUploadField';

export type AdminTab =
  | 'identity'
  | 'about'
  | 'qualifications'
  | 'practices'
  | 'matters'
  | 'record'
  | 'inquiries'
  | 'settings';

interface OwnerDashboardProps {
  profile: AdvocateProfileDocument;
  inquiries: ClientInquiry[];
  storageMode: 'local' | 'firebase';
  ownerEmail: string;
  initialTab?: AdminTab;
  onClose: () => void;
  onSignOut: () => void;
  onSaveProfile: (next: AdvocateProfileDocument, message?: string) => void;
  onUploadImage: (file: File, folder: 'portrait' | 'qualifications' | 'matters') => Promise<string>;
  onUpdateInquiryStatus: (id: string, status: ClientInquiry['status']) => void;
  onDeleteInquiry: (id: string) => void;
  onExportJson: () => void;
  onImportJson: (raw: string) => void;
  onResetProfile: () => void;
  onUpdateOwnerPin: (newPin: string) => void;
}

const TABS: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'identity', label: 'Identity & Photo', icon: User },
  { id: 'about', label: 'About & Experience', icon: Briefcase },
  { id: 'qualifications', label: 'Qualifications', icon: Award },
  { id: 'practices', label: 'Practice Areas', icon: Scale },
  { id: 'matters', label: 'Matters & Clients', icon: Building2 },
  { id: 'record', label: 'Record & Process', icon: ListChecks },
  { id: 'inquiries', label: 'Inquiries', icon: Mail },
  { id: 'settings', label: 'Backup & Firebase', icon: Database }
];

const inputClass =
  'w-full px-3 py-2 rounded-md border border-[#D8D2C7] bg-white text-[13px] text-[#0F1B2D] focus:outline-none focus:border-[#B86A28]';
const labelClass = 'block text-[12px] font-medium text-[#334155] mb-1';

export const OwnerDashboard: React.FC<OwnerDashboardProps> = ({
  profile,
  inquiries,
  storageMode,
  ownerEmail,
  initialTab = 'identity',
  onClose,
  onSignOut,
  onSaveProfile,
  onUploadImage,
  onUpdateInquiryStatus,
  onDeleteInquiry,
  onExportJson,
  onImportJson,
  onResetProfile,
  onUpdateOwnerPin
}) => {
  const [tab, setTab] = useState<AdminTab>(initialTab);
  const [draft, setDraft] = useState<AdvocateProfileDocument>(profile);
  const [newPin, setNewPin] = useState('');
  const [pinMsg, setPinMsg] = useState('');
  const [importError, setImportError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const fileImportRef = useRef<HTMLInputElement | null>(null);

  const commit = (next: AdvocateProfileDocument, msg = 'Changes saved.') => {
    setDraft(next);
    onSaveProfile(next, msg);
  };

  // --- Helper CRUD mutations ---
  const addExperience = () => {
    const item: ExperienceItem = {
      id: `exp-${Date.now()}`,
      role: 'New Role',
      organization: 'Chambers / Court / Forum',
      detail: ''
    };
    setDraft((prev) => ({ ...prev, experiences: [...prev.experiences, item] }));
  };

  const addQualification = () => {
    const item: QualificationItem = {
      id: `qual-${Date.now()}`,
      degree: '',
      institution: '',
      year: '',
      note: '',
      certificateUrl: ''
    };
    setDraft((prev) => ({ ...prev, qualifications: [...prev.qualifications, item] }));
  };

  const addCorePractice = () => {
    const nextIdx = String(draft.corePractices.length + 1).padStart(2, '0');
    const item: CorePracticeArea = {
      id: `cp-${Date.now()}`,
      index: nextIdx,
      title: 'New Practice Area',
      summary: ''
    };
    setDraft((prev) => ({ ...prev, corePractices: [...prev.corePractices, item] }));
  };

  const addMatter = () => {
    const item: SelectedMatter = {
      id: `sm-${Date.now()}`,
      title: '',
      description: '',
      category: '',
      year: '',
      imageUrl: ''
    };
    setDraft((prev) => ({ ...prev, selectedMatters: [item, ...prev.selectedMatters] }));
  };

  const addClient = () => {
    setDraft((prev) => ({
      ...prev,
      corporateClients: [...prev.corporateClients, { id: `cc-${Date.now()}`, name: '' }]
    }));
  };

  const addForum = () => {
    const item: RecordForumItem = {
      id: `rf-${Date.now()}`,
      title: '',
      description: ''
    };
    setDraft((prev) => ({ ...prev, recordForums: [...prev.recordForums, item] }));
  };

  const addPillar = () => {
    const item: RecordPillarItem = {
      id: `rp-${Date.now()}`,
      title: '',
      description: ''
    };
    setDraft((prev) => ({ ...prev, recordPillars: [...prev.recordPillars, item] }));
  };

  const addStep = () => {
    const nextIdx = String(draft.processSteps.length + 1).padStart(2, '0');
    const item: ProcessStep = {
      id: `ps-${Date.now()}`,
      stepNumber: nextIdx,
      title: '',
      description: ''
    };
    setDraft((prev) => ({ ...prev, processSteps: [...prev.processSteps, item] }));
  };

  const handleImportFile = (file?: File | null) => {
    if (!file) return;
    setImportError('');
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const raw = String(reader.result || '');
        onImportJson(raw);
        setDraft(JSON.parse(raw) as AdvocateProfileDocument);
      } catch (err: any) {
        setImportError(err?.message || 'Invalid JSON file.');
      }
    };
    reader.readAsText(file);
  };

  const newInquiriesCount = inquiries.filter((i) => i.status === 'New').length;

  return (
    <div className="fixed inset-0 z-50 bg-[#F4F2ED] flex flex-col">
      {/* Studio Top Bar */}
      <header className="h-16 bg-[#0F1B2D] text-[#FAF9F6] px-5 sm:px-8 flex items-center justify-between gap-4 border-b border-white/10 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-serif text-lg font-semibold truncate">
            Owner Studio
          </span>
          <span className="hidden sm:inline text-slate-500">·</span>
          <span className="hidden sm:inline text-[12px] text-slate-300 truncate">
            {ownerEmail}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => commit(draft, 'All profile changes saved.')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#B86A28] hover:bg-[#a65e21] text-white text-[13px] font-medium cursor-pointer whitespace-nowrap"
          >
            <Save className="w-4 h-4" />
            <span>Save Changes</span>
          </button>

          <button
            onClick={onSignOut}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-white/15 text-[12px] text-slate-200 hover:bg-white/10 cursor-pointer whitespace-nowrap"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>

          <button
            onClick={onClose}
            className="p-2 rounded-md text-slate-300 hover:bg-white/10 cursor-pointer"
            aria-label="Return to public profile"
            title="Return to public profile"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row min-h-0">
        {/* Sidebar Navigation */}
        <aside className="md:w-60 bg-white border-b md:border-b-0 md:border-r border-[#E5E0D8] p-3 flex md:flex-col gap-1 overflow-x-auto no-scrollbar shrink-0">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-md text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0F1B2D] text-white'
                    : 'text-[#475569] hover:bg-[#F4F2ED] hover:text-[#0F1B2D]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{t.label}</span>
                </span>
                {t.id === 'inquiries' && newInquiriesCount > 0 && (
                  <span className="font-mono text-[11px] text-[#E09F63] tabular-nums">
                    {newInquiriesCount}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* Main Editor Area */}
        <main className="flex-1 overflow-y-auto p-5 sm:p-8 lg:p-10">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* TAB: Identity & Portrait */}
            {tab === 'identity' && (
              <div className="bg-white rounded-xl border border-[#E5E0D8] p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#0F1B2D]">
                    Identity, Contact & Portrait
                  </h2>
                  <p className="text-[13px] text-[#64748B] mt-1">
                    Update your hero details, portrait photo, chamber address, and contact info.
                  </p>
                </div>

                <ImageUploadField
                  label="Advocate Portrait Photo"
                  value={draft.identity.portraitUrl}
                  folder="portrait"
                  aspectClass="w-32 h-32 rounded-full"
                  onUpload={onUploadImage}
                  onChange={(url) =>
                    setDraft((prev) => ({
                      ...prev,
                      identity: { ...prev.identity, portraitUrl: url }
                    }))
                  }
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Full Name</label>
                    <input
                      className={inputClass}
                      value={draft.identity.name}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          identity: { ...prev.identity, name: e.target.value }
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Designation</label>
                    <input
                      className={inputClass}
                      value={draft.identity.designation}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          identity: { ...prev.identity, designation: e.target.value }
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Primary Court</label>
                    <input
                      className={inputClass}
                      value={draft.identity.court}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          identity: { ...prev.identity, court: e.target.value }
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Benches</label>
                    <input
                      className={inputClass}
                      value={draft.identity.benches}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          identity: { ...prev.identity, benches: e.target.value }
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Phone Number</label>
                    <input
                      className={inputClass}
                      value={draft.identity.phone}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          identity: { ...prev.identity, phone: e.target.value }
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Email Address</label>
                    <input
                      className={inputClass}
                      value={draft.identity.email}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          identity: { ...prev.identity, email: e.target.value }
                        }))
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Chamber Address</label>
                    <input
                      className={inputClass}
                      value={draft.identity.chamberAddress}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          identity: { ...prev.identity, chamberAddress: e.target.value }
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Bar Council Enrolment No. (optional)</label>
                    <input
                      className={inputClass}
                      placeholder="e.g. UP/1234/2018"
                      value={draft.identity.barEnrollmentNo}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          identity: { ...prev.identity, barEnrollmentNo: e.target.value }
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Motto (comma-separated)</label>
                    <input
                      className={inputClass}
                      value={draft.identity.motto.join(', ')}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          identity: {
                            ...prev.identity,
                            motto: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                          }
                        }))
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Hero Highlights (one per line)</label>
                    <textarea
                      rows={3}
                      className={inputClass}
                      value={draft.identity.heroHighlights.join('\n')}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          identity: {
                            ...prev.identity,
                            heroHighlights: e.target.value.split('\n').filter((s) => s.trim())
                          }
                        }))
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Tagline</label>
                    <input
                      className={inputClass}
                      value={draft.identity.tagline}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          identity: { ...prev.identity, tagline: e.target.value }
                        }))
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Closing Quote</label>
                    <textarea
                      rows={3}
                      className={inputClass}
                      value={draft.identity.closingQuote}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          identity: { ...prev.identity, closingQuote: e.target.value }
                        }))
                      }
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB: About & Experience */}
            {tab === 'about' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl border border-[#E5E0D8] p-6 sm:p-8 space-y-4">
                  <h2 className="font-serif text-2xl font-semibold text-[#0F1B2D]">
                    About Narrative
                  </h2>
                  <div>
                    <label className={labelClass}>Headline</label>
                    <input
                      className={inputClass}
                      value={draft.about.headline}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          about: { ...prev.about, headline: e.target.value }
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Paragraphs (separate with a blank line)</label>
                    <textarea
                      rows={6}
                      className={inputClass}
                      value={draft.about.paragraphs.join('\n\n')}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          about: {
                            ...prev.about,
                            paragraphs: e.target.value.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
                          }
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-[#E5E0D8] p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-serif text-xl font-semibold text-[#0F1B2D]">
                      Professional Experience ({draft.experiences.length})
                    </h3>
                    <button
                      onClick={addExperience}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#0F1B2D] text-white text-[12px] font-medium cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Experience</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {draft.experiences.map((exp, idx) => (
                      <div
                        key={exp.id}
                        className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E0D8] space-y-3"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className={labelClass}>Role</label>
                            <input
                              className={inputClass}
                              value={exp.role}
                              onChange={(e) => {
                                const updated = [...draft.experiences];
                                updated[idx] = { ...exp, role: e.target.value };
                                setDraft((prev) => ({ ...prev, experiences: updated }));
                              }}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Chambers / Organization</label>
                            <input
                              className={inputClass}
                              value={exp.organization}
                              onChange={(e) => {
                                const updated = [...draft.experiences];
                                updated[idx] = { ...exp, organization: e.target.value };
                                setDraft((prev) => ({ ...prev, experiences: updated }));
                              }}
                            />
                          </div>
                        </div>
                        <div className="flex items-end gap-3">
                          <div className="flex-1">
                            <label className={labelClass}>Detail</label>
                            <input
                              className={inputClass}
                              value={exp.detail}
                              onChange={(e) => {
                                const updated = [...draft.experiences];
                                updated[idx] = { ...exp, detail: e.target.value };
                                setDraft((prev) => ({ ...prev, experiences: updated }));
                              }}
                            />
                          </div>
                          <button
                            onClick={() =>
                              setDraft((prev) => ({
                                ...prev,
                                experiences: prev.experiences.filter((x) => x.id !== exp.id)
                              }))
                            }
                            className="p-2 rounded-md text-rose-600 hover:bg-rose-50 cursor-pointer"
                            aria-label="Delete experience"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB: Qualifications & Certificates */}
            {tab === 'qualifications' && (
              <div className="bg-white rounded-xl border border-[#E5E0D8] p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-2xl font-semibold text-[#0F1B2D]">
                      Qualifications & Bar Admissions
                    </h2>
                    <p className="text-[13px] text-[#64748B] mt-1">
                      Add LL.B., LL.M., Bar Council certificates, or diplomas with optional image uploads.
                    </p>
                  </div>
                  <button
                    onClick={addQualification}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#0F1B2D] text-white text-[12px] font-medium cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Qualification</span>
                  </button>
                </div>

                {draft.qualifications.length === 0 ? (
                  <p className="text-[14px] text-[#64748B] py-8 text-center border border-dashed border-[#D8D2C7] rounded-lg">
                    No qualifications recorded yet. Click “Add Qualification” above to add one.
                  </p>
                ) : (
                  <div className="space-y-5">
                    {draft.qualifications.map((q, idx) => (
                      <div
                        key={q.id}
                        className="p-5 rounded-lg bg-[#FAF9F6] border border-[#E5E0D8] space-y-4"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <label className={labelClass}>Degree / Credential</label>
                            <input
                              className={inputClass}
                              placeholder="e.g. LL.B. (Hons.)"
                              value={q.degree}
                              onChange={(e) => {
                                const updated = [...draft.qualifications];
                                updated[idx] = { ...q, degree: e.target.value };
                                setDraft((prev) => ({ ...prev, qualifications: updated }));
                              }}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Institution / Council</label>
                            <input
                              className={inputClass}
                              placeholder="e.g. University of Allahabad"
                              value={q.institution}
                              onChange={(e) => {
                                const updated = [...draft.qualifications];
                                updated[idx] = { ...q, institution: e.target.value };
                                setDraft((prev) => ({ ...prev, qualifications: updated }));
                              }}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Year</label>
                            <input
                              className={inputClass}
                              placeholder="e.g. 2019"
                              value={q.year}
                              onChange={(e) => {
                                const updated = [...draft.qualifications];
                                updated[idx] = { ...q, year: e.target.value };
                                setDraft((prev) => ({ ...prev, qualifications: updated }));
                              }}
                            />
                          </div>
                        </div>
                        <div>
                          <label className={labelClass}>Note / Honours (optional)</label>
                          <input
                            className={inputClass}
                            value={q.note || ''}
                            onChange={(e) => {
                              const updated = [...draft.qualifications];
                              updated[idx] = { ...q, note: e.target.value };
                              setDraft((prev) => ({ ...prev, qualifications: updated }));
                            }}
                          />
                        </div>

                        <ImageUploadField
                          label="Certificate Image (optional)"
                          value={q.certificateUrl}
                          folder="qualifications"
                          aspectClass="w-32 h-24"
                          onUpload={onUploadImage}
                          onChange={(url) => {
                            const updated = [...draft.qualifications];
                            updated[idx] = { ...q, certificateUrl: url };
                            setDraft((prev) => ({ ...prev, qualifications: updated }));
                          }}
                        />

                        <div className="flex justify-end">
                          <button
                            onClick={() =>
                              setDraft((prev) => ({
                                ...prev,
                                qualifications: prev.qualifications.filter((x) => x.id !== q.id)
                              }))
                            }
                            className="inline-flex items-center gap-1 text-[12px] text-rose-600 hover:underline cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove Qualification</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB: Practice Areas */}
            {tab === 'practices' && (
              <div className="bg-white rounded-xl border border-[#E5E0D8] p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-serif text-2xl font-semibold text-[#0F1B2D]">
                    Core Practice Areas
                  </h2>
                  <button
                    onClick={addCorePractice}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#0F1B2D] text-white text-[12px] font-medium cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Practice</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {draft.corePractices.map((area, idx) => (
                    <div
                      key={area.id}
                      className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E0D8] space-y-3"
                    >
                      <div className="flex items-center gap-3">
                        <input
                          className={`${inputClass} w-16 font-mono`}
                          value={area.index}
                          onChange={(e) => {
                            const updated = [...draft.corePractices];
                            updated[idx] = { ...area, index: e.target.value };
                            setDraft((prev) => ({ ...prev, corePractices: updated }));
                          }}
                        />
                        <input
                          className={`${inputClass} flex-1 font-medium`}
                          value={area.title}
                          onChange={(e) => {
                            const updated = [...draft.corePractices];
                            updated[idx] = { ...area, title: e.target.value };
                            setDraft((prev) => ({ ...prev, corePractices: updated }));
                          }}
                        />
                        <button
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              corePractices: prev.corePractices.filter((x) => x.id !== area.id)
                            }))
                          }
                          className="p-2 rounded-md text-rose-600 hover:bg-rose-50 cursor-pointer"
                          aria-label="Delete practice area"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        className={inputClass}
                        value={area.summary}
                        onChange={(e) => {
                          const updated = [...draft.corePractices];
                          updated[idx] = { ...area, summary: e.target.value };
                          setDraft((prev) => ({ ...prev, corePractices: updated }));
                        }}
                      />
                    </div>
                  ))}
                </div>

                {/* Detailed Verticals */}
                <div className="pt-6 border-t border-[#E5E0D8] space-y-5">
                  <h3 className="font-serif text-xl font-semibold text-[#0F1B2D]">
                    Detailed Litigation Verticals
                  </h3>
                  {draft.detailedVerticals.map((vert, vIdx) => (
                    <div
                      key={vert.id}
                      className="p-5 rounded-lg bg-[#FAF9F6] border border-[#E5E0D8] space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className={labelClass}>Vertical Title</label>
                          <input
                            className={inputClass}
                            value={vert.title}
                            onChange={(e) => {
                              const updated = [...draft.detailedVerticals];
                              updated[vIdx] = { ...vert, title: e.target.value };
                              setDraft((prev) => ({ ...prev, detailedVerticals: updated }));
                            }}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Headline</label>
                          <input
                            className={inputClass}
                            value={vert.headline}
                            onChange={(e) => {
                              const updated = [...draft.detailedVerticals];
                              updated[vIdx] = { ...vert, headline: e.target.value };
                              setDraft((prev) => ({ ...prev, detailedVerticals: updated }));
                            }}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {vert.groups.map((grp, gIdx) => (
                          <div key={grp.id} className="p-3 rounded-md bg-white border border-[#E5E0D8] space-y-2">
                            <input
                              className={`${inputClass} font-medium`}
                              value={grp.title}
                              onChange={(e) => {
                                const updated = [...draft.detailedVerticals];
                                const groups = [...vert.groups];
                                groups[gIdx] = { ...grp, title: e.target.value };
                                updated[vIdx] = { ...vert, groups };
                                setDraft((prev) => ({ ...prev, detailedVerticals: updated }));
                              }}
                            />
                            <textarea
                              rows={4}
                              className={inputClass}
                              placeholder="One bullet per line"
                              value={grp.items.join('\n')}
                              onChange={(e) => {
                                const updated = [...draft.detailedVerticals];
                                const groups = [...vert.groups];
                                groups[gIdx] = {
                                  ...grp,
                                  items: e.target.value.split('\n').filter((s) => s.trim())
                                };
                                updated[vIdx] = { ...vert, groups };
                                setDraft((prev) => ({ ...prev, detailedVerticals: updated }));
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: Selected Matters, Achievements & Corporate Clients */}
            {tab === 'matters' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl border border-[#E5E0D8] p-6 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-[#0F1B2D]">
                        Selected Matters & Achievements
                      </h2>
                      <p className="text-[13px] text-[#64748B] mt-1">
                        Add landmark rulings, settlements, or recognitions with optional order/image attachments.
                      </p>
                    </div>
                    <button
                      onClick={addMatter}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#0F1B2D] text-white text-[12px] font-medium cursor-pointer shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Matter</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {draft.selectedMatters.map((matter, idx) => (
                      <div
                        key={matter.id}
                        className="p-5 rounded-lg bg-[#FAF9F6] border border-[#E5E0D8] space-y-3"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                          <div className="sm:col-span-2">
                            <label className={labelClass}>Title</label>
                            <input
                              className={inputClass}
                              value={matter.title}
                              onChange={(e) => {
                                const updated = [...draft.selectedMatters];
                                updated[idx] = { ...matter, title: e.target.value };
                                setDraft((prev) => ({ ...prev, selectedMatters: updated }));
                              }}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Category</label>
                            <input
                              className={inputClass}
                              value={matter.category || ''}
                              onChange={(e) => {
                                const updated = [...draft.selectedMatters];
                                updated[idx] = { ...matter, category: e.target.value };
                                setDraft((prev) => ({ ...prev, selectedMatters: updated }));
                              }}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Year</label>
                            <input
                              className={inputClass}
                              placeholder="2026"
                              value={matter.year || ''}
                              onChange={(e) => {
                                const updated = [...draft.selectedMatters];
                                updated[idx] = { ...matter, year: e.target.value };
                                setDraft((prev) => ({ ...prev, selectedMatters: updated }));
                              }}
                            />
                          </div>
                        </div>
                        <div>
                          <label className={labelClass}>Description</label>
                          <textarea
                            rows={2}
                            className={inputClass}
                            value={matter.description}
                            onChange={(e) => {
                              const updated = [...draft.selectedMatters];
                              updated[idx] = { ...matter, description: e.target.value };
                              setDraft((prev) => ({ ...prev, selectedMatters: updated }));
                            }}
                          />
                        </div>

                        <ImageUploadField
                          label="Supporting Exhibit / Order Image (optional)"
                          value={matter.imageUrl}
                          folder="matters"
                          aspectClass="w-32 h-24"
                          onUpload={onUploadImage}
                          onChange={(url) => {
                            const updated = [...draft.selectedMatters];
                            updated[idx] = { ...matter, imageUrl: url };
                            setDraft((prev) => ({ ...prev, selectedMatters: updated }));
                          }}
                        />

                        <div className="flex justify-end">
                          <button
                            onClick={() =>
                              setDraft((prev) => ({
                                ...prev,
                                selectedMatters: prev.selectedMatters.filter((x) => x.id !== matter.id)
                              }))
                            }
                            className="inline-flex items-center gap-1 text-[12px] text-rose-600 hover:underline cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete Matter</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-[#E5E0D8] p-6 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-serif text-xl font-semibold text-[#0F1B2D]">
                      Corporate Engagements & Retainer Services
                    </h3>
                    <button
                      onClick={addClient}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#0F1B2D] text-white text-[12px] font-medium cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Client</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {draft.corporateClients.map((client, idx) => (
                      <div key={client.id} className="flex items-center gap-2">
                        <input
                          className={inputClass}
                          value={client.name}
                          onChange={(e) => {
                            const updated = [...draft.corporateClients];
                            updated[idx] = { ...client, name: e.target.value };
                            setDraft((prev) => ({ ...prev, corporateClients: updated }));
                          }}
                        />
                        <button
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              corporateClients: prev.corporateClients.filter((x) => x.id !== client.id)
                            }))
                          }
                          className="p-2 rounded-md text-rose-600 hover:bg-rose-50 cursor-pointer"
                          aria-label="Delete client"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className={labelClass}>Retainer Services (comma-separated)</label>
                    <textarea
                      rows={2}
                      className={inputClass}
                      value={draft.retainerServices.join(', ')}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          retainerServices: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                        }))
                      }
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB: Advocacy Record & Engagement Process */}
            {tab === 'record' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl border border-[#E5E0D8] p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="font-serif text-xl font-semibold text-[#0F1B2D]">
                      Forums & Record
                    </h2>
                    <button
                      onClick={addForum}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#0F1B2D] text-white text-[12px] font-medium cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Forum</span>
                    </button>
                  </div>
                  <div className="space-y-3">
                    {draft.recordForums.map((f, idx) => (
                      <div key={f.id} className="flex flex-col sm:flex-row gap-2.5">
                        <input
                          className={`${inputClass} sm:w-56 font-medium`}
                          value={f.title}
                          onChange={(e) => {
                            const updated = [...draft.recordForums];
                            updated[idx] = { ...f, title: e.target.value };
                            setDraft((prev) => ({ ...prev, recordForums: updated }));
                          }}
                        />
                        <input
                          className={`${inputClass} flex-1`}
                          value={f.description}
                          onChange={(e) => {
                            const updated = [...draft.recordForums];
                            updated[idx] = { ...f, description: e.target.value };
                            setDraft((prev) => ({ ...prev, recordForums: updated }));
                          }}
                        />
                        <button
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              recordForums: prev.recordForums.filter((x) => x.id !== f.id)
                            }))
                          }
                          className="p-2 text-rose-600 hover:bg-rose-50 rounded-md cursor-pointer self-end sm:self-center"
                          aria-label="Delete forum"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-[#E5E0D8] p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-serif text-xl font-semibold text-[#0F1B2D]">
                      Advocacy Pillars
                    </h3>
                    <button
                      onClick={addPillar}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#0F1B2D] text-white text-[12px] font-medium cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Pillar</span>
                    </button>
                  </div>
                  <div className="space-y-3">
                    {draft.recordPillars.map((p, idx) => (
                      <div key={p.id} className="flex flex-col sm:flex-row gap-2.5">
                        <input
                          className={`${inputClass} sm:w-56 font-medium`}
                          value={p.title}
                          onChange={(e) => {
                            const updated = [...draft.recordPillars];
                            updated[idx] = { ...p, title: e.target.value };
                            setDraft((prev) => ({ ...prev, recordPillars: updated }));
                          }}
                        />
                        <input
                          className={`${inputClass} flex-1`}
                          value={p.description}
                          onChange={(e) => {
                            const updated = [...draft.recordPillars];
                            updated[idx] = { ...p, description: e.target.value };
                            setDraft((prev) => ({ ...prev, recordPillars: updated }));
                          }}
                        />
                        <button
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              recordPillars: prev.recordPillars.filter((x) => x.id !== p.id)
                            }))
                          }
                          className="p-2 text-rose-600 hover:bg-rose-50 rounded-md cursor-pointer self-end sm:self-center"
                          aria-label="Delete pillar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-[#E5E0D8] p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-serif text-xl font-semibold text-[#0F1B2D]">
                      Engagement Process Steps
                    </h3>
                    <button
                      onClick={addStep}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#0F1B2D] text-white text-[12px] font-medium cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Step</span>
                    </button>
                  </div>
                  <div className="space-y-3">
                    {draft.processSteps.map((step, idx) => (
                      <div key={step.id} className="flex flex-col sm:flex-row gap-2.5">
                        <input
                          className={`${inputClass} w-16 font-mono`}
                          value={step.stepNumber}
                          onChange={(e) => {
                            const updated = [...draft.processSteps];
                            updated[idx] = { ...step, stepNumber: e.target.value };
                            setDraft((prev) => ({ ...prev, processSteps: updated }));
                          }}
                        />
                        <input
                          className={`${inputClass} sm:w-44 font-medium`}
                          value={step.title}
                          onChange={(e) => {
                            const updated = [...draft.processSteps];
                            updated[idx] = { ...step, title: e.target.value };
                            setDraft((prev) => ({ ...prev, processSteps: updated }));
                          }}
                        />
                        <input
                          className={`${inputClass} flex-1`}
                          value={step.description}
                          onChange={(e) => {
                            const updated = [...draft.processSteps];
                            updated[idx] = { ...step, description: e.target.value };
                            setDraft((prev) => ({ ...prev, processSteps: updated }));
                          }}
                        />
                        <button
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              processSteps: prev.processSteps.filter((x) => x.id !== step.id)
                            }))
                          }
                          className="p-2 text-rose-600 hover:bg-rose-50 rounded-md cursor-pointer self-end sm:self-center"
                          aria-label="Delete step"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB: Inquiries Inbox */}
            {tab === 'inquiries' && (
              <div className="bg-white rounded-xl border border-[#E5E0D8] p-6 sm:p-8 space-y-5">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#0F1B2D]">
                    Consultation Inquiries ({inquiries.length})
                  </h2>
                  <p className="text-[13px] text-[#64748B] mt-1">
                    Messages submitted through the public Contact form.
                  </p>
                </div>

                {inquiries.length === 0 ? (
                  <p className="text-[14px] text-[#64748B] py-10 text-center border border-dashed border-[#D8D2C7] rounded-lg">
                    No inquiries received yet.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {inquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="p-5 rounded-lg bg-[#FAF9F6] border border-[#E5E0D8] space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <h4 className="font-serif text-lg font-semibold text-[#0F1B2D]">
                              {inq.name}
                            </h4>
                            <p className="text-[12px] text-[#64748B] font-mono tabular-nums">
                              {inq.phone}
                              {inq.email ? ` · ${inq.email}` : ''} · {inq.matterType}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <select
                              value={inq.status}
                              onChange={(e) =>
                                onUpdateInquiryStatus(inq.id, e.target.value as ClientInquiry['status'])
                              }
                              className="px-2.5 py-1.5 rounded-md border border-[#D8D2C7] bg-white text-[12px] text-[#0F1B2D]"
                            >
                              <option value="New">New</option>
                              <option value="Reviewed">Reviewed</option>
                              <option value="Contacted">Contacted</option>
                            </select>
                            <button
                              onClick={() => onDeleteInquiry(inq.id)}
                              className="p-1.5 rounded-md text-rose-600 hover:bg-rose-50 cursor-pointer"
                              aria-label="Delete inquiry"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <p className="text-[14px] text-[#334155] leading-relaxed">
                          {inq.message}
                        </p>
                        <p className="text-[11px] text-[#94A3B8] font-mono">
                          {new Date(inq.createdAt).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB: Backup, Security & Firebase Readiness */}
            {tab === 'settings' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl border border-[#E5E0D8] p-6 sm:p-8 space-y-4">
                  <h2 className="font-serif text-2xl font-semibold text-[#0F1B2D]">
                    Firebase Hosting & Backend Status
                  </h2>
                  <p className="text-[14px] text-[#475569] leading-relaxed">
                    Current storage mode:{' '}
                    <strong className="text-[#0F1B2D]">
                      {storageMode === 'firebase'
                        ? 'Connected to Firebase'
                        : 'Local Browser Preview (Advocate Firebase account not connected yet)'}
                    </strong>
                  </p>
                  <p className="text-[13px] text-[#64748B] leading-relaxed">
                    This site ships with <span className="font-mono">firebase.json</span>,{' '}
                    <span className="font-mono">firestore.rules</span>,{' '}
                    <span className="font-mono">storage.rules</span>, and{' '}
                    <span className="font-mono">.env.example</span> ready for Adv. Utkarsh Pandey’s own Firebase project. Follow <span className="font-mono">IMPLEMENTATION_PLAN.md</span> to connect Auth, Firestore, Storage, and deploy with Firebase Hosting.
                  </p>
                </div>

                {storageMode === 'local' && (
                  <div className="bg-white rounded-xl border border-[#E5E0D8] p-6 sm:p-8 space-y-4">
                    <h3 className="font-serif text-xl font-semibold text-[#0F1B2D]">
                      Change Preview Owner Passcode
                    </h3>
                    <div className="flex flex-col sm:flex-row gap-3 max-w-md">
                      <input
                        type="password"
                        className={inputClass}
                        placeholder="New passcode (min 4 characters)"
                        value={newPin}
                        onChange={(e) => setNewPin(e.target.value)}
                      />
                      <button
                        onClick={() => {
                          setPinMsg('');
                          try {
                            onUpdateOwnerPin(newPin);
                            setNewPin('');
                            setPinMsg('Passcode updated.');
                          } catch (err: any) {
                            setPinMsg(err?.message || 'Invalid passcode.');
                          }
                        }}
                        className="px-4 py-2 rounded-md bg-[#0F1B2D] text-white text-[13px] font-medium cursor-pointer shrink-0"
                      >
                        Update Passcode
                      </button>
                    </div>
                    {pinMsg && <p className="text-[12px] text-[#B86A28]">{pinMsg}</p>}
                  </div>
                )}

                <div className="bg-white rounded-xl border border-[#E5E0D8] p-6 sm:p-8 space-y-4">
                  <h3 className="font-serif text-xl font-semibold text-[#0F1B2D]">
                    Backup, Restore & Migration
                  </h3>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={onExportJson}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#0F1B2D] text-white text-[13px] font-medium cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>Export JSON Backup</span>
                    </button>

                    <input
                      ref={fileImportRef}
                      type="file"
                      accept="application/json"
                      className="hidden"
                      onChange={(e) => handleImportFile(e.target.files?.[0])}
                    />
                    <button
                      onClick={() => fileImportRef.current?.click()}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#D8D2C7] text-[#0F1B2D] text-[13px] font-medium hover:bg-[#FAF9F6] cursor-pointer"
                    >
                      <Upload className="w-4 h-4" />
                      <span>Import JSON</span>
                    </button>

                    {!confirmReset ? (
                      <button
                        onClick={() => setConfirmReset(true)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-rose-200 text-rose-700 text-[13px] font-medium hover:bg-rose-50 cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Reset to PDF Baseline</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2">
                        <button
                          onClick={() => {
                            onResetProfile();
                            setConfirmReset(false);
                            onClose();
                          }}
                          className="px-4 py-2.5 rounded-md bg-rose-600 text-white text-[13px] font-medium cursor-pointer"
                        >
                          Confirm Reset
                        </button>
                        <button
                          onClick={() => setConfirmReset(false)}
                          className="px-3 py-2.5 rounded-md text-[#64748B] text-[13px] cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                  {importError && <p className="text-[12px] text-rose-600">{importError}</p>}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
