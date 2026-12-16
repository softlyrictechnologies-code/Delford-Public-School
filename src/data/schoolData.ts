export interface NavChildItem {
  id: string;
  label: string;
  to: string;
  description: string;
}

export interface PrimaryNavItem {
  id: string;
  label: string;
  to?: string;
  children?: NavChildItem[];
}

export interface PromiseValue {
  id: string;
  title: string;
  description: string;
  accent: 'navy' | 'green' | 'orange' | 'gold';
  iconName: 'book' | 'heart' | 'message' | 'sparkles' | 'compass' | 'shield';
}

export interface HeroSlide {
  id: string;
  type: 'video' | 'image';
  src: string;
  poster?: string;
  alt: string;
  caption: string;
}

export interface EducationStage {
  id: string;
  anchor: string;
  index: string;
  title: string;
  classInfo: string;
  confirmationNote: string;
  description: string;
  environmentSummary: string;
  academicFocus: string;
  communicationFocus: string;
  beyondClassroomFocus: string;
  focusHighlights: string[];
  imageSrc: string;
  imageAlt: string;
  defaultEnquiryClass: string;
  nextStageTitle?: string;
}

export interface DpsDimension {
  id: string;
  anchor: string;
  number: string;
  title: string;
  progression: string;
  description: string;
  purpose: string;
  learningApproach: string;
  developmentalJourney: string;
  accentHex: string;
  surfaceClass: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ApproachPillar {
  id: string;
  label: string;
  summary: string;
  description: string;
  accentHex: string;
  softBgHex: string;
}

export interface LearningLifeItem {
  id: string;
  title: string;
  description: string;
  category: string;
  imageSrc: string;
  imageAlt: string;
  to: string;
}

export const SCHOOL_INFO = {
  name: 'DELFORD Public School',
  shortName: 'DELFORD',
  previousName: 'Arunodhaya',
  tagline: 'Together, We Inspire Role Models!',
  coreMessage: 'We develop children, not just students.',
  brandDirection: 'MODERN. HUMAN. ROOTED.',
  motto: ['Learn', 'Lead', 'Grow'],
  educationLevels: 'Pre-KG to Class 12',
  location: 'Pattukkottai, Tamil Nadu, India',
  shortLocation: 'Pattukkottai, Tamil Nadu',
  addressConfirmationNote:
    'Exact street address and campus map pin to be confirmed by the school office.',
  phoneDisplay: '04373-226557',
  phoneHref: 'tel:+914373226557',
  email: 'DelfordSchool@gmail.com',
  emailHref: 'mailto:DelfordSchool@gmail.com',
  websiteDisplay: 'www.DelfordSchool.com',
  websiteHref: 'https://www.delfordschool.com',
  instagramHref: 'https://www.instagram.com/delford_public_school',
  youtubeHref: 'https://www.youtube.com/@DelfordPublicSchool',
  officialLogoSrc: '/assets/aistudio/Untitled_Design__7__b717b11e.png',
};

export const HOMEPAGE_MEDIA = {
  teachersStudents: {
    src: '/src/assets/images/hero_teachers_students_1797404188635.jpg',
    alt: 'Attentive Indian school teacher guiding young primary students around a sunlit wooden classroom table with learning blocks and notebooks',
  },
  campusCommunity: {
    src: '/src/assets/images/campus_community_assembly_1797404187530.jpg',
    alt: 'Teachers and students walking together along the shaded verandah beside the green school courtyard',
  },
  heroClassroom: {
    src: '/src/assets/images/hero_delford_classroom_1796430600278.jpg',
    alt: 'Bright sunlit school classroom with wooden desks, bookshelves, and lush greenery outside open windows',
  },
  scienceDiscovery: {
    src: '/src/assets/images/hero_science_discovery_1797360151831.jpg',
    alt: 'Students exploring botanical specimens and microscopes inside a bright sunlit science discovery laboratory',
  },
  schoolLibrary: {
    src: '/src/assets/images/hero_school_library_1797360150670.jpg',
    alt: 'Warm sunlit school library with tall oak bookshelves, reading tables, and natural greenery outside',
  },
  promiseDesk: {
    src: '/src/assets/images/promise_learning_desk_1796430601275.jpg',
    alt: 'Hands-on primary learning materials including a wooden abacus, geometric blocks, open workbook, colored pencils, and a young sapling',
  },
  smartClassroom: {
    src: '/src/assets/images/life_smart_classroom_1796430602547.jpg',
    alt: 'Modern smart classroom with an interactive visual learning display and bright wooden study tables',
  },
  artsStudio: {
    src: '/src/assets/images/life_arts_music_studio_1796430603031.jpg',
    alt: 'Creative arts and music studio with watercolor easels, brushes, acoustic guitar, and percussion instruments',
  },
  admissionsCampus: {
    src: '/src/assets/images/life_sports_campus_lawn_1796430604704.jpg',
    alt: 'Sunlit green school campus lawn with running track, shade trees, and outdoor morning wellness environment',
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'campus-reel',
    type: 'video',
    src: '/media/delford_campus_reel.mp4',
    poster: HOMEPAGE_MEDIA.heroClassroom.src,
    alt: 'DELFORD Public School campus learning spaces and student life reel',
    caption: 'Campus Life & Guided Learning · Pattukkottai',
  },
  {
    id: 'sunlit-classroom',
    type: 'image',
    src: HOMEPAGE_MEDIA.heroClassroom.src,
    alt: HOMEPAGE_MEDIA.heroClassroom.alt,
    caption: 'Warm, Sunlit Classrooms · Pre-KG to Class 12',
  },
  {
    id: 'teacher-mentorship',
    type: 'image',
    src: HOMEPAGE_MEDIA.teachersStudents.src,
    alt: HOMEPAGE_MEDIA.teachersStudents.alt,
    caption: 'Attentive Teachers & Concept-First Foundations',
  },
  {
    id: 'science-discovery',
    type: 'image',
    src: HOMEPAGE_MEDIA.scienceDiscovery.src,
    alt: HOMEPAGE_MEDIA.scienceDiscovery.alt,
    caption: 'Hands-On Science & Discovery Inquiry',
  },
  {
    id: 'campus-lawn',
    type: 'image',
    src: HOMEPAGE_MEDIA.admissionsCampus.src,
    alt: HOMEPAGE_MEDIA.admissionsCampus.alt,
    caption: 'Green Campus & Balanced Student Growth',
  },
];

/**
 * Original 6-item navigation structure with Campus & Updates dropdowns:
 * About Us · Academics · Campus ▾ · Updates ▾ · Admissions · Contact Us
 */
export const PRIMARY_NAV_ITEMS: PrimaryNavItem[] = [
  { id: 'about', label: 'About Us', to: '/about' },
  { id: 'academics', label: 'Academics', to: '/academics' },
  {
    id: 'campus',
    label: 'Campus',
    to: '/facilities',
    children: [
      {
        id: 'facilities',
        label: 'Facilities',
        to: '/facilities',
        description: 'Sunlit classrooms, smart labs, library & safety',
      },
      {
        id: 'activities',
        label: 'Activities',
        to: '/activities',
        description: 'Sports, yoga, arts, music & student clubs',
      },
      {
        id: 'gallery',
        label: 'Gallery',
        to: '/gallery',
        description: 'Campus photography & activity highlights',
      },
    ],
  },
  {
    id: 'updates',
    label: 'Updates',
    to: '/events',
    children: [
      {
        id: 'events',
        label: 'Events',
        to: '/events',
        description: 'Upcoming and completed school community events',
      },
      {
        id: 'achievements',
        label: 'Achievements',
        to: '/achievements',
        description: 'Verified academic, sports & cultural honours',
      },
      {
        id: 'news',
        label: 'News & Notices',
        to: '/news',
        description: 'Official school circulars and announcements',
      },
      {
        id: 'results',
        label: 'Results',
        to: '/results',
        description: 'Approved institutional academic summaries',
      },
      {
        id: 'careers',
        label: 'Careers',
        to: '/careers',
        description: 'Teaching and school office opportunities',
      },
    ],
  },
  { id: 'admissions', label: 'Admissions', to: '/admissions' },
  { id: 'contact', label: 'Contact Us', to: '/contact' },
];

export const FOOTER_ABOUT_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Academics', to: '/academics' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Student Activities', to: '/activities' },
  { label: 'Photo Gallery', to: '/gallery' },
];

