import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MediaFrame } from '../../components/MediaFrame';
import { PageBanner } from '../../components/PageBanner';
import { HOMEPAGE_MEDIA, SCHOOL_INFO } from '../../data/schoolData';
import { usePageSeo } from '../../hooks/usePageSeo';
import type { PublicLayoutOutletContext } from '../../layouts/PublicLayout';

const CAMPUS_SPACES = [
  {
    id: 'classrooms',
    category: 'Learning Spaces',
    title: 'Sunlit & Welcoming Classrooms',
    description:
      'Ventilated classrooms with natural daylight, wooden study tables, and calm visual organisation supporting focused daily instruction.',
    imageSrc: HOMEPAGE_MEDIA.heroClassroom.src,
    imageAlt: HOMEPAGE_MEDIA.heroClassroom.alt,
  },
  {
    id: 'smart-classrooms',
    category: 'Technology & Digital Learning',
    title: 'Smart Interactive Classrooms',
    description:
      'Visual learning displays that help teachers illustrate scientific, mathematical, and geographical concepts clearly.',
    imageSrc: HOMEPAGE_MEDIA.smartClassroom.src,
    imageAlt: HOMEPAGE_MEDIA.smartClassroom.alt,
  },
  {
    id: 'science-labs',
    category: 'Discovery & Inquiry',
    title: 'Science & Discovery Laboratories',
    description:
      'Hands-on observation tables, microscopes, botanical specimens, and models encouraging inquiry across primary through senior grades.',
    imageSrc: HOMEPAGE_MEDIA.scienceDiscovery.src,
    imageAlt: HOMEPAGE_MEDIA.scienceDiscovery.alt,
  },
  {
    id: 'library',
    category: 'Literacy & Reading',
    title: 'School Library & Reading Corner',
    description:
      'Calm reading spaces stocked with books that nurture independent reading habits across English and Tamil.',
    imageSrc: HOMEPAGE_MEDIA.schoolLibrary.src,
    imageAlt: HOMEPAGE_MEDIA.schoolLibrary.alt,
  },
  {
    id: 'arts-music',
    category: 'Creative Expression',
    title: 'Arts, Craft & Music Studio',
    description:
      'Dedicated space for painting, craft, vocal music, and rhythmic practice as part of balanced weekly schedules.',
    imageSrc: HOMEPAGE_MEDIA.artsStudio.src,
    imageAlt: HOMEPAGE_MEDIA.artsStudio.alt,
  },
  {
    id: 'sports-campus',
    category: 'Sports & Well-being',
    title: 'Outdoor Campus Lawn & Play Areas',
    description:
      'Shaded green campus lawns and running spaces supporting morning wellness, yoga, athletics, and team sports.',
    imageSrc: HOMEPAGE_MEDIA.admissionsCampus.src,
    imageAlt: HOMEPAGE_MEDIA.admissionsCampus.alt,
  },
];

export function CampusPage() {
  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();

  usePageSeo({
    title: 'Our Campus & Facilities – DELFORD Public School, Pattukkottai',
    description:
      'Explore classrooms, smart learning spaces, science discovery labs, library, arts studio, outdoor sports lawns, and campus safety at DELFORD Public School.',
    path: '/facilities',
  });

  return (
    <>
      <PageBanner
        eyebrow="OUR CAMPUS"
        title="Spaces Designed to Support Attentive Learning"
        description={`Every space at ${SCHOOL_INFO.name} in ${SCHOOL_INFO.location} is maintained as a calm, safe, and active learning environment for students from Pre-KG to Class 12.`}
        breadcrumbs={[{ label: 'Our Campus' }]}
        surface="soft-green"
      />

      {/* Section 1: Image-Led Learning Spaces */}
      <section id="spaces" className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
              CAMPUS OVERVIEW
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl">
              Learning Spaces Across DELFORD
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAMPUS_SPACES.map((space) => (
              <article
                key={space.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white"
              >
                <MediaFrame
                  src={space.imageSrc}
                  alt={space.imageAlt}
                  fallbackTitle={space.title}
                  className="aspect-video w-full border-b border-[#E5E7EB]"
                />
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2E8B57]">
                    {space.category}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-[#174B78]">
                    {space.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5563]">
                    {space.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Student Facilities, Safety & Well-being */}
      <section
        id="sports-safety"
        className="border-t border-[#E5E7EB] bg-[#FFF9EF] py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#174B78]/10 bg-white p-7 sm:p-8 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
                STUDENT CARE &amp; CAMPUS INFRASTRUCTURE
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#174B78]">
                Safety, Well-Being &amp; School Transport Guidance
              </h2>
              <p className="mt-3 text-sm leading-[1.72] text-[#4B5563]">
                Campus routines are designed around student safety, clean drinking water,
                attentive supervision during arrival, breaks, and dispersal, and clear
                communication with families. Specific school transport routes and campus
                visit timings are confirmed directly with the Pattukkottai school office.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#174B78] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#10375A]"
                >
                  <span>Schedule a Campus Visit</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => openEnquiry()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#174B78] bg-white px-5 py-2.5 text-sm font-semibold text-[#174B78] hover:bg-[#EAF3F8] cursor-pointer"
                >
                  <span>Admission Enquiry</span>
                </button>
              </div>
            </div>

            <div className="rounded-3xl border border-[#174B78]/10 bg-white p-7 sm:p-8 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#174B78]">
                RELATED CAMPUS SECTIONS
              </p>
              <ul className="mt-4 space-y-3 text-sm font-semibold text-[#174B78]">
                <li>
                  <Link to="/gallery" className="flex items-center justify-between py-1 hover:text-[#2E8B57]">
                    <span>Photo &amp; Video Gallery</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
                <li className="border-t border-[#E5E7EB] pt-3">
                  <Link to="/events" className="flex items-center justify-between py-1 hover:text-[#2E8B57]">
                    <span>School Events Calendar</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
                <li className="border-t border-[#E5E7EB] pt-3">
                  <Link to="/activities" className="flex items-center justify-between py-1 hover:text-[#2E8B57]">
                    <span>Student Co-Curricular Activities</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
