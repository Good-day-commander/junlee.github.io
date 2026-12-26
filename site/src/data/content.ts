/*
  Site content dataset — single source of truth for every page under site/src (imported as "@/data/content").
  Derived from CV_HyeongJunLee.pdf (CV wins over older site copy).

  Everything exported from this file ships in the public JavaScript bundle
  (bundlers cannot drop unused object properties), so only renderable,
  public-facing fields belong in the exported objects. Maintainer-only
  information stays in comments, which the minifier strips.

  MAINTAINER NOTES / KNOWN DISCREPANCIES (not exported, not rendered):
  Each line below records where the previous site copy, the CV, and the
  patent sheet disagreed, and which value this dataset follows.
*/
// - Lab name: site said "Multi-scale Fluid Dynamics Lab (MFDL BIOS Lab)" and "MFDL BIOS Lab"; CV spells it "Multiscale Fluid Dynamics Lab" with no "BIOS". The acronym "MFDL" never appears in the CV, so profile.lab reads "Multiscale Fluid Dynamics Lab" without the parenthetical; the page copy adds "(MFDL)" per the owner's editorial decision.
// - Role: site hero and profile card said "PhD candidate"; CV says Ph.D. completed Aug. 2026 and Postdoctoral Researcher since Sep. 2026 (Technical Research Personnel through Aug. 2027), plus concurrent Project Researcher at Yonsei University Health System (PI: Prof. Jung-Sun Kim).
// - Portrait alt text and profile-card Affiliation line previously carried the old role/lab/department strings; CV: "Postdoctoral Researcher", "Multiscale Fluid Dynamics Lab", "School of Mechanical Engineering, Yonsei University".
// - Department wording: site said "Department of Mechanical Engineering"; CV uses "School of Mechanical Engineering, Yonsei University".
// - LinkedIn URL: owner confirmed on 2026-10-12 that https://www.linkedin.com/in/hyeongjunlee/ (the CV slug) is the live profile; the old site slug hyeong-jun-lee-389435247 is retired.
// - Google Scholar and ORCID URLs are not printed in the CV (only link labels); taken from the site's contact links. The Scholar URL used hl=ko; it now uses hl=en because the site is English-only and its audience is overseas.
// - CV header also lists a phone number; deliberately omitted because the site is public.
// - CV RESEARCH INTERESTS (4 bullets) has no schema field: (1) Patient-specific computational hemodynamics: image-based coronary CFD (incl. lattice Boltzmann method) and FFR assessment; (2) Physics-informed machine learning: neural operators and physics-informed surrogates for real-time cardiovascular flow prediction; (3) Image-based cardiovascular physiology: CT-FFR and diffusion-based 4D coronary CT synthesis for dynamic FFR; (4) Wearable hemodynamic diagnostics: PPG-based estimation of non-Newtonian blood viscosity, blood pressure and fluid status.
// - CV REFERENCES section (Prof. Joon Sang Lee, joonlee@yonsei.ac.kr; others on request) intentionally excluded from the public dataset.
// - CV labels J1-J4 "Journal Articles (SCIE)"; the type "journal" carries no indexing qualifier, so page copy says SCIE explicitly.
// - CV header for R1-R7 is "RESEARCH PROJECTS (PARTICIPATING RESEARCHER)"; the Project type has no role field, so `projectRole` below carries it once for the whole section (the CV heading, cv.md, llms*.txt and cv.json read it).
// - J1 title: site used "A Diffusion Deformable Model for Coronary 4D CT Synthesis and Dynamic FFR Derivation"; CV official title is "Synthesis of coronary 4D CT image by denoising diffusion probabilistic model" (CMPB 282, 109382, 2026), doi:10.1016/j.cmpb.2026.109382. Site previously marked the DOI as pending and the paper as "Featured" although H.J. Lee is a co-author (T.H. Han first). Site text cited Severance Hospital IRB 4-2024-0685, which is not in the CV. The brief's contribution sentence now follows the CV research-experience bullet (diffusion deformable model, two CT phases, time-resolved FFR).
// - J2 title: site capitalized "Using PPG"; CV has "using PPG". CV confirms H.J. Lee is sole first author. The 2026 Merit Academic Paper Award is linked to J2 through awards[].forPublication.
// - J3 title: site shortened it; CV full title is "Optimization of tricuspid membrane mechanism for effectiveness and leaflet longevity through hemodynamic analysis". H.J. Lee is second (co-)author, Y.W. Kim first. CV gives "vol. 16, no. 1, pp. 1587-1600"; issue folded into volume as "16(1)" because the schema has no issue field.
// - J4 title: site used "Optimization of FFR Prediction Algorithm for the Coronary Gray Zone"; CV official title is "Optimization of FFR prediction algorithm for gray zone by hemodynamic features with synthetic model and biometric data". H.J. Lee and Y.W. Kim are co-first authors.
// - M1: CV heading is "Manuscript Under Revision" (first revision under review); schema type is "under-review". Site previously listed this as "in preparation" with Galaxy Watch / GroupKFold / emergency-department details not in the CV; those details were cut and the ongoing card now renders the CV title and status.
// - Snapshot "Published Papers: 4" counted journal articles only; CV also lists 2 peer-reviewed proceedings (C1, C2) and 1 manuscript under revision (M1). All snapshot copy is now computed from this dataset.
// - C1/C2 venueShort drops the location from the CV venue string for the brief chip; the full CV form stays in venue.
// - Coronary PINO ongoing item: CV says journal manuscript in preparation but names no target journal (site named one); the proceedings version C1 (DMD2026-1091) is published. The ongoing card uses the CV research-experience wording ("Physics-informed neural operators for real-time, patient-specific prediction of coronary flow fields") as its working title and points readers to the C1 brief instead of repeating its method text.
// - Ongoing "PPG-Derived Biomarkers" item previously named Korea University Ansan, Gangnam Severance and EASYCHECK deployment; none appear in the CV. Trimmed to the CV wording "multi-institutional clinical collaborations", with a cross-reference to the site's own Applied Work section.
// - Site talk "2021 Domestic, Optimization of AI Algorithms for FFR Prediction in Gray Zone, 2021 BESCO winter meeting, Gangwon" is absent from the CV and was dropped.
// - Site venue "2022 ICTME" was a typo; CV: 10th International Conference of Manufacturing Technology Engineers (ICMTE) [I5].
// - DMD 2026 talk titles on the site were descriptive; CV titles are used (I1, I2). I2 is T.H. Han et al. (co-author), not presented by H.J. Lee. Venue/location strings follow the CV ("ASME Design of Medical Devices Conference (DMD2026)", "Minneapolis, MN, USA"). The gallery DMD card previously added "University of Minnesota" and April 20–22 dates not in the CV; both were removed.
// - Other venue strings normalized to CV form (ICTAM, ESCHM-ISCH-ISB 2021, KSME Conference Songdo, 18th ACFM, BESCO meetings). I6 title uses "patient-specific" (hyphenated) per CV.
// - Site talk list had 10 entries; CV has 16 (I1-I6, D1-D10). D1-D6 and D10 were missing from the site.
// - Site gallery items "Yonsei department symposium (2024)" and "CARDIOS and product discussion (2025)" have no counterpart in the CV.
// - Site translational section (The M.E.N.D. BioSimulator, CARDIOS, EASYCHECK, YouTube overview) is not in the CV; closest CV item is R4 (TIPS).
// - Site patent list had 7 rows; CV has 16 (12 KR, 2 US, 2 PCT; 2 registered). Site merged KR 10-2022-0030019 and US 17/820,819 into one row; CV lists them as P2 (registered No. 10-2882193, Nov. 2025) and P16 (US, pending in the CV of 2026-11-20). P16 was registered as US 12,688,940 B2 in the USPTO Official Gazette of 2026-07-21 (added 2026-12-27 from the Gazette). P1 registered as No. 10-2902500 (Dec. 2025). Counts are filings (applications): P2/P16, P4/P5, P6/P7 and P10/P14 are each one invention filed twice, so pages say "patent filings", never "inventions".
// - Patent titles normalized to CV wording (P1, P12, P14, P15). P14 application number was previously unconfirmed on the site; CV gives KR 10-2023-0118582.
// - Patent sheet vs CV: the internal patent sheet records P7 (KR 10-2025-0021284) and P12 (KR 10-2024-0028201) as no longer active, while the CV lists both as pending; it also marks P1/P2 as transfer targets although the CV (and the sheet's own registration numbers) show them registered. The dataset follows the CV. Per-patent sheet workflow states were removed from this file because every exported field ships in the public bundle; the sheet itself remains the record. If the TLO confirms P7/P12 are inactive, set their status to "withdrawn": the pages filter that status out of the public list and recompute every count.
// - Inventor lists: P1 sheet omits M.Y. Yoon; P2 sheet orders Y.W. Kim before H.J. Lee; P16 sheet lists J.S. Lee, Y.W. Kim, H.J. Lee. Dataset follows the CV, except P16, whose inventors follow the USPTO Gazette (J.S. Lee, H.J. Lee, Y.W. Kim).
// - P3: CV gives KR 10-2026-0003225; the sheet row (DP-2025-1887) has no application number yet. Sheet lists co-applicants Korea Veterans Health Service and Hanyang University.
// - P4 (US 19/397,163): CV title says "system and method"; sheet's Korean title says method only. Filing date per sheet 2025-11-21.
// - R5 program: CV gives only funder + grant number, so program is left empty.
// - Education, research experience, skills, research projects, awards, fellowships and teaching are now rendered (Background and Achievements sections). Fellowships and projects are kept in CV order here; the pages sort them by end date.
// - Resume link points to /uploads/resume.pdf; md5-identical to CV_HyeongJunLee.pdf (4 pages) as of this revision. Re-copy it whenever the CV changes.
// - D9 (BESCO Winter Meeting, Seoul, 2022): the CV prints "Best Paper Award nominee" in the talk list but "Best Paper Award, BESCO, 2022" under AWARDS AND HONORS. Owner confirmed on 2026-10-12 that it was an award, so D9.format says "Best Paper Award"; the CV of 2026-11-20 prints it the same way.

