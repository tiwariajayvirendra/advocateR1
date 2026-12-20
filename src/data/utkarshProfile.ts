import utkarshPortrait from '../assets/images/utkarsh_pandey_portrait.jpg';
import { AdvocateProfileDocument } from '../types/profile';

export const DEFAULT_OWNER_EMAIL = 'advutkp@gmail.com';
export const DEFAULT_LOCAL_OWNER_PIN = '2481';

/**
 * 100% factual seed data extracted directly from:
 * Advocate_Profile_-_Utkarsh_Pandey_-_Final_b56d42e8.pdf (11 pages)
 */
export const INITIAL_UTKARSH_PROFILE: AdvocateProfileDocument = {
  identity: {
    name: 'Utkarsh Pandey',
    designation: 'Advocate & Counsel',
    court: 'High Court of Judicature at Allahabad',
    benches: 'Allahabad & Lucknow Benches',
    heroHighlights: [
      'Writ & Service Litigation',
      'Commercial & Arbitration Disputes',
      'GST & RERA Litigation'
    ],
    tagline: 'Strategic legal advice · Rigorous research · Focused courtroom advocacy',
    motto: ['Preparation', 'Precision', 'Advocacy'],
    portraitUrl: utkarshPortrait,
    chamberAddress: 'Advocate Association Hall, Allahabad High Court',
    phone: '+91 73176 45953',
    email: 'advutkp@gmail.com',
    barEnrollmentNo: '',
    closingQuote:
      'When the stakes are high, choose counsel who prepares with precision, argues with purpose, and protects what matters.',
    pdfBrochureUrl: '/assets/aistudio/Advocate_Profile_-_Utkarsh_Pandey_-_Final_b56d42e8.pdf'
  },
  about: {
    eyebrow: '01 · Profile',
    sectionTitle: 'About the Advocate',
    headline: 'A High Court practice built on preparation, precision and advocacy.',
    paragraphs: [
      'Utkarsh Pandey is an advocate practising before the High Court of Judicature at Allahabad and its Lucknow Bench, with a focused practice in writ and service litigation, commercial disputes, arbitration, GST, RERA and MSME litigation.',
      'His practice involves representing corporate bodies, private entities and individual litigants before the High Court, Tribunals, Appellate and Regulatory forums.'
    ]
  },
  experiences: [
    {
      id: 'exp-1',
      role: 'Associate Counsel',
      organization: 'Chambers of High Court Advocate Pranjal Mehrotra',
      detail: 'Central Government Senior Counsel, Counsel for PSUs'
    },
    {
      id: 'exp-2',
      role: 'Associate Counsel',
      organization: 'Chambers of High Court Advocate P.K. Singh',
      detail: 'Central Government Standing Counsel'
    },
    {
      id: 'exp-3',
      role: 'Arguing Counsel',
      organization: 'High Court · REAT · Arbitral Proceedings',
      detail: 'Independent representation and courtroom advocacy'
    }
  ],
  // Left intentionally empty so no unverified degree data is fabricated.
  // The advocate can add, edit, delete, and attach certificate images via the Owner Studio.
  qualifications: [],
  corePractices: [
    {
      id: 'cp-1',
      index: '01',
      title: 'Writ & Service Litigation',
      summary:
        'Government and administrative action, service disputes, education, tenders and protection of statutory and constitutional rights.'
    },
    {
      id: 'cp-2',
      index: '02',
      title: 'Commercial & Arbitration',
      summary:
        'Commercial and contractual disputes, arbitration proceedings, interim relief, arbitral-award challenges and commercial appeals.'
    },
    {
      id: 'cp-3',
      index: '03',
      title: 'GST & Tax Litigation',
      summary:
        'Show-cause notices, tax demands, Input Tax Credit, detention of goods, appellate proceedings and coercive recovery.'
    },
    {
      id: 'cp-4',
      index: '04',
      title: 'RERA & Real Estate',
      summary:
        'Homebuyer and promoter disputes, delayed possession, refund claims, RERA appeals and related property and revenue litigation.'
    }
  ],
  detailedVerticals: [
    {
      id: 'vert-writ',
      index: '03',
      categoryLabel: 'Litigation',
      title: 'Writ & Service Litigation',
      headline: 'Protecting rights against arbitrary or unlawful action.',
      description:
        'Representation in Article 226 proceedings and service-related disputes before the High Court.',
      primaryForum: 'High Court of Judicature at Allahabad · Allahabad & Lucknow Benches',
      groups: [
        {
          id: 'grp-service',
          title: 'Service Matters',
          items: [
            'State and Central Government employment',
            'Promotions & seniority',
            'Disciplinary proceedings',
            'Pension entitlements',
            'Suspension challenges'
          ]
        },
        {
          id: 'grp-writ',
          title: 'Writ Jurisdiction',
          items: [
            'Article 226 petitions',
            'Mandamus',
            'Certiorari',
            'Habeas Corpus',
            'Prohibition'
          ]
        },
        {
          id: 'grp-edu',
          title: 'Education & Tender Disputes',
          items: [
            'Administrative decisions',
            'Public procurement and tender disputes',
            'University and institutional regulations',
            'Student matters involving arbitrary or discriminatory decisions'
          ]
        }
      ]
    },
    {
      id: 'vert-commercial',
      index: '04',
      categoryLabel: 'Business Disputes',
      title: 'Commercial Disputes & Arbitration',
      headline: 'From contractual risk to courtroom strategy.',
      description:
        'Representation of businesses and contractors in commercial litigation, arbitration and related pre-litigation strategy.',
      groups: [
        {
          id: 'grp-arb',
          title: 'Commercial Arbitration',
          items: [
            'Section 9 — Interim Relief',
            'Section 11 — Appointment of Arbitrator',
            'Section 34 — Challenge to Award',
            'Section 37 — Appeals',
            'Enforcement of awards'
          ]
        },
        {
          id: 'grp-comm',
          title: 'Commercial Disputes',
          items: [
            'Breach of contract suits',
            'Injunction matters',
            'Summary suits',
            'Commercial appeals',
            'Contractual disputes'
          ]
        },
        {
          id: 'grp-prelit',
          title: 'Pre-Litigation',
          items: [
            'Legal risk assessment',
            'Commercial agreement drafting',
            'Contract review and vetting',
            'Negotiation and settlement strategy',
            'Dispute resolution'
          ]
        }
      ]
    },
    {
      id: 'vert-tax-rera',
      index: '05',
      categoryLabel: 'Tax & Real Estate',
      title: 'GST, RERA & Property Litigation',
      headline: 'Focused advocacy across indirect tax, real estate and revenue forums.',
      description:
        'Representation in indirect tax challenges, UP RERA & REAT appeals, and property and U.P. Revenue Code disputes.',
      groups: [
        {
          id: 'grp-gst',
          title: 'GST — Tax & Indirect Tax Litigation',
          items: [
            'GST show-cause notices',
            'Tax demand orders',
            'Input Tax Credit disputes',
            'GST appellate proceedings',
            'Detention of goods in transit',
            'Penalty disputes',
            'Stay of coercive recovery proceedings'
          ]
        },
        {
          id: 'grp-rera',
          title: 'RERA Practice',
          description:
            'Representation of homebuyers and real-estate promoters before UP RERA, REAT and the High Court.',
          items: ['Delayed possession', 'Refund claims', 'RERA appeals']
        },
        {
          id: 'grp-prop',
          title: 'Property & Revenue',
          items: [
            'Land acquisition disputes',
            'Revenue suits and appeals',
            'Partition disputes',
            'Title declarations',
            'Tenancy litigation',
            'U.P. Revenue Code matters'
          ]
        }
      ]
    },
    {
      id: 'vert-msme',
      index: '06',
      categoryLabel: 'MSME Litigation',
      title: 'MSME Delayed Payment Litigation',
      headline: 'Statutory recovery and defence before facilitation councils.',
      description:
        'End-to-end representation for micro and small enterprises as well as buyer defences under Section 18 proceedings.',
      groups: [
        {
          id: 'grp-msme-main',
          title: 'MSME Litigation Scope',
          items: [
            'Delayed payment claims',
            'Statutory interest claims',
            'MSEFC references',
            'Conciliation and arbitration',
            'Recovery of amounts due',
            'Buyer defences and objections'
          ]
        },
        {
          id: 'grp-msefc',
          title: 'MSEFC Proceedings',
          description:
            'References under Section 18 before the Micro and Small Enterprises Facilitation Council.',
          items: ['Conciliation', 'Arbitration']
        },
        {
          id: 'grp-delayed',
          title: 'Delayed Payment Claims',
          items: [
            'Unpaid amounts',
            'Statutory interest',
            'Recovery proceedings',
            'Buyer responses'
          ]
        }
      ]
    }
  ],
  recordForums: [
    {
      id: 'rf-1',
      title: 'High Court Matters',
      description: 'Writ, service, GST, RERA and civil litigation before the High Court.'
    },
    {
      id: 'rf-2',
      title: 'Arbitration Matters',
      description: 'Representation in commercial disputes and arbitration proceedings.'
    },
    {
      id: 'rf-3',
      title: 'RERA & REAT Matters',
      description: 'RERA proceedings and appeals before REAT and the Allahabad High Court.'
    },
    {
      id: 'rf-4',
      title: 'MSME Matters',
      description: 'Delayed payment claims, statutory interest and MSEFC proceedings.'
    },
    {
      id: 'rf-5',
      title: 'CAT Matters',
      description: 'Service matters before the Central Administrative Tribunal and related High Court proceedings.'
    }
  ],
  recordPillars: [
    {
      id: 'rp-1',
      title: 'Precise Pleadings',
      description:
        'Clear, legally sound writ petitions, counter-affidavits, appeals and other pleadings supported by relevant precedent.'
    },
    {
      id: 'rp-2',
      title: 'Rigorous Research',
      description:
        'Detailed statutory and case-law research, including Supreme Court and Allahabad High Court decisions.'
    },
    {
      id: 'rp-3',
      title: 'Strategic Advocacy',
      description:
        'Identifying the appropriate legal remedy and presenting focused arguments before the Bench.'
    },
    {
      id: 'rp-4',
      title: 'Urgent Relief',
      description:
        'Focused attention to interim stays, injunctions and other protective relief where immediate intervention is required.'
    }
  ],
  corporateClients: [
    { id: 'cc-1', name: 'Diograzia Realcon Pvt. Ltd.' },
    { id: 'cc-2', name: 'VSK Technologies Pvt. Ltd.' },
    { id: 'cc-3', name: 'Radha Madhav Realtors Pvt. Ltd.' }
  ],
  retainerServices: [
    'Legal advisory',
    'RERA compliance',
    'Commercial contracts',
    'Litigation management',
    'Risk assessment',
    'Recovery strategy',
    'Corporate compliance'
  ],
  selectedMatters: [
    {
      id: 'sm-1',
      title: '₹4 Crore Assured-Return Dispute',
      description: 'Facilitated settlement discussions involving an assured-return matter.',
      category: 'Commercial Settlement'
    },
    {
      id: 'sm-2',
      title: 'GST Litigation',
      description: 'GST appellate/writ proceedings before the Allahabad High Court.',
      category: 'Indirect Tax'
    },
    {
      id: 'sm-3',
      title: 'RERA Litigation',
      description: 'RERA appellate proceedings before the REAT & Allahabad High Court.',
      category: 'Real Estate'
    },
    {
      id: 'sm-4',
      title: 'Multi-Forum Litigation Management',
      description: 'Strategic coordination across consumer, civil and other judicial forums.',
      category: 'Litigation Strategy'
    }
  ],
  processSteps: [
    {
      id: 'ps-1',
      stepNumber: '01',
      title: 'Consultation',
      description: 'Understand the facts, documents and legal issue.'
    },
    {
      id: 'ps-2',
      stepNumber: '02',
      title: 'Strategy',
      description: 'Identify the appropriate remedy, forum and priorities.'
    },
    {
      id: 'ps-3',
      stepNumber: '03',
      title: 'Drafting',
      description: 'Prepare precise pleadings, notices and legal documents.'
    },
    {
      id: 'ps-4',
      stepNumber: '04',
      title: 'Pre-Litigation',
      description: 'Negotiation, legal notices and settlement strategy.'
    },
    {
      id: 'ps-5',
      stepNumber: '05',
      title: 'Litigation',
      description: 'Representation before the appropriate judicial forum.'
    },
    {
      id: 'ps-6',
      stepNumber: '06',
      title: 'Argument',
      description: 'Focused oral advocacy for interim and final relief.'
    }
  ],
  corporateRetainershipSummary: [
    'End-to-end legal support',
    'Compliance',
    'Contract management',
    'Risk mitigation',
    'Dispute resolution'
  ],
  updatedAt: '2026-12-19T00:00:00.000Z'
};