export const FOOTER_EXPERIENCE_LINKS = [
  { label: 'School Events', to: '/events' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'News & Notices', to: '/news' },
  { label: 'Academic Results', to: '/results' },
  { label: 'Careers at DPS', to: '/careers' },
];

export const FOOTER_STAGE_LINKS = [
  { label: 'Early Learning Centre', to: '/academics#early-learning' },
  { label: 'Primary School', to: '/academics#primary' },
  { label: 'Middle School', to: '/academics#middle' },
  { label: 'High School', to: '/academics#high-school' },
  { label: 'Higher Secondary', to: '/academics#higher-secondary' },
];

export const FOOTER_ADMISSIONS_LINKS = [
  { label: 'Admissions Overview', to: '/admissions' },
  { label: 'Eligibility & Stages', to: '/admissions#eligibility' },
  { label: 'Admissions Process', to: '/admissions#process' },
  { label: 'Fees & FAQs', to: '/admissions#faqs' },
  { label: 'Contact & Visit DPS', to: '/contact' },
];

export const PROMISE_VALUES: PromiseValue[] = [
  {
    id: 'strong-foundations',
    title: 'Strong Academic Foundations',
    description:
      'Clear conceptual mastery in literacy, numeracy, and scientific inquiry built systematically from the earliest years.',
    accent: 'navy',
    iconName: 'book',
  },
  {
    id: 'caring-teachers',
    title: 'Attentive Teachers & Mentors',
    description:
      'Educators who know each child closely and guide learning with patience, high expectations, and personal warmth.',
    accent: 'green',
    iconName: 'heart',
  },
  {
    id: 'confident-communication',
    title: 'Fluent English & Strong Tamil',
    description:
      'Natural confidence in reading, listening, speaking, and writing across English and Tamil every school day.',
    accent: 'gold',
    iconName: 'message',
  },
  {
    id: 'student-ownership',
    title: 'Leadership & Everyday Ownership',
    description:
      'Children learn to ask thoughtful questions, take initiative in classrooms, and care for their shared school community.',
    accent: 'orange',
    iconName: 'sparkles',
  },
  {
    id: 'curiosity-creativity',
    title: 'Curiosity & Creative Discovery',
    description:
      'Hands-on exploration, laboratory observation, reading, and artistic expression integrated into daily learning.',
    accent: 'green',
    iconName: 'compass',
  },
  {
    id: 'character-values',
    title: 'Rooted Character & Values',
    description:
      'Everyday habits of kindness, honesty, discipline, and mutual respect that inspire children to become role models.',
    accent: 'navy',
    iconName: 'shield',
  },
];

