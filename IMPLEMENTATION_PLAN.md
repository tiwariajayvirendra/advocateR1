# Implementation Plan — Adv. Utkarsh Pandey (Single-Profile Advocate Website)

Yeh website **Adv. Utkarsh Pandey (Advocate & Counsel — High Court of Judicature at Allahabad, Allahabad & Lucknow Benches)** ke final PDF profile (`Advocate_Profile_-_Utkarsh_Pandey_-_Final_b56d42e8.pdf`) ke 100% factual content aur simple, dignified navy/ivory aesthetic par banayi gayi hai.

> **Important Note:** Isme abhi kisi ka personal Firebase account integrate **nahi** kiya gaya hai. Pura architecture **Firebase-ready** hai taaki baad me seedha **Adv. Utkarsh Pandey ka apna Firebase account** connect karke Hosting + Auth + Firestore + Storage live kiya ja sake.

---

## 1. Professional Folder Structure

```text
├── firebase.json                    # Firebase Hosting (SPA rewrites, cache & security headers)
├── .firebaserc.example              # Template for Adv. Utkarsh Pandey's Firebase Project ID
├── firestore.rules                  # Public read; strictly single-owner write; public inquiry create
├── storage.rules                    # Public read images; strictly owner-only image upload (≤ 5MB)
├── .env.example                     # Safe env template (NO hardcoded keys/secrets)
├── IMPLEMENTATION_PLAN.md           # This plan & Firebase handoff checklist
├── public/
│   └── assets/aistudio/
│       └── Advocate_Profile_-_Utkarsh_Pandey_-_Final_b56d42e8.pdf
└── src/
    ├── main.tsx                     # React entry point
    ├── App.tsx                      # Single-profile public shell + Owner Studio gate
    ├── index.css                    # Design tokens (Navy #0F1B2D, Ivory #FAF9F6, Copper #B86A28)
    ├── assets/images/
    │   └── utkarsh_pandey_portrait.jpg  # Real portrait extracted directly from PDF Page 1
    ├── types/
    │   └── profile.ts               # Strongly typed schemas for all CRUD entities
    ├── config/
    │   └── firebase.ts              # Env-driven Firebase readiness check (zero hardcoded keys)
    ├── data/
    │   └── utkarshProfile.ts        # Exact PDF seed data (all 11 pages)
    ├── services/
    │   └── profileRepository.ts     # Repository layer (LocalStorage preview → Firebase drop-in)
    ├── hooks/
    │   └── useAdvocateProfile.ts    # Centralized state, CRUD, owner auth, upload & JSON backup
    └── components/
        ├── layout/
        │   ├── Header.tsx           # Clean single-row 3-zone top bar
        │   └── Footer.tsx           # Dignified footer + BCI Rule 36 disclaimer
        ├── sections/
        │   ├── HeroSection.tsx          # Page 1: Name, Court, Benches, real portrait, contact
        │   ├── AboutSection.tsx         # Page 2: Bio, Experience, editable Qualifications grid
        │   ├── PracticeSection.tsx      # Pages 3–7: Core 2x2 cards + detailed vertical tabs
        │   ├── RecordSection.tsx        # Page 8: Forums & 4 advocacy pillars
        │   ├── CorporateSection.tsx     # Page 9: Corporate clients, retainers, selected matters
        │   ├── ProcessSection.tsx       # Page 10: 6-step engagement flow & retainership
        │   ├── ClosingContactSection.tsx# Page 11: Closing statement + inquiry form
        │   └── index.ts
        └── admin/
            ├── OwnerAuthModal.tsx       # Single-owner sign-in gate (advutkp@gmail.com)
            ├── OwnerDashboard.tsx       # Full CRUD studio across all sections & inquiries
            ├── ImageUploadField.tsx     # Portrait, certificate & exhibit image uploader
            └── index.ts
```

---

## 2. PDF Content Mapped (Zero Fabricated Data)