/** A research appointment split into the parts the page composes prose from. */
export type Appointment = {
  role: string;
  org: string;
  /** Project or unit the appointment is attached to, as the CV words it. */
  project: string;
  /** Principal investigator, with the department the CV prints after the name. */
  pi: string;
};

/** The CV's one-line form of an appointment: "Role, Org, project (PI: …)". */
export function appointmentLine(appointment: Appointment): string {
  return `${appointment.role}, ${appointment.org}, ${appointment.project} (PI: ${appointment.pi})`;
}

export type Profile = {
  name: string;
  /** The name in Korean, shown beside the English one in the home lead and printed in the agent files' headings. */
  nameKo: string;
  role: string;
  lab: string;
  department: string;
  university: string;
  pi: string;
  /** Concurrent appointment; experience[] prints it with appointmentLine(). */
  concurrent: Appointment;
  email: string;
  links: {
    scholar: string;
    linkedin: string;
    orcid: string;
    site: string;
  };
  phdDissertation: string;
  phdCompleted: string;
  appointmentNote: string;
  /** The owner's one-line self-description, first person; swap it here in one edit. */
  tagline: string;
  /** The four fields of the practice, organ-agnostic, in display order. */
  fields: string[];
};

export type Education = {
  degree: string;
  institution: string;
  location: string;
  start: string;
  end: string;
  note?: string;
};

export type Experience = {
  role: string;
  org: string;
  location: string;
  start: string;
  end: string;
  /** Appointment lines printed under the entry heading in the CV (e.g. "Appointment: …", "Concurrent: …"). */
  notes?: string[];
  bullets: string[];
};

export type PublicationType = "journal" | "proceedings" | "under-review";
export type AuthorRole = "first" | "co-first" | "co-author";

export type Publication = {
  id: string;
  type: PublicationType;
  authors: string;
  title: string;
  /** Venue exactly as the CV prints it (proceedings include the location). */
  venue: string;
  /** Shorter venue label for chips; falls back to venue when absent. */
  venueShort?: string;
  volume?: string;
  article?: string;
  pages?: string;
  year: string;
  doi?: string;
  myRole: AuthorRole;
  status: string;
};

export type TalkCategory = "International" | "Domestic";
export type TalkRole = "presenter" | "co-author";

export type Talk = {
  id: string;
  year: string;
  category: TalkCategory;
  title: string;
  venue: string;
  location: string;
  format: string;
  role: TalkRole;
  note: string;
};

export type PatentJurisdiction = "KR" | "US" | "PCT";
/** "withdrawn" rows are kept for the record but never rendered or counted. */
export type PatentStatus = "registered" | "pending" | "withdrawn";

export type Patent = {
  id: string;
  title: string;
  jurisdiction: PatentJurisdiction;
  applicationNo: string;
  publicationUrl?: string;
  registrationNo?: string;
  registrationDate?: string;
  year: string;
  status: PatentStatus;
  inventors: string;
};

export type Project = {
  id: string;
  title: string;
  funder: string;
  program: string;
  grantNo: string;
  start: string;
  end: string;
  /** Short funder or program label for link rows ("KHIDI project 2024–2026"): an acronym the funder, program or grant number already carries. */
  short: string;
};

/**
  One case on a research results plate (the A⁺4DCT project): its calcium
  score, the multi-phase mean Pd/Pa without (`beforeFfr`) and with
  (`afterFfr`) angio enhancement, the invasive FFR it is checked against,
  and the vessel render as a WebP poster and an MP4 under public/media.
*/
export type CoronaryCase = {
  readonly calcium: number;
  readonly clinicalFfr: number;
  readonly beforeFfr: number;
  readonly afterFfr: number;
  readonly poster: string;
  readonly video: string;
  /** The same cycle on a white ground, for the light scheme's sheet plate. */
  readonly videoLight: string;
};