/**
 * The Five Educational Stages (Section 6 & Section 9):
 * Early Learning Centre (Ages 2–6), Primary School (Classes 2–5),
 * Middle School (Classes 6–8), High School (Classes 9–10), Higher Secondary (Classes 11–12).
 */
export const EDUCATION_STAGES: EducationStage[] = [
  {
    id: 'early-learning-centre',
    anchor: 'early-learning',
    index: '01',
    title: 'Early Learning Centre',
    classInfo: 'Ages 2–6',
    confirmationNote:
      'Age placement and class allocation are confirmed directly by the DELFORD admissions office.',
    description:
      'A warm, unhurried beginning to school life built around sensory play, stories, rhythm, joyful communication, and gentle social confidence.',
    environmentSummary:
      'Low-stress, sunlit early childhood classrooms with tactile wooden materials and attentive care.',
    academicFocus:
      'Early phonics awareness, concrete number sense, observation of nature, and curiosity through guided play.',
    communicationFocus:
      'Listening attentively, speaking in full thoughts, rhymes, storytelling in English and Tamil.',
    beyondClassroomFocus:
      'Outdoor movement, sand and tactile art, music, and learning to share warmly with peers.',
    focusHighlights: [
      'Safe, joyful transition from home into a structured classroom routine',
      'Tactile literacy and numeracy readiness without rote pressure',
      'Fine and gross motor development through play, music, and movement',
    ],
    imageSrc: HOMEPAGE_MEDIA.promiseDesk.src,
    imageAlt: HOMEPAGE_MEDIA.promiseDesk.alt,
    defaultEnquiryClass: 'Pre-KG (Early Learning Centre)',
    nextStageTitle: 'Primary School',
  },
  {
    id: 'primary-school',
    anchor: 'primary',
    index: '02',
    title: 'Primary School',
    classInfo: 'Classes 2–5',
    confirmationNote:
      'Class grouping and curriculum board details (CBSE / State Board) are confirmed with the school office.',
    description:
      'Establishing confident reading, clear mathematical reasoning, environmental curiosity, and steady everyday study habits.',
    environmentSummary:
      'Interactive primary classrooms combining small-group table work with hands-on visual learning.',
    academicFocus:
      'Deep comprehension in languages, conceptual arithmetic, and inquiry-led environmental studies.',
    communicationFocus:
      'Fluent English reading and writing, expressive Tamil, and confident classroom sharing.',
    beyondClassroomFocus:
      'Visual arts, morning games, music, gardening, and collaborative group projects.',
    focusHighlights: [
      'Strong reading fluency and structured writing across English and Tamil',
      'Concept-first mathematics using visual models and practical problems',
      'Active participation in arts, sports, and team activities',
    ],
    imageSrc: HOMEPAGE_MEDIA.teachersStudents.src,
    imageAlt: HOMEPAGE_MEDIA.teachersStudents.alt,
    defaultEnquiryClass: 'Class 2',
    nextStageTitle: 'Middle School',
  },
  {
    id: 'middle-school',
    anchor: 'middle',
    index: '03',
    title: 'Middle School',
    classInfo: 'Classes 6–8',
    confirmationNote:
      'Curriculum pathway details are confirmed directly by the DELFORD academic office.',
    description:
      'Bridging foundational skills into analytical reasoning, laboratory discovery, structured expression, and independent responsibility.',
    environmentSummary:
      'Subject classrooms, science discovery lab, library reading hours, and collaborative team spaces.',
    academicFocus:
      'Scientific method, mathematical problem-solving, historical thinking, and digital literacy.',
    communicationFocus:
      'Structured presentations, debate, attentive listening, and clear written argument.',
    beyondClassroomFocus:
      'Student clubs, house leadership, team athletics, science projects, and community initiatives.',
    focusHighlights: [
      'Transition from guided recall to independent analytical thinking',
      'Hands-on laboratory observation and interdisciplinary projects',
      'Growing student ownership in teamwork and campus responsibilities',
    ],
    imageSrc: HOMEPAGE_MEDIA.scienceDiscovery.src,
    imageAlt: HOMEPAGE_MEDIA.scienceDiscovery.alt,
    defaultEnquiryClass: 'Class 6',
    nextStageTitle: 'High School',
  },
  {
    id: 'high-school',
    anchor: 'high-school',
    index: '04',
    title: 'High School',
    classInfo: 'Classes 9–10',
    confirmationNote:
      'Board curriculum and examination details are confirmed officially by the school.',
    description:
      'Focused academic depth, disciplined preparation, and practical clarity supporting confident board examination readiness and balanced growth.',
    environmentSummary:
      'Focused senior classrooms supported by library research, science labs, and regular mentor check-ins.',
    academicFocus:
      'Rigorous conceptual depth across sciences, mathematics, languages, and social sciences.',
    communicationFocus:
      'Precision in academic writing, clear articulation of ideas, and reflective listening.',
    beyondClassroomFocus:
      'Mentoring younger peers, inter-school competitions, athletics, and mindful wellness.',
    focusHighlights: [
      'Thorough conceptual mastery paired with regular formative feedback',
      'Balanced exam readiness that respects student well-being',
      'Practical investigations, critical reasoning, and time discipline',
    ],
    imageSrc: HOMEPAGE_MEDIA.smartClassroom.src,
    imageAlt: HOMEPAGE_MEDIA.smartClassroom.alt,
    defaultEnquiryClass: 'Class 9',
    nextStageTitle: 'Higher Secondary',
  },
  {
    id: 'higher-secondary',
    anchor: 'higher-secondary',
    index: '05',
    title: 'Higher Secondary',
    classInfo: 'Classes 11–12',
    confirmationNote:
      'Available subject streams and board details are confirmed directly with the school office.',
    description:
      'Preparing young adults with specialised academic rigour, ethical maturity, and purposeful direction for university and life beyond school.',
    environmentSummary:
      'Dedicated senior academic wing with quiet library study resources and close faculty mentorship.',
    academicFocus:
      'In-depth subject mastery, analytical problem solving, and independent research habits.',
    communicationFocus:
      'Articulate scholarly writing, seminar discussion, and mature interpersonal communication.',
    beyondClassroomFocus:
      'School leadership roles, community contribution, career orientation, and sports.',
    focusHighlights: [
      'Focused stream guidance and consistent faculty mentorship',
      'Self-directed study discipline and university readiness',
      'Leadership by example as role models for the school community',
    ],
    imageSrc: HOMEPAGE_MEDIA.schoolLibrary.src,
    imageAlt: HOMEPAGE_MEDIA.schoolLibrary.alt,
    defaultEnquiryClass: 'Class 11',
  },
];

