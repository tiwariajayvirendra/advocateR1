export interface AdvocateIdentity {
  name: string;
  designation: string;
  court: string;
  benches: string;
  heroHighlights: string[];
  tagline: string;
  motto: string[];
  portraitUrl: string;
  chamberAddress: string;
  phone: string;
  email: string;
  barEnrollmentNo: string;
  closingQuote: string;
  pdfBrochureUrl: string;
}

export interface AboutInfo {
  eyebrow: string;
  sectionTitle: string;
  headline: string;
  paragraphs: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  detail: string;
}

export interface QualificationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
  note?: string;
  certificateUrl?: string;
}

export interface CorePracticeArea {
  id: string;
  index: string;
  title: string;
  summary: string;
}

export interface DetailedSubGroup {
  id: string;
  title: string;
  description?: string;
  items: string[];
}

export interface DetailedPracticeVertical {
  id: string;
  index: string;
  categoryLabel: string;
  title: string;
  headline: string;
  description: string;
  primaryForum?: string;
  groups: DetailedSubGroup[];
}

export interface RecordForumItem {
  id: string;
  title: string;
  description: string;
}

export interface RecordPillarItem {
  id: string;
  title: string;
  description: string;
}

export interface CorporateClient {
  id: string;
  name: string;
}

export interface SelectedMatter {
  id: string;
  title: string;
  description: string;
  category?: string;
  year?: string;
  imageUrl?: string;
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
}

export interface ClientInquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  matterType: string;
  message: string;
  createdAt: string;
  status: 'New' | 'Reviewed' | 'Contacted';
}

export interface AdvocateProfileDocument {
  identity: AdvocateIdentity;
  about: AboutInfo;
  experiences: ExperienceItem[];
  qualifications: QualificationItem[];
  corePractices: CorePracticeArea[];
  detailedVerticals: DetailedPracticeVertical[];
  recordForums: RecordForumItem[];
  recordPillars: RecordPillarItem[];
  corporateClients: CorporateClient[];
  retainerServices: string[];
  selectedMatters: SelectedMatter[];
  processSteps: ProcessStep[];
  corporateRetainershipSummary: string[];
  updatedAt: string;
}

export interface OwnerSession {
  email: string;
  mode: 'local' | 'firebase';
  uid?: string;
  authenticatedAt: string;
}