/** A results plate: the phase count behind each mean, the status sentence (printed as written) and the cases in calcium-score order. */
export type CoronaryResults = {
  readonly phaseCount: number;
  readonly status: string;
  readonly cases: readonly CoronaryCase[];
};

/** A figure from a published paper, shown under its project and linked full size (one link per figure). */
export type ResearchVisual = {
  /** The image the page shows (a display-sized WebP). */
  readonly src: string;
  /** The full-size original the "View full figure" link opens; src when absent. */
  readonly full?: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
  readonly caption: string;
  readonly credit?: string;
};

/** An observation that motivated the paper and a proposed follow-up, separate from its results. */
export type StudyContext = {
  measurement: ResearchVisual;
  contribution: string;
  question: string;
  proposal: ResearchVisual;
};

/**
  One research project as /research lists it: what he actually did, newest
  first, each with its outputs. Years are 'YYYY'; no `end` means ongoing
  (printed "YYYY –"). Output arrays hold ids from publications, patents,
  projects and talks below; lib/schema.ts throws at build when an id is
  missing. A summary may carry {tokens} for numbers that live in the data
  manifests (the PINO, image and pulse manifests, cfdReference, awards);
  lib/schema.ts fills them and throws on an unknown token, so no number is
  typed here twice.
  A title is a noun phrase with no status label ("(ongoing)", "(published)"):
  the years and the outputs line carry the status.
*/
export type ResearchProject = {
  id: string;
  title: string;
  shortTitle?: string;
  context?: StudyContext;
  start: string;
  end?: string;
  summary: string;
  readonly figure?: ResearchVisual;
  readonly results?: CoronaryResults;
  pubs?: string[];
  patents?: string[];
  projects?: string[];
  talks?: string[];
  demo?: "flow" | "image" | "pulse";
};

export type Award = {
  title: string;
  org: string;
  year: string;
  /** Human-readable qualifier shown after the organisation. */
  note?: string;
  /** Publication id the award was given for; the pages link it to the matching publication. */
  forPublication?: string;
};

export type Fellowship = {
  title: string;
  org: string;
  period: string;
};

export type Teaching = {
  role: string;
  org: string;
  period: string;
};

export type Skills = {
  computational: string[];
  ml: string[];
  data: string[];
  languages: string[];
};

/** Work, in display order. The profile and CV use the same fields in running text. */
export const researchFields = [
  {
    name: "Computational Hemodynamics",
    href: "/research/#ct4d",
    row: "Can CT predict what a coronary pressure wire measures?",
  },
  {
    name: "Physics-Informed Machine Learning",
    href: "/research/#pino",
    row: "My neural operator maps vessel geometry to 3D flow fields in seconds.",
  },
  {
    name: "Wearable Biosensing",
    href: "/research/#viscosity",
    row: "Why model each patient’s arteries in detail, then assume one blood viscosity for everyone?",
  },
  {
    name: "Medical Device Engineering",
    href: "/cv/#P6",
    row: "I co-invented a device for estimating blood viscosity from wearable PPG.",
  },
];

/**
  The footer's one line, per page (owner request 2026-12-27): an invitation that fits the page, above the
  same large address. It asks for a question, an experiment or a role, never for patient data. The pages,
  their markdown twins and llms.txt read it through lib/schema.ts.
*/
export const invitations = {
  home: "Have a clinical question a flow model or a wearable sensor could answer? One line is enough to start.",
  research: "Would you test a flow model against a pressure wire, or a wearable sensor against a viscometer? Send me the experiment.",
  cv: "I am open to postdoctoral and R&D roles. Requests for my papers are welcome.",
  other: "Open to collaboration, positions and paper requests.",
} as const;
export type InvitationPage = keyof typeof invitations;

export const profile: Profile = {
  name: "Hyeong Jun Lee",
  // Hangul spelling set on 2026-10-19; the owner may correct it here in one edit.
  nameKo: "이형준",
  role: "Postdoctoral Researcher",
  lab: "Multiscale Fluid Dynamics Lab",
  department: "School of Mechanical Engineering",
  university: "Yonsei University",
  pi: "Prof. Joon Sang Lee",
  // Owner, 2026-11-16: the employment record says only "연구원"; as a post-Ph.D. research post it reads "Postdoctoral Researcher" in English.
  concurrent: {
    role: "Postdoctoral Researcher",
    org: "Yonsei University Health System",
    project: "4D CT-FFR project",
    pi: "Prof. Jung-Sun Kim, Department of Internal Medicine, College of Medicine",
  },
  email: "hjunlee96@gmail.com",
  links: {
    scholar: "https://scholar.google.com/citations?user=1NxM3T0AAAAJ&hl=en",
    linkedin: "https://www.linkedin.com/in/hyeongjunlee/",
    orcid: "https://orcid.org/0009-0001-5691-3787",
    site: "https://hyeongjunlee.me",
  },
  phdDissertation: "Patient-Specific Computational Hemodynamics: Flow Field Analysis for Cardiovascular Assessment",
  phdCompleted: "Aug. 2026",
  appointmentNote:
    "Technical Research Personnel (alternative military service, through Aug. 2027), Engineering Research Institute, Yonsei University",
  // Chosen by the owner on 2026-12-20.
  tagline: "I build computational models and medical devices to solve clinical problems.",
  fields: researchFields.map(({ name }) => name.toLowerCase()),
};

/**
  Reference CFD solve for the PINO demo, as the owner reported it on
  2026-10-16: a measured upper bound, up to 2 100 s (35 min) on 64 CPU
  cores. Pages print it beside the measured PINO inference time; they never
  convert it to hours, extrapolate it to fewer cores, or state a speed-up
  factor larger than "about 1,000×".
  public/data/pino/manifest.json mirrors these values under
  timing.cfd.reference_pipeline; lib/schema.ts fails the build if they drift.
*/
export const cfdReference = {
  wall_time_max_s: 2100,
  cpu_cores: 64,
  source: "owner, 2026-10-16",
  note: "upper bound for the lab's CFD pipeline on the reference cluster; this case's own run time was not logged",
} as const;

export const education: Education[] = [
  {
    degree: "Ph.D. in Mechanical Engineering (Integrated M.S.–Ph.D. Program)",
    institution: "Yonsei University",
    location: "Seoul, Republic of Korea",
    start: "Mar. 2020",
    end: "Aug. 2026",
    note:
      'Dissertation: "Patient-Specific Computational Hemodynamics: Flow Field Analysis for Cardiovascular Assessment"; Advisor: Prof. Joon Sang Lee',
  },
  {
    degree: "B.Eng. in Mechanical Engineering",
    institution: "Pusan National University",
    location: "Busan, Republic of Korea",
    start: "Mar. 2016",
    end: "Feb. 2020",
  },
];