/**
 * The Four Approved Development Dimensions in exact order (Section 6 & Section 8).
 */
export const DPS_DIMENSIONS: DpsDimension[] = [
  {
    id: 'holistic-development',
    anchor: 'holistic-development',
    number: '01',
    title: 'Holistic Development',
    progression: 'Character → Curiosity → Creativity → Confidence.',
    description:
      'Nurturing emotional balance, curiosity, ethical judgment, and self-assurance alongside academic growth.',
    purpose:
      'To ensure every learner grows as a grounded, principled human being rather than measuring education by marks alone.',
    learningApproach:
      'Morning reflection, respectful classroom norms, attentive teacher mentorship, and regular creative expression.',
    developmentalJourney:
      'From building comfort and emotional safety in early years to demonstrating integrity and self-confidence in senior school.',
    accentHex: '#174B78',
    surfaceClass: 'bg-[#F3F7FB]',
    imageSrc: HOMEPAGE_MEDIA.teachersStudents.src,
    imageAlt: HOMEPAGE_MEDIA.teachersStudents.alt,
  },
  {
    id: 'academic-future-ready',
    anchor: 'academic-learning',
    number: '02',
    title: 'Academic & Future-Ready Learning',
    progression: 'Discover → Question → Create → Apply.',
    description:
      'Building deep conceptual understanding, inquiry habits, and digital fluency that prepare learners for a changing world.',
    purpose:
      'To replace passive memorisation with durable understanding, critical inquiry, and thoughtful use of modern tools.',
    learningApproach:
      'Concept-first instruction, science laboratory experiments, smart classroom visuals, and structured project inquiry.',
    developmentalJourney:
      'Progressing from concrete exploration and number sense to independent analysis, synthesis, and real-world application.',
    accentHex: '#2E8B57',
    surfaceClass: 'bg-[#EDF5EA]',
    imageSrc: HOMEPAGE_MEDIA.scienceDiscovery.src,
    imageAlt: HOMEPAGE_MEDIA.scienceDiscovery.alt,
  },
  {
    id: 'effective-communication',
    anchor: 'effective-communication',
    number: '03',
    title: 'Effective Communication',
    progression: 'Listen → Speak → Express → Connect.',
    description:
      'Developing attentive listening, fluent English, strong Tamil, and respectful expression in speech and writing.',
    purpose:
      'To empower children to articulate ideas clearly, listen with empathy, and engage confidently across cultures.',
    learningApproach:
      'Daily reading circles, bilingual cultural grounding in English and Tamil, storytelling, presentations, and writing practice.',
    developmentalJourney:
      'Moving from early vocabulary and conversation to persuasive essays, formal speaking, and collaborative dialogue.',
    accentHex: '#174B78',
    surfaceClass: 'bg-[#FFF9EF]',
    imageSrc: HOMEPAGE_MEDIA.schoolLibrary.src,
    imageAlt: HOMEPAGE_MEDIA.schoolLibrary.alt,
  },
  {
    id: 'learning-beyond-classroom',
    anchor: 'beyond-classroom',
    number: '04',
    title: 'Learning Beyond the Classroom',
    progression: 'Explore → Participate → Own → Contribute.',
    description:
      'Extending growth through sports, arts, music, yoga, clubs, and shared community responsibility.',
    purpose:
      'To help every student discover personal strengths, build physical vitality, and learn to contribute meaningfully to others.',
    learningApproach:
      'Structured outdoor sports, visual arts and music studio time, yoga, student clubs, and school-wide celebrations.',
    developmentalJourney:
      'Transitioning from curious participation in activities to taking ownership and serving as student role models.',
    accentHex: '#E07A28',
    surfaceClass: 'bg-[#FFF3E8]',
    imageSrc: HOMEPAGE_MEDIA.artsStudio.src,
    imageAlt: HOMEPAGE_MEDIA.artsStudio.alt,
  },
];