| PDF Page | Website Section | Exact Content Included |
| :--- | :--- | :--- |
| Page 1 | Hero | Utkarsh Pandey, Advocate & Counsel, High Court of Judicature at Allahabad (Allahabad & Lucknow Benches), Writ/Service, Commercial/Arbitration, GST/RERA, Chamber, `+91 73176 45953`, `advutkp@gmail.com`, real portrait |
| Page 2 | About & Experience | Full bio, Preparation · Precision · Advocacy motto, Associate Counsel (Pranjal Mehrotra & P.K. Singh), Arguing Counsel (High Court, REAT, Arbitral Proceedings) |
| Pages 3–7 | Core Practice & Verticals | 4 core practice cards + interactive tabs for Writ & Service, Commercial & Arbitration (Sec 9, 11, 34, 37), GST/RERA/Property (UP RERA, REAT, U.P. Revenue Code), MSME (MSEFC Sec 18) |
| Page 8 | Advocacy & Record | High Court, Arbitration, RERA & REAT, MSME, CAT + Precise Pleadings, Rigorous Research, Strategic Advocacy, Urgent Relief |
| Page 9 | Corporate & Selected Matters | Diograzia Realcon Pvt. Ltd., VSK Technologies Pvt. Ltd., Radha Madhav Realtors Pvt. Ltd., Retainer services, ₹4 Crore Assured-Return Dispute, GST, RERA, Multi-Forum Management |
| Page 10 | Engagement Process | 01 Consultation → 02 Strategy → 03 Drafting → 04 Pre-Litigation → 05 Litigation → 06 Argument + Corporate Retainership |
| Page 11 | Closing & Contact | Closing quote, phone, email, chamber address, validated public consultation inquiry form |

*Note:* **Qualifications / Education** PDF me nahi the, isliye koi fake degree add nahi ki gayi hai — Adv. Utkarsh Pandey **Owner Studio → Qualifications** me jaakar apni degrees, Bar Council enrolment, aur certificate images khud add/edit/delete kar sakte hain.

---

## 3. Single-Profile Owner CRUD Capabilities

Sirf **Profile Holder (`advutkp@gmail.com`)** Owner Studio unlock karke sabhi CRUD operations kar sakta hai:

- **Identity & Photo**: Name, court, benches, Bar enrolment no., chamber address, phone, email, tagline, motto, closing quote, aur **profile portrait image upload/replace**.
- **About & Experience**: Bio paragraphs + Experience entries add/edit/delete.
- **Qualifications & Certificates**: Degrees, institutions, years, notes, aur **certificate image upload** add/edit/delete.
- **Practice Areas & Litigation Verticals**: Core cards aur detailed bullet scopes edit/add/delete.
- **Selected Matters & Achievements**: Matters/achievements, category, year, aur **supporting exhibit image upload** add/edit/delete.
- **Corporate Engagements**: Clients aur retainer services CRUD.
- **Record & Process**: Forums, pillars, aur engagement steps CRUD.
- **Inquiries Inbox**: Visitors ki submitted consultation inquiries dekhna, status (`New` / `Reviewed` / `Contacted`) update karna, aur delete karna.
- **Backup & Restore**: JSON Export / Import / Reset to PDF Baseline.

> **Preview Mode Passcode (Before Firebase Setup):** Email: `advutkp@gmail.com`, Default Passcode: `2481` (Owner Studio → Backup & Firebase se instantly change kar sakte hain).

---

## 4. Adv. Utkarsh Pandey ka Apna Firebase Account Connect & Host Karne ke Steps

1. **Create Firebase Project**: [console.firebase.google.com](https://console.firebase.google.com) par Utkarsh ji ke Google account se naya project banayein.
2. **Enable Services**:
   - **Authentication** → Email/Password enable karein aur sirf `advutkp@gmail.com` owner user banayein (unke `UID` ko note karein).
   - **Cloud Firestore** → Production mode me create karein.
   - **Firebase Storage** → Enable karein (portrait, certificates, aur matter images ke liye).
   - **Firebase Hosting** → Enable karein.
3. **Install Firebase SDK & Add Env**:
   ```bash
   npm install firebase
   cp .env.example .env
   ```
   `.env` file me Utkarsh ji ke Firebase Web App ki values aur `VITE_FIREBASE_OWNER_UID` bharein.
4. **Update Owner UID in Rules**:
   - `firestore.rules` aur `storage.rules` me `YOUR_OWNER_FIREBASE_UID` ko real UID se replace karein.
5. **Swap Repository Adapter**:
   - `src/services/profileRepository.ts` me har method par already exact Firebase drop-in lines comments ke roop me di gayi hain (`getDoc`, `setDoc`, `uploadBytes`, `getDownloadURL`, `signInWithEmailAndPassword`, `addDoc`).
6. **Build & Deploy to Firebase Hosting**:
   ```bash
   cp .firebaserc.example .firebaserc
   # .firebaserc me project ID update karein
   npm run build
   firebase deploy --only hosting,firestore:rules,storage
   ```
   Deploy ke baad website `https://<project-id>.web.app` par live ho jayegi aur custom domain (e.g. `utkarshpandey.in`) bhi Firebase Hosting console se free SSL ke saath connect kiya ja sakta hai.