export const experience: Experience[] = [
  {
    role: "Postdoctoral Researcher, Multiscale Fluid Dynamics Lab (PI: Prof. Joon Sang Lee)",
    org: "Yonsei University",
    location: "Seoul, Republic of Korea",
    start: "Sep. 2026",
    end: "Present",
    notes: [`Appointment: ${profile.appointmentNote}`],
    bullets: [
      "Physics-informed neural operators for real-time, patient-specific prediction of coronary flow fields (journal manuscript in preparation).",
      "A deep learning ensemble predicts IV fluid bolus administration from smartwatch PPG spectrograms [M1]. Other wearable models estimate blood pressure, viscosity and hydration.",
      "Dynamic 4D CT-FFR and 4D flow-based coronary risk assessment in government-funded projects (KHIDI, NRF).",
    ],
  },
  // Owner, 2026-11-20: the Health System post is a main appointment and gets its own row. The October CV lists it as
  // "Concurrent" under the Sep. 2026 appointment, which is where the start date comes from; the owner has not given another.
  {
    role: `${profile.concurrent.role}, ${profile.concurrent.project} (PI: ${profile.concurrent.pi})`,
    org: profile.concurrent.org,
    location: "Seoul, Republic of Korea",
    start: "Sep. 2026",
    end: "Present",
    notes: ["Concurrent with the Yonsei University appointment."],
    bullets: [],
  },
  {
    role: "Graduate Research Assistant, Multiscale Fluid Dynamics Lab (Advisor: Prof. Joon Sang Lee)",
    org: "Yonsei University",
    location: "Seoul, Republic of Korea",
    start: "Mar. 2020",
    end: "Aug. 2026",
    bullets: [
      "Coronary CT-FFR: built image-based, patient-specific CFD pipelines (incl. lattice Boltzmann method) and a gray-zone FFR prediction algorithm combining hemodynamic features, synthetic vessel models and biometric data [J4].",
      "Physics-informed neural operators: developed a PINO surrogate (PointNet++ branch, Fourier-feature trunk, Navier–Stokes residual regularization) that predicts 3D coronary pressure and velocity fields on unseen geometries in seconds [C1].",
      "Dynamic 4D CT-FFR: CFD and FFR analysis on diffusion-synthesized full-cycle 4D coronary CT (from two acquired phases), turning the synthesized sequence into time-resolved FFR [J1, C2].",
      "Wearable hemodynamics: designed a physics-constrained CNN-LSTM with a Carreau–Yasuda prior to estimate patient-specific non-Newtonian blood viscosity from wearable PPG [J2].",
      "Cardiac device hemodynamics: CFD-based optimization of a tricuspid regurgitation membrane device [J3].",
    ],
  },
  {
    role: "Research Intern",
    org: "E8 (E8IGHT Co., Ltd.)",
    location: "Seoul, Republic of Korea",
    start: "Jan. 2021",
    end: "Jun. 2021",
    bullets: ["Performed lattice Boltzmann method (LBM)-based computational fluid dynamics simulations."],
  },
];

export const publications: Publication[] = [
  {
    id: "J1",
    type: "journal",
    authors: "T.H. Han†, Y.W. Kim, H.J. Lee, J.S. Kim, S.G. Lee, D.H. Yang, H.M. Oh, D.S. Kim, S.Y. Shin, S. Song, J.S. Lee*",
    title: "Synthesis of coronary 4D CT image by denoising diffusion probabilistic model",
    venue: "Computer Methods and Programs in Biomedicine",
    volume: "282",
    article: "109382",
    year: "2026",
    doi: "10.1016/j.cmpb.2026.109382",
    myRole: "co-author",
    status: "Published",
  },
  {
    id: "J2",
    type: "journal",
    authors: "H.J. Lee†, Y.W. Kim, S.Y. Shin, S.L. Lee, C.H. Kim, K.S. Chung*, J.S. Lee*",
    title: "A Physics-Integrated Deep Learning Approach for Patient-Specific Non-Newtonian Blood Viscosity Assessment using PPG",
    venue: "Computer Methods and Programs in Biomedicine",
    volume: "265",
    article: "108740",
    year: "2025",
    doi: "10.1016/j.cmpb.2025.108740",
    myRole: "first",
    status: "Published",
  },
  {
    id: "J3",
    type: "journal",
    authors: "Y.W. Kim†, H.J. Lee, S.J. Jung, J.H. Kim*, J.S. Lee*",
    title: "Optimization of tricuspid membrane mechanism for effectiveness and leaflet longevity through hemodynamic analysis",
    venue: "Engineering Applications of Computational Fluid Mechanics",
    // CV: vol. 16, no. 1 (issue folded into volume; no article ID).
    volume: "16(1)",
    pages: "1587–1600",
    year: "2022",
    doi: "10.1080/19942060.2022.2104929",
    myRole: "co-author",
    status: "Published",
  },
  {
    id: "J4",
    type: "journal",
    authors: "H.J. Lee†, Y.W. Kim†, J.H. Kim, Y.J. Lee, J.S. Moon, P. Jeong, J.H. Jeong, J.S. Kim*, J.S. Lee*",
    title: "Optimization of FFR prediction algorithm for gray zone by hemodynamic features with synthetic model and biometric data",
    venue: "Computer Methods and Programs in Biomedicine",
    volume: "220",
    article: "106827",
    year: "2022",
    doi: "10.1016/j.cmpb.2022.106827",
    myRole: "co-first",
    status: "Published",
  },
  {
    // CV section heading: "Manuscript Under Revision".
    id: "M1",
    type: "under-review",
    authors: "H.J. Lee†, J. Myung, J.Y. Hong*, J.S. Lee*",
    title:
      "Multi-Model Deep-Learning Ensemble for Predicting 24-Hour Fluid Bolus Administration from Continuous Photoplethysmography Spectrogram Analysis",
    venue: "Engineering Applications of Artificial Intelligence",
    venueShort: "EAAI",
    year: "",
    myRole: "first",
    status: "First revision under review",
  },
  {
    id: "C1",
    type: "proceedings",
    authors: "H.J. Lee†, T.H. Han, J.S. Kim, S.G. Lee, J.S. Lee*",
    title: "Patient-Specific Coronary Flow Field Prediction Using Physics-Informed Neural Operators",
    venue: "Proc. ASME 2026 Design of Medical Devices Conference (DMD2026), Minneapolis, MN, USA",
    venueShort: "Proc. ASME 2026 Design of Medical Devices Conference (DMD2026)",
    article: "V001T02A010",
    year: "2026",
    doi: "10.1115/DMD2026-1091",
    myRole: "first",
    status: "Published (proceedings)",
  },
  {
    id: "C2",
    type: "proceedings",
    authors: "T.H. Han†, Y.W. Kim, H.J. Lee, J.S. Kim, S.G. Lee, D.H. Yang, H.M. Oh, J.S. Lee*",
    title: "Deriving Dynamic Fractional Flow Reserve From 4D Coronary CT Synthesized by a Diffusion Model",
    venue: "Proc. ASME 2026 Design of Medical Devices Conference (DMD2026), Minneapolis, MN, USA",
    venueShort: "Proc. ASME 2026 Design of Medical Devices Conference (DMD2026)",
    article: "V001T02A011",
    year: "2026",
    doi: "10.1115/DMD2026-1092",
    myRole: "co-author",
    status: "Published (proceedings)",
  },
];