/**
 * TEACH -> LEAD -> GROW Framework (Section 6 & Section 7).
 * Blue leads (TEACH), Light Orange highlights LEAD, Green supports growth (GROW).
 */
export const APPROACH_PILLARS: ApproachPillar[] = [
  {
    id: 'teach',
    label: 'TEACH',
    summary: 'Build the right culture for learning and development.',
    description:
      'Attentive educators establish warm, structured classrooms where conceptual clarity, curiosity, and mutual respect guide every lesson.',
    accentHex: '#174B78',
    softBgHex: '#EAF3F8',
  },
  {
    id: 'lead',
    label: 'LEAD',
    summary: 'Enable children to lead their learning, choices and actions.',
    description:
      'Students move from passive listeners to active participants—asking questions, taking responsibility, collaborating, and guiding peers.',
    accentHex: '#E07A28',
    softBgHex: '#FFF3E8',
  },
  {
    id: 'grow',
    label: 'GROW',
    summary: 'Turn learning and development into meaningful outcomes.',
    description:
      'Sustained daily habits mature into academic readiness, articulate communication, grounded character, and lifelong confidence.',
    accentHex: '#2E8B57',
    softBgHex: '#EDF5EA',
  },
];

export const LEARNING_LIFE_ITEMS: LearningLifeItem[] = [
  {
    id: 'smart-classrooms',
    title: 'Smart Classrooms',
    category: 'Interactive Learning',
    description:
      'Visual, interactive classroom sessions that strengthen conceptual understanding and active engagement.',
    imageSrc: HOMEPAGE_MEDIA.smartClassroom.src,
    imageAlt: HOMEPAGE_MEDIA.smartClassroom.alt,
    to: '/facilities#spaces',
  },
  {
    id: 'science-discovery',
    title: 'Science & Inquiry Labs',
    category: 'Discovery & Application',
    description:
      'Practical observation, guided experiments, and scientific reasoning that connect ideas to real life.',
    imageSrc: HOMEPAGE_MEDIA.scienceDiscovery.src,
    imageAlt: HOMEPAGE_MEDIA.scienceDiscovery.alt,
    to: '/facilities#spaces',
  },
  {
    id: 'reading-library',
    title: 'Library & Reading Corner',
    category: 'Fluent Literacy',
    description:
      'Quiet reading spaces encouraging curiosity, bilingual fluency, and independent exploration.',
    imageSrc: HOMEPAGE_MEDIA.schoolLibrary.src,
    imageAlt: HOMEPAGE_MEDIA.schoolLibrary.alt,
    to: '/facilities#spaces',
  },
  {
    id: 'sports-and-games',
    title: 'Sports & Morning Wellness',
    category: 'Active Campus',
    description:
      'Structured outdoor athletics, games, and yoga supporting physical stamina, teamwork, and discipline.',
    imageSrc: HOMEPAGE_MEDIA.admissionsCampus.src,
    imageAlt: HOMEPAGE_MEDIA.admissionsCampus.alt,
    to: '/facilities#sports-safety',
  },
  {
    id: 'arts-and-music',
    title: 'Arts, Music & Expression',
    category: 'Creative Culture',
    description:
      'Studio practice in painting, craft, vocal music, and stage expression that cultivates poise and originality.',
    imageSrc: HOMEPAGE_MEDIA.artsStudio.src,
    imageAlt: HOMEPAGE_MEDIA.artsStudio.alt,
    to: '/activities',
  },
  {
    id: 'community-verandah',
    title: 'Guided Community Life',
    category: 'Relationships & Values',
    description:
      'Respectful teacher-student bonds and shared campus routines that nurture belonging across all grades.',
    imageSrc: HOMEPAGE_MEDIA.campusCommunity.src,
    imageAlt: HOMEPAGE_MEDIA.campusCommunity.alt,
    to: '/people',
  },
];

export const CLASS_OPTIONS = [
  'Pre-KG (Early Learning Centre)',
  'LKG',
  'UKG',
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12',
];
