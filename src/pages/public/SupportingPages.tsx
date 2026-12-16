import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, FileText, Mail, Newspaper, Phone } from 'lucide-react';
import { MediaFrame } from '../../components/MediaFrame';
import { PageBanner } from '../../components/PageBanner';
import {
  HOMEPAGE_MEDIA,
  LEARNING_LIFE_ITEMS,
  SCHOOL_INFO,
} from '../../data/schoolData';
import { usePageSeo } from '../../hooks/usePageSeo';

export function ActivitiesPage() {
  usePageSeo({
    title: 'Student Activities – DELFORD Public School, Pattukkottai',
    description:
      'Explore co-curricular activities across smart classrooms, science labs, library, arts, music, sports, yoga, and community life at DELFORD Public School.',
    path: '/activities',
  });

  return (
    <>
      <PageBanner
        eyebrow="LEARNING BEYOND THE CLASSROOM"
        title="Co-Curricular & Student Life Activities"
        description="Explore → Participate → Own → Contribute. Every student is encouraged to build curiosity, teamwork, creativity, and steady confidence beyond textbooks."
        breadcrumbs={[
          { label: 'The DPS Experience', to: '/academics' },
          { label: 'Activities' },
        ]}
        surface="cream"
      />

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LEARNING_LIFE_ITEMS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white"
              >
                <MediaFrame
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className="aspect-video w-full border-b border-[#E5E7EB]"
                />
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2E8B57]">
                    {item.category}
                  </p>
                  <h2 className="mt-2 text-lg font-bold text-[#174B78]">
                    {item.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const CAMPUS_GALLERY_PHOTOS = [
  {
    id: 'teachers-students',
    category: 'Classrooms',
    title: 'Guided Classroom Table Learning',
    ...HOMEPAGE_MEDIA.teachersStudents,
  },
  {
    id: 'campus-community',
    category: 'Campus & Sports',
    title: 'Morning Verandah & Courtyard',
    ...HOMEPAGE_MEDIA.campusCommunity,
  },
  {
    id: 'sunlit-classroom',
    category: 'Classrooms',
    title: 'Sunlit Academic Classroom',
    ...HOMEPAGE_MEDIA.heroClassroom,
  },
  {
    id: 'science-lab',
    category: 'Labs & Library',
    title: 'Science & Discovery Laboratory',
    ...HOMEPAGE_MEDIA.scienceDiscovery,
  },
  {
    id: 'library-corner',
    category: 'Labs & Library',
    title: 'School Library & Reading Space',
    ...HOMEPAGE_MEDIA.schoolLibrary,
  },
  {
    id: 'smart-classroom',
    category: 'Classrooms',
    title: 'Interactive Smart Classroom',
    ...HOMEPAGE_MEDIA.smartClassroom,
  },
  {
    id: 'arts-studio',
    category: 'Arts & Music',
    title: 'Arts, Craft & Music Studio',
    ...HOMEPAGE_MEDIA.artsStudio,
  },
  {
    id: 'campus-lawn',
    category: 'Campus & Sports',
    title: 'Green Campus Lawn & Track',
    ...HOMEPAGE_MEDIA.admissionsCampus,
  },
];

const GALLERY_CATEGORIES = [
  'All',
  'Classrooms',
  'Labs & Library',
  'Arts & Music',
  'Campus & Sports',
] as const;

export function GalleryPage() {
  usePageSeo({
    title: 'Campus Gallery – DELFORD Public School, Pattukkottai',
    description:
      'Browse campus, classroom, science laboratory, library, arts studio, and outdoor sports photography from DELFORD Public School in Pattukkottai.',
    path: '/gallery',
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const visiblePhotos =
    selectedCategory === 'All'
      ? CAMPUS_GALLERY_PHOTOS
      : CAMPUS_GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);

  return (
    <>
      <PageBanner
        eyebrow="CAMPUS GALLERY"
        title="Life & Spaces at DELFORD Public School"
        description="Authentic campus photography across our classrooms, science laboratory, library, arts studio, and outdoor campus lawns."
        breadcrumbs={[
          { label: 'Our Campus', to: '/facilities' },
          { label: 'Gallery' },
        ]}
        surface="light-blue"
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 border-b border-[#E5E7EB] pb-6">
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex min-h-[40px] items-center rounded-lg border px-4 py-2 text-sm font-medium whitespace-nowrap cursor-pointer ${
                  selectedCategory === category
                    ? 'border-[#174B78] bg-[#174B78] text-white'
                    : 'border-[#D1D5DB] bg-white text-[#174B78] hover:border-[#174B78]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visiblePhotos.map((photo) => (
              <figure
                key={photo.id}
                className="overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white"
              >
                <MediaFrame
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle={photo.title}
                  className="aspect-[4/3] w-full border-b border-[#E5E7EB]"
                />
                <figcaption className="p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2E8B57]">
                    {photo.category}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#174B78]">
                    {photo.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function NewsPage() {
  usePageSeo({
    title: 'News & Announcements – DELFORD Public School, Pattukkottai',
    description:
      'Official circulars, announcements, and school notices published by DELFORD Public School in Pattukkottai.',
    path: '/news',
  });

  return (
    <>
      <PageBanner
        eyebrow="OFFICIAL UPDATES"
        title="News & Announcements"
        description="Official notices, parent circulars, academic calendar updates, and school announcements published directly by the DELFORD school office."
        breadcrumbs={[{ label: 'News & Announcements' }]}
        surface="white"
      />

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#174B78]/10 bg-[#FAFAFA] p-8 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#174B78]">
                  <Newspaper className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#174B78]">
                    No published school notices yet
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                    Official circulars, holiday notices, and parent updates will appear
                    here automatically once published by the school administration. For
                    immediate information, please contact the school office.
                  </p>
                </div>
              </div>
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#174B78] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#10375A] whitespace-nowrap shrink-0"
              >
                <span>Contact Office</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function AchievementsPage() {
  usePageSeo({
    title: 'Achievements – DELFORD Public School, Pattukkottai',
    description:
      'Verified academic, sports, and cultural achievements published by DELFORD Public School with student privacy protections.',
    path: '/achievements',
  });

  return (
    <>
      <PageBanner
        eyebrow="STUDENT HONOURS"
        title="School & Student Achievements"
        description="Verified academic, sports, and cultural honours approved for publication by the DELFORD Public School administration."
        breadcrumbs={[{ label: 'Achievements' }]}
        surface="soft-green"
      />

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#174B78]/10 bg-[#FAFAFA] p-8 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#2E8B57]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#174B78]">
                    Verified Achievements Publish Here
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                    Only officially verified achievements with approved student privacy
                    permissions are published here—never fabricated awards or honours.
                  </p>
                </div>
              </div>
              <Link
                to="/events"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#174B78] bg-white px-5 py-2.5 text-sm font-semibold text-[#174B78] hover:bg-[#174B78] hover:text-white whitespace-nowrap shrink-0"
              >
                <span>View Events</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function ResultsPage() {
  usePageSeo({
    title: 'Academic Results – DELFORD Public School, Pattukkottai',
    description:
      'Officially approved institutional academic and competition summaries published by DELFORD Public School in Pattukkottai.',
    path: '/results',
  });

  return (
    <>
      <PageBanner
        eyebrow="ACADEMIC PERFORMANCE"
        title="Approved Results & Institutional Summaries"
        description="Officially approved institutional summaries published with strict respect for student privacy."
        breadcrumbs={[{ label: 'Results' }]}
        surface="cream"
      />

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#174B78]/10 bg-[#FAFAFA] p-8 sm:p-10">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#174B78]">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#174B78]">
                  Approved Summaries Published by School Office
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                  DELFORD Public School publishes only officially verified institutional
                  examination summaries and protects individual student academic records.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function CareersPage() {
  usePageSeo({
    title: 'Careers – DELFORD Public School, Pattukkottai',
    description:
      'Explore teaching and school administration opportunities at DELFORD Public School in Pattukkottai, Tamil Nadu.',
    path: '/careers',
  });

  return (
    <>
      <PageBanner
        eyebrow="OUR PEOPLE · CAREERS"
        title="Careers at DELFORD Public School"
        description={`Join a thoughtful school community in ${SCHOOL_INFO.location} dedicated to nurturing confident learners and everyday role models.`}
        breadcrumbs={[
          { label: 'Our People', to: '/people' },
          { label: 'Careers' },
        ]}
        surface="cream"
      />

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#174B78]/10 bg-[#FAFAFA] p-7 sm:p-9 lg:col-span-7">
              <h2 className="text-xl font-bold text-[#174B78]">
                Teaching &amp; School Office Applications
              </h2>
              <p className="mt-3 text-sm leading-[1.75] text-[#4B5563]">
                Educators who value conceptual clarity, warm student mentorship, fluent
                English or Tamil communication, and collaborative growth are welcome to
                share their resume directly with the school office. Current open
                positions published by administration will also appear here.
              </p>
              <div className="mt-6 flex flex-wrap gap-4 border-t border-[#E5E7EB] pt-5 text-sm font-semibold text-[#174B78]">
                <a
                  href={SCHOOL_INFO.emailHref}
                  className="inline-flex items-center gap-2 hover:text-[#2E8B57]"
                >
                  <Mail className="h-4 w-4 text-[#E07A28]" aria-hidden="true" />
                  <span>{SCHOOL_INFO.email}</span>
                </a>
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-[#2E8B57]"
                >
                  <Phone className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
                  <span className="tabular-nums">{SCHOOL_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-[#174B78]/10 bg-[#EDF5EA] p-7 sm:p-9 lg:col-span-5">
              <h3 className="text-base font-bold text-[#174B78]">
                What We Value in Educators
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#374151]">
                <li>01. Subject clarity and genuine love for teaching children</li>
                <li>02. Patient, respectful communication with students and parents</li>
                <li>03. Commitment to the TEACH → LEAD → GROW culture</li>
                <li>04. Readiness to grow collaboratively with fellow faculty</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