export const talks: Talk[] = [
  {
    id: "I1",
    year: "2026",
    category: "International",
    title: "Patient-Specific Coronary Flow Field Prediction Using Physics-Informed Neural Operators",
    venue: "ASME Design of Medical Devices Conference (DMD2026)",
    location: "Minneapolis, MN, USA",
    format: "poster",
    role: "presenter",
    note: "H.J. Lee et al.",
  },
  {
    id: "I2",
    year: "2026",
    category: "International",
    title: "Dynamic Fractional Flow Reserve from 4D Coronary CT Synthesized by a Diffusion Model",
    venue: "ASME Design of Medical Devices Conference (DMD2026)",
    location: "Minneapolis, MN, USA",
    format: "poster",
    role: "co-author",
    note: "T.H. Han et al. (incl. H.J. Lee)",
  },
  {
    id: "I3",
    year: "2025",
    category: "International",
    title: "Patient-Specific Coronary Flow Field Prediction Using Physics-Informed Neural Operators",
    venue: "18th Asian Congress of Fluid Mechanics (ACFM)",
    location: "Seoul, Korea",
    format: "oral",
    role: "presenter",
    note: "H.J. Lee et al.",
  },
  {
    id: "I4",
    year: "2024",
    category: "International",
    title: "AI-based Hemorheology Prediction with Patient-Specific Biometric Boundary Conditions",
    venue: "26th International Congress of Theoretical and Applied Mechanics (ICTAM)",
    location: "Daegu, Korea",
    format: "short oral & poster",
    role: "presenter",
    note: "H.J. Lee et al.",
  },
  {
    id: "I5",
    year: "2022",
    category: "International",
    title: "Optimization of Artificial Intelligence Algorithms for FFR Prediction in Gray Zone",
    venue: "10th International Conference of Manufacturing Technology Engineers (ICMTE)",
    location: "Gyeonggi-do, Korea",
    format: "oral",
    role: "presenter",
    note: "H.J. Lee, J.S. Lee",
  },
  {
    id: "I6",
    year: "2021",
    category: "International",
    title:
      "Estimating CFD-based CT FFR using lattice Boltzmann method – 3D geometry auto segmentation and novel patient-specific computation",
    venue: "ESCHM-ISCH-ISB 2021",
    location: "Fukuoka, Japan",
    format: "oral",
    role: "presenter",
    note: "H.J. Lee et al.",
  },
  {
    id: "D1",
    year: "2025",
    category: "Domestic",
    title: "A Physics-Integrated Deep Learning Approach for Patient-Specific Non-Newtonian Blood Viscosity Assessment using PPG",
    venue: "Biomedical Engineering Society for Circulation (BESCO) Summer Meeting",
    location: "Gwangmyeong",
    format: "poster",
    role: "presenter",
    note: "H.J. Lee et al.",
  },
  {
    id: "D2",
    year: "2025",
    category: "Domestic",
    title: "Time-resolved Coronary Flow Visualization from Single-phase CT",
    venue: "Biomedical Engineering Society for Circulation (BESCO) Summer Meeting",
    location: "Gwangmyeong",
    format: "poster",
    role: "co-author",
    note: "T.H. Han et al. (incl. H.J. Lee)",
  },
  {
    id: "D3",
    year: "2024",
    category: "Domestic",
    title: "Arterial Blood Pressure and Blood Viscosity Estimation from AI-based PPG Analysis",
    venue: "Biomedical Engineering Society for Circulation (BESCO) Winter Meeting",
    location: "Seongnam",
    format: "poster",
    role: "co-author",
    note: "D.Y. Lee et al. (incl. H.J. Lee)",
  },
  {
    id: "D4",
    year: "2024",
    category: "Domestic",
    title: "FFR Prediction with Quantum Machine Learning: Accurate and Non-invasive Diagnosis with Limited Features",
    venue: "Biomedical Engineering Society for Circulation (BESCO) Winter Meeting",
    location: "Seongnam",
    format: "poster",
    role: "co-author",
    note: "S.W. Kwon et al. (incl. H.J. Lee)",
  },
  {
    id: "D5",
    year: "2024",
    category: "Domestic",
    title: "Blood viscosity estimation from wearable device using AI-based PPG analysis",
    venue: "Biomedical Engineering Society for Circulation (BESCO) Summer Meeting",
    location: "Daejeon",
    format: "poster",
    role: "co-author",
    note: "D.Y. Lee et al. (incl. H.J. Lee)",
  },
  {
    id: "D6",
    year: "2024",
    category: "Domestic",
    title: "Carved membrane design for tricuspid valve regurgitation treatment",
    venue: "Biomedical Engineering Society for Circulation (BESCO) Summer Meeting",
    location: "Daejeon",
    format: "poster",
    role: "co-author",
    note: "S.E. Kim et al. (incl. H.J. Lee)",
  },
  {
    id: "D7",
    year: "2023",
    category: "Domestic",
    title: "Unlocking Predictive Health Outcomes with Biometric Data",
    venue: "Korean Society of Mechanical Engineers (KSME) Conference",
    location: "Songdo",
    format: "oral",
    role: "presenter",
    note: "H.J. Lee, J.S. Lee",
  },
  {
    id: "D8",
    year: "2023",
    category: "Domestic",
    title: "Modeling Coronary Artery Hemodynamics: Exploring DCNN Surrogate Models in Preliminary Research",
    venue: "Biomedical Engineering Society for Circulation (BESCO) Summer Meeting",
    location: "Daegu",
    format: "oral",
    role: "presenter",
    note: "H.J. Lee et al.",
  },
  {
    id: "D9",
    year: "2022",
    category: "Domestic",
    title: "Artificial Intelligence Algorithms for FFR Prediction in Gray Zone by Single-view Angiography",
    venue: "Biomedical Engineering Society for Circulation (BESCO) Winter Meeting",
    location: "Seoul",
    format: "short oral & poster; Best Paper Award",
    role: "presenter",
    note: "H.J. Lee et al.",
  },
  {
    id: "D10",
    year: "2021",
    category: "Domestic",
    title:
      "Autonomous Cardiovascular Hemodynamics Analysis using Patient-Specific CFD Simulation with Unsupervised Learning-based Coronary Artery Segmentation",
    venue: "Biomedical Engineering Society for Circulation (BESCO) Summer Meeting",
    location: "Seoul",
    format: "oral",
    role: "co-author",
    note: "J.H. Kim et al. (incl. H.J. Lee)",
  },
];

export const patents: Patent[] = [
  {
    id: "P1",
    title: "AI-based noninvasive urodynamics test method and apparatus",
    jurisdiction: "KR",
    applicationNo: "10-2022-0085583",
    registrationNo: "10-2902500",
    registrationDate: "Dec. 2025",
    year: "2022",
    status: "registered",
    inventors: "J.S. Lee, M.Y. Yoon, S.C. Ko, H.J. Lee",
  },
  {
    id: "P2",
    title: "Optimization system and method of AI algorithm for prediction coronary artery lesions based on FFR",
    jurisdiction: "KR",
    applicationNo: "10-2022-0030019",
    registrationNo: "10-2882193",
    registrationDate: "Nov. 2025",
    year: "2022",
    status: "registered",
    inventors: "J.S. Lee, H.J. Lee, Y.W. Kim",
  },
  {
    id: "P3",
    title: "Patient-specific coronary flow prediction method based on physics-informed neural operators",
    jurisdiction: "KR",
    applicationNo: "10-2026-0003225",
    year: "2026",
    status: "pending",
    inventors: "J.S. Lee, J.S. Kim, H.J. Lee, S.G. Lee",
  },
  {
    id: "P4",
    title: "Deep learning-based multiphase coronary CT interpolation system and method",
    jurisdiction: "US",
    applicationNo: "19/397,163",
    year: "2025",
    status: "pending",
    inventors: "J.S. Lee, J.S. Kim, S.G. Lee, J.H. Kim, Y.W. Kim, H.J. Lee",
  },
  {
    id: "P5",
    title: "Deep learning-based multiphase coronary CT interpolation system and method",
    jurisdiction: "KR",
    applicationNo: "10-2025-0149607",
    year: "2025",
    status: "pending",
    inventors: "J.S. Lee, J.S. Kim, S.G. Lee, J.H. Kim, Y.W. Kim, H.J. Lee",
  },
  {
    id: "P6",
    title: "Device and method for predicting viscosity using AI in a viscosity prediction system",
    jurisdiction: "PCT",
    applicationNo: "PCT/KR2025/002462",
    publicationUrl: "https://patents.google.com/patent/WO2025178392A1/en",
    year: "2025",
    status: "pending",
    inventors: "J.S. Lee, H.J. Lee",
  },
  {
    // Status per CV; the internal sheet disagrees (see header note). Set to "withdrawn" once confirmed.
    id: "P7",
    title: "Device and method for predicting viscosity using AI in a viscosity prediction system",
    jurisdiction: "KR",
    applicationNo: "10-2025-0021284",
    year: "2025",
    status: "pending",
    inventors: "J.S. Lee, H.J. Lee",
  },
  {
    id: "P8",
    title: "Deep learning-based multiphase coronary CT interpolation method",
    jurisdiction: "KR",
    applicationNo: "10-2024-0168733",
    year: "2024",
    status: "pending",
    inventors: "J.S. Lee, J.S. Kim, S.G. Lee, J.H. Kim, Y.W. Kim, H.J. Lee",
  },
  {
    id: "P9",
    title: "Method for predicting blood glucose and diabetes using PPG signals and biometric information",
    jurisdiction: "KR",
    applicationNo: "10-2024-0147541",
    year: "2024",
    status: "pending",
    inventors: "J.S. Lee, H.J. Lee",
  },
  {
    id: "P10",
    title: "Wearable device for monitoring glaucoma suspect and method for monitoring glaucoma suspect",
    jurisdiction: "PCT",
    applicationNo: "PCT/KR2024/012365",
    year: "2024",
    status: "pending",
    inventors: "J.S. Lee, W.R. Choi, H.J. Lee",
  },
  {
    id: "P11",
    title: "Non-Newtonian fluid viscosity modeling of patient blood using wearable device-based PPG and biometric information",
    jurisdiction: "KR",
    applicationNo: "10-2024-0026709",
    year: "2024",
    status: "pending",
    inventors: "J.S. Lee, H.J. Lee",
  },
  {
    // Status per CV; the internal sheet disagrees (see header note). Set to "withdrawn" once confirmed.
    id: "P12",
    title: "Systolic and diastolic viscosity prediction algorithm using wearable device-based PPG and biometric information",
    jurisdiction: "KR",
    applicationNo: "10-2024-0028201",
    year: "2024",
    status: "pending",
    inventors: "J.S. Lee, H.J. Lee",
  },
  {
    id: "P13",
    title: "Glucose and diabetes prediction algorithm using wearable device-based PPG and biometric information",
    jurisdiction: "KR",
    applicationNo: "10-2023-0144347",
    year: "2023",
    status: "pending",
    inventors: "J.S. Lee, H.J. Lee",
  },
  {
    id: "P14",
    title: "Wearable device for monitoring glaucoma suspect and method for monitoring glaucoma suspect",
    jurisdiction: "KR",
    applicationNo: "10-2023-0118582",
    year: "2023",
    status: "pending",
    inventors: "J.S. Lee, W.R. Choi, H.J. Lee",
  },
  {
    id: "P15",
    title: "Glaucoma diagnosis method and system based on contactless biosignals",
    jurisdiction: "KR",
    applicationNo: "10-2023-0078883",
    year: "2023",
    status: "pending",
    inventors: "J.S. Lee, H.J. Lee",
  },
  {
    // Same invention as P2 (US filing claiming the KR priority 10-2022-0030019), so it is one filing of
    // that invention, not a separate invention. Registered as US 12,688,940 B2, Official Gazette of
    // 2026-07-21; inventors per the Gazette: Joon Sang Lee, Hyeong Jun Lee, Young Woo Kim (the CV of
    // 2026-11-20 still printed "pending" and two inventors; the Gazette is the record for both).
    id: "P16",
    title: "Optimization system and method of AI algorithm for prediction coronary artery lesions based on FFR",
    jurisdiction: "US",
    applicationNo: "17/820,819",
    publicationUrl: "https://patentsgazette.uspto.gov/week29/OG/html/1548-3/US12688940-20260721.html",
    registrationNo: "12,688,940",
    registrationDate: "Jul. 2026",
    year: "2022",
    status: "registered",
    inventors: "J.S. Lee, H.J. Lee, Y.W. Kim",
  },
];

/** His role on every funded project (R1-R7), from the CV heading "RESEARCH PROJECTS (PARTICIPATING RESEARCHER)". The page heading, cv.md, llms*.txt and cv.json all read this one constant. */
export const projectRole = "participating researcher";

export const projects: Project[] = [
  {
    id: "R1",
    title: "Real-Time Precision Medicine Platform Based on Smart Hemodynamic Indices",
    funder: "National Research Foundation of Korea (NRF)",
    program: "Leading Research Center Program",
    grantNo: "NRF-2022R1A5A1022977",
    start: "Jun. 2022",
    end: "Feb. 2029",
    short: "NRF",
  },
  {
    id: "R2",
    title: "4D Coronary Flow Visualization from CT in Real Time (4D CT-FFR)",
    funder: "Ministry of Health and Welfare / KHIDI",
    program: "Clinical-Needs Translational Research",
    grantNo: "RS-2024-00406717",
    start: "Apr. 2024",
    end: "Dec. 2027", // extended through 2027 (owner, 2026-11-20)
    short: "KHIDI",
  },
  {
    id: "R3",
    title:
      "4D Flow-Based Diagnostic Device for Dynamic Risk Assessment of Anomalous Origin of the Coronary Artery in Children and Adolescents",
    funder: "Ministry of Health and Welfare / KHIDI",
    program: "Pediatric Disease R&D Program",
    grantNo: "RS-2025-02263580",
    start: "Apr. 2025",
    end: "Dec. 2028",
    short: "KHIDI",
  },
  {
    id: "R4",
    title: "Patient-Specific Coronary Artery Disease Risk Analysis Software",
    funder: "Ministry of SMEs and Startups",
    program: "Startup Growth Technology Development Program (TIPS)",
    grantNo: "RS-2024-00441761",
    start: "Jul. 2024",
    end: "Jun. 2026",
    short: "TIPS",
  },
  {
    id: "R5",
    title: "Patient-Specific Implantable Device for Tricuspid Regurgitation Using 3D Heart Printing and 4D-CFD Simulation",
    funder: "Ministry of Health and Welfare / Korea Medical Device Development Fund",
    program: "",
    grantNo: "KMDF_PR_20200901_0104",
    start: "Sep. 2020",
    end: "Dec. 2025",
    short: "KMDF",
  },
  {
    id: "R6",
    title: "Variable Negative-Pressure Tunnel for Respiratory Infection Control",
    funder: "Ministry of Health and Welfare / KHIDI",
    program: "Infectious Disease Medical Safety Technology Program",
    grantNo: "HG22C0001",
    start: "Apr. 2022",
    end: "Dec. 2024",
    short: "KHIDI",
  },
  {
    id: "R7",
    title: "High-Speed Point-of-Care FFR Simulator for Cardiovascular Diagnosis and Treatment",
    funder: "NRF",
    program: "Bio & Medical Technology Development Program",
    grantNo: "2017M3A9E907337122",
    start: "Feb. 2020",
    end: "May 2022",
    short: "NRF",
  },
];

/*
  A⁺4DCT results, from the summary table of the source deck (the 2026-12-05
  conference deck; website_assets/a4dct/provenance.json, private, names the
  deck and maps each render to its slide): the reported 10-phase mean Pd/Pa
  without and with angio enhancement and the invasive FFR, read from the
  table's own cells, two decimals as reported. Nothing is digitized from
  screenshots. A case is phaseCase(calcium score, invasive FFR, 4DCT,
  A⁺4DCT).
*/
function phaseCase(calcium: number, clinicalFfr: number, beforeFfr: number, afterFfr: number): CoronaryCase {
  const stem = '/media/a4dct/calcium-' + String(calcium).replace('.', '-');
  return { calcium, clinicalFfr, beforeFfr, afterFfr, poster: stem + '.webp', video: stem + '.mp4', videoLight: stem + '-light.mp4' };
}

export const a4dctResults: CoronaryResults = {
  phaseCount: 10,
  status: "These exploratory results are unpublished and await independent validation.",
  cases: [
    phaseCase(99.5, 0.87, 0.86, 0.89),
    phaseCase(253, 0.70, 0.77, 0.78),
    phaseCase(324, 0.95, 0.93, 0.95),
    phaseCase(612.7, 0.80, 0.42, 0.80),
    phaseCase(831.3, 0.80, 0.87, 0.91),
    phaseCase(855, 0.86, 0.80, 0.86),
    phaseCase(926, 0.82, 0.58, 0.81),
    phaseCase(1278, 0.91, 0.51, 0.81),
    phaseCase(1787, 0.86, 0.64, 0.89),
  ],
};

// Reading the Pulse Wave, BESCO 2026, slides 14 and 31. The simulation used a fixed viscosity.
const fixedViscosity = "3.5 cP";
const viscosityContext: StudyContext = {
  measurement: {
    src: "/media/besco/viscosity-measurements.webp",
    width: 2400,
    height: 1053,
    alt: "Blood viscosity curves measured across shear rates. The dashed line marks the fixed value used in the simulation. Each dot on the right represents one adult.",
    caption: `At a shear rate of 150 s⁻¹, 77 of 78 adults in our study had blood viscosity above ${fixedViscosity}. The median was 4.3 cP.`,
    credit: `${profile.name}, Reading the Pulse Wave, BESCO 2026, slide 14.`,
  },
  contribution: "I designed a model that uses pulse signals from a smart ring and biometric data to estimate each person’s viscosity curve.",
  question: "How would the predicted flow change if we used the patient’s own viscosity curve?",
  proposal: {
    src: "/media/besco/proposed-flow-study.webp",
    width: 2400,
    height: 1062,
    alt: "Proposed study linking a smart ring pulse recording to a viscosity curve and a coronary flow simulation.",
    caption: `The proposed study would use each patient’s estimated curve. The simulation shown here still uses a fixed viscosity of ${fixedViscosity}.`,
    credit: `${profile.name}, BESCO 2026, slide 31. Ring image from eMedi Healthcare (VITAL RING). Coronary rendering from Han, Kim, Lee et al., CMPB 2026.`,
  },
};

// Projects are sorted by start year in schema.ts, then by demo and source order.
export const researchProjects: ResearchProject[] = [
  {
    id: "a4dct",
    shortTitle: "A⁺4DCT",
    title: "A⁺4DCT: angio-enhanced dynamic CT",
    start: "2026",
    summary:
      "In {a4dct.closer} of {a4dct.total} exploratory cases, correcting the vessel outline using angiography brought the mean pressure ratio closer to invasive fractional flow reserve (FFR). {a4dct.remainder}",
    results: a4dctResults,
  },
  {
    id: "anomalous-origin",
    title: "4D flow in anomalous coronary origin",
    start: "2025",
    end: "2028",
    summary:
      "4D flow supports risk assessment in children and adolescents with anomalous coronary anatomy.",
    projects: ["R3"],
  },
  {
    id: "pino",
    shortTitle: "Neural operator",
    title: "Neural operator for patient-specific coronary flow",
    start: "2024",
    summary:
      "I trained a neural operator to predict pressure and velocity from vessel shape. The artery shown here was left out of training.",
    pubs: ["C1"],
    patents: ["P3"],
    talks: ["I1", "I3", "D8"],
    demo: "flow",
  },
  {
    id: "ct4d",
    shortTitle: "4D CT",
    title: "Diffusion-synthesized 4D CT for FFR",
    start: "2024",
    end: "2027",
    summary:
      "Only {image.acquired} of these {image.phases} phases came from CT. A diffusion model generated the other {image.synthesized}. I used CFD to track how FFR changed over one heartbeat.",
    pubs: ["J1", "C2"],
    patents: ["P4", "P5", "P8"],
    projects: ["R2"],
    talks: ["I2", "D2"],
    demo: "image",
  },
  {
    id: "bolus",
    shortTitle: "Fluid bolus",
    title: "Fluid-bolus prediction from smartwatch PPG",
    start: "2024",
    summary:
      "Can a smartwatch pulse signal predict who will receive an IV fluid bolus within 24 hours of arrival in the emergency department? The model achieved an AUC of {pulse.tempAuc} in a later cohort of {pulse.tempN} patients at the same hospital.",
    pubs: ["M1"],
    demo: "pulse",
  },
  {
    id: "cad-software",
    title: "CT-based coronary risk assessment",
    start: "2024",
    end: "2026",
    summary: "Patient-specific CT informs software for hemodynamic risk assessment.",
    projects: ["R4"],
  },
  {
    id: "viscosity",
    shortTitle: "Blood viscosity",
    title: "Blood viscosity from wearable PPG",
    start: "2023",
    end: "2025",
    summary:
      `The shape of the artery in our simulation came from a patient’s CT scan. For blood viscosity, we assumed a fixed value of ${fixedViscosity}.`,
    context: viscosityContext,
    figure: {
      src: "/media/papers/extracted/viscosity-parity.svg",
      full: "/media/papers/extracted/viscosity-parity.svg",
      width: 1600,
      height: 800,
      alt: "Estimated and measured blood viscosity on logarithmic axes. The diagonal marks perfect agreement.",
      caption: "Each dot pairs a laboratory measurement with the model’s estimate for the same person at the same shear rate.",
    },
    pubs: ["J2"],
    patents: ["P6", "P7", "P11", "P12"],
    talks: ["D1", "I4", "D3", "D5"],
  },
  {
    id: "wearable-screening",
    title: "Wearable and contactless screening",
    start: "2023",
    end: "2024",
    summary:
      "Biosignal models estimate glucose and diabetes risk and flag glaucoma suspects.",
    patents: ["P9", "P13", "P10", "P14", "P15"],
    talks: ["D7"],
  },
  {
    id: "platform",
    title: "Hemodynamic indices for precision medicine",
    start: "2022",
    end: "2029",
    summary:
      "An NRF research center studies hemodynamic indices for real-time precision medicine.",
    projects: ["R1"],
  },
  {
    id: "tunnel",
    title: "Negative-pressure infection control",
    start: "2022",
    end: "2024",
    summary: "A variable negative-pressure tunnel is developed for respiratory infection control.",
    projects: ["R6"],
  },
  {
    id: "urodynamics",
    title: "Non-invasive urodynamics",
    start: "2022",
    end: "2022",
    summary: "A registered patent covers an AI-based testing method and apparatus.",
    patents: ["P1"],
  },
  {
    id: "gray-zone",
    shortTitle: "Gray-zone FFR",
    title: "FFR prediction in the gray zone",
    start: "2020",
    end: "2022",
    summary:
      "We tested eight algorithms for predicting FFR. A random forest performed best before tuning. After tuning, a multilayer perceptron was the most accurate in the gray zone.",
    figure: {
      src: "/media/papers/extracted/ffr-parity.svg",
      full: "/media/papers/extracted/ffr-parity.svg",
      width: 1600,
      height: 800,
      alt: "Predicted against invasive FFR for the test patients, with the points lying along the diagonal through the shaded gray zone.",
      caption: "Each dot compares a patient’s predicted FFR with the pressure wire measurement. The shaded band marks the gray zone.",
    },
    pubs: ["J4"],
    patents: ["P2", "P16"],
    talks: ["I5", "D9", "D4"],
  },
  {
    id: "lbm-ctffr",
    title: "CT-FFR with the lattice Boltzmann method",
    start: "2020",
    end: "2022",
    summary:
      "A lattice Boltzmann solver models patient-specific coronary flow from CT.",
    talks: ["I6", "D10"],
  },
  {
    id: "ffr-simulator",
    title: "Point-of-care FFR simulation",
    start: "2020",
    end: "2022",
    summary: "The project develops a fast FFR simulator for diagnosis and treatment.",
    projects: ["R7"],
  },
  {
    id: "tricuspid",
    shortTitle: "Tricuspid valve",
    title: "Tricuspid regurgitation membrane device",
    start: "2020",
    end: "2025",
    summary:
      "In our simulations, larger membranes reduced backflow but also increased flow disturbances associated with leaflet thickening.",
    figure: {
      src: "/media/papers/extracted/tricuspid-000.webp",
      full: "/media/papers/extracted/tricuspid-000.png",
      width: 1600,
      height: 672,
      alt: "Published diagram of hemodynamic analysis balancing treatment effect and leaflet thickening risk to optimize a tricuspid membrane.",
      caption: "The paper weighs treatment effect against leaflet thickening risk to optimize the membrane.",
    },
    pubs: ["J3"],
    projects: ["R5"],
    talks: ["D6"],
  },
];

export const awards: Award[] = [
  {
    title: "Merit Academic Paper Award",
    org: "School of Mechanical Engineering, Yonsei University",
    year: "2026",
    // CV: "(for [J2])".
    note: "for the 2025 CMPB paper on PPG-based non-Newtonian blood viscosity assessment",
    forPublication: "J2",
  },
  {
    title: "Best Paper Award",
    org: "Biomedical Engineering Society for Circulation (BESCO)",
    year: "2022",
  },
  {
    title: "Merit Academic Paper Award",
    org: "Yonsei University",
    year: "2022",
  },
  {
    title: "Best Paper Award",
    org: "School of Mechanical Engineering, Yonsei University",
    year: "2022",
  },
];

export const fellowships: Fellowship[] = [
  {
    title: "BK21 FOUR Graduate Research Scholarship (7 semesters)",
    org: "Ministry of Education / NRF",
    period: "2022 – 2025",
  },
  {
    title: "BK21 PLUS Scholarship",
    org: "Ministry of Education / NRF",
    period: "2020 – 2021",
  },
  {
    title: "Academic Research Fellowship (ARF)",
    org: "Yonsei University",
    period: "2021",
  },
];

export const teaching: Teaching[] = [
  {
    role: "Teaching Assistant",
    org: "School of Mechanical Engineering, Yonsei University",
    period: "Mar. 2020 – Dec. 2020",
  },
];

export const skills: Skills = {
  computational: [
    "image-based, patient-specific coronary CFD",
    "lattice Boltzmann method",
    "hemodynamic indices (FFR, wall shear stress)",
    "non-Newtonian blood rheology",
  ],
  ml: [
    "physics-informed neural networks and neural operators (DeepONet/PINO)",
    "surrogate modeling",
    "diffusion models",
    "CNN/LSTM",
    "ensemble learning",
  ],
  data: [
    "coronary CT angiography (incl. 4D CT)",
    "invasive FFR",
    "wearable PPG signals",
    "multi-institutional clinical collaborations",
  ],
  languages: ["Korean (native)", "English (professional working proficiency)"],
};
