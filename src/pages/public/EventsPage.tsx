import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Newspaper,
  Search,
} from 'lucide-react';
import { MediaFrame } from '../../components/MediaFrame';
import { HOMEPAGE_MEDIA } from '../../data/schoolData';
import { usePageSeo } from '../../hooks/usePageSeo';
import {
  fetchEventsPageData,
  type PublishedEvent,
  type PublishedNewsItem,
} from '../../services/contentFeedService';

type EventStatusFilter = 'all' | 'upcoming' | 'past';

const EVENT_CATEGORIES = [
  'Academic Events',
  'Cultural Events',
  'Sports Events',
  'Student Activities',
  'School Celebrations',
  'Parent Engagement',
  'Community Events',
] as const;

const PAGE_SIZE = 9;

interface ExperienceBlock {
  id: string;
  title: string;
  progression: string;
  to: string;
  imageSrc: string;
  imageAlt: string;
}

const DPS_EXPERIENCE_BLOCKS: ExperienceBlock[] = [
  {
    id: 'holistic-development',
    title: 'HOLISTIC DEVELOPMENT',
    progression: 'Character → Curiosity → Creativity → Confidence.',
    to: '/about',
    imageSrc: HOMEPAGE_MEDIA.promiseDesk.src,
    imageAlt: HOMEPAGE_MEDIA.promiseDesk.alt,
  },
  {
    id: 'academic-future-ready',
    title: 'ACADEMIC & FUTURE-READY LEARNING',
    progression: 'Discover → Question → Create → Apply.',
    to: '/academics',
    imageSrc: HOMEPAGE_MEDIA.smartClassroom.src,
    imageAlt: HOMEPAGE_MEDIA.smartClassroom.alt,
  },
  {
    id: 'effective-communication',
    title: 'EFFECTIVE COMMUNICATION',
    progression: 'Listen → Speak → Express → Connect.',
    to: '/academics',
    imageSrc: HOMEPAGE_MEDIA.schoolLibrary.src,
    imageAlt: HOMEPAGE_MEDIA.schoolLibrary.alt,
  },
  {
    id: 'learning-beyond-classroom',
    title: 'LEARNING BEYOND THE CLASSROOM',
    progression: 'Explore → Participate → Own → Contribute.',
    to: '/activities',
    imageSrc: HOMEPAGE_MEDIA.admissionsCampus.src,
    imageAlt: HOMEPAGE_MEDIA.admissionsCampus.alt,
  },
];

function resolveEventStatus(event: PublishedEvent): 'Upcoming' | 'Completed' {
  if (event.status === 'upcoming') return 'Upcoming';
  if (event.status === 'completed') return 'Completed';
  const parsed = Date.parse(event.eventDate);
  if (!Number.isNaN(parsed)) {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    return parsed >= todayStart.getTime() ? 'Upcoming' : 'Completed';
  }
  return 'Upcoming';
}

export function EventsPage() {
  usePageSeo({
    title: 'Events – DELFORD Public School, Pattukkottai',
    description:
      'Discover the events, activities and experiences that bring the DELFORD school community together in Pattukkottai, Tamil Nadu.',
    path: '/events',
  });

  const [loading, setLoading] = useState(true);
  const [events, setEvents] = useState<PublishedEvent[]>([]);
  const [newsItems, setNewsItems] = useState<PublishedNewsItem[]>([]);
  const [statusFilter, setStatusFilter] = useState<EventStatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    let active = true;
    fetchEventsPageData()
      .then((data) => {
        if (!active) return;
        setEvents(data.events);
        setNewsItems(data.news);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return events.filter((event) => {
      const resolvedStatus = resolveEventStatus(event);
      if (statusFilter === 'upcoming' && resolvedStatus !== 'Upcoming') {
        return false;
      }
      if (statusFilter === 'past' && resolvedStatus !== 'Completed') {
        return false;
      }

      if (
        categoryFilter !== 'all' &&
        event.category.toLowerCase() !== categoryFilter.toLowerCase()
      ) {
        return false;
      }

      if (query) {
        const searchable = [
          event.title,
          event.category,
          event.shortDescription,
          event.venue ?? '',
          event.eventDate,
        ]
          .join(' ')
          .toLowerCase();
        if (!searchable.includes(query)) {
          return false;
        }
      }

      return true;
    });
  }, [categoryFilter, events, searchQuery, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedEvents = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredEvents.slice(start, start + PAGE_SIZE);
  }, [filteredEvents, safePage]);

  const hasActiveFilters =
    statusFilter !== 'all' ||
    categoryFilter !== 'all' ||
    searchQuery.trim().length > 0;

  const handleClearAll = () => {
    setStatusFilter('all');
    setCategoryFilter('all');
    setSearchQuery('');
    setCurrentPage(1);
  };

  return (
    <>
      {/* CONTAINER 1: Events Header, Filter Bar & Three-Column Event Card Grid */}
      <section
        aria-labelledby="events-page-heading"
        className="bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Header */}
          <header className="border-b border-[#E5E7EB] pb-8">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6B7280]"
            >
              <Link to="/" className="hover:text-[#174B78]">
                Home
              </Link>
              <span aria-hidden="true">&gt;</span>
              <span className="font-semibold text-[#174B78]">Events</span>
            </nav>

            <h1
              id="events-page-heading"
              className="mt-4 text-3xl font-bold tracking-tight text-[#174B78] sm:text-4xl"
            >
              Events
            </h1>

            <p className="mt-3 max-w-2xl text-[15.5px] leading-[1.7] text-[#4B5563]">
              Discover the events, activities and experiences that bring the DELFORD
              school community together.
            </p>
          </header>

          {/* Filter Bar */}
          <div
            role="region"
            aria-label="Filter school events"
            className="mt-8 flex flex-col gap-4 border-b border-[#E5E7EB] pb-6 lg:flex-row lg:items-center lg:justify-between"
          >
            {/* Left: Status Filter Buttons + Clear all */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setStatusFilter('all');
                  setCurrentPage(1);
                }}
                aria-pressed={statusFilter === 'all'}
                className={`inline-flex min-h-[44px] items-center justify-center rounded-lg border px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer sm:min-h-[40px] ${
                  statusFilter === 'all'
                    ? 'border-[#174B78] bg-[#174B78] text-white'
                    : 'border-[#D1D5DB] bg-white text-[#174B78] hover:border-[#174B78]'
                }`}
              >
                All Events
              </button>

              <button
                type="button"
                onClick={() => {
                  setStatusFilter('upcoming');
                  setCurrentPage(1);
                }}
                aria-pressed={statusFilter === 'upcoming'}
                className={`inline-flex min-h-[44px] items-center justify-center rounded-lg border px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer sm:min-h-[40px] ${
                  statusFilter === 'upcoming'
                    ? 'border-[#174B78] bg-[#174B78] text-white'
                    : 'border-[#D1D5DB] bg-white text-[#174B78] hover:border-[#174B78]'
                }`}
              >
                Upcoming Events
              </button>

              <button
                type="button"
                onClick={() => {
                  setStatusFilter('past');
                  setCurrentPage(1);
                }}
                aria-pressed={statusFilter === 'past'}
                className={`inline-flex min-h-[44px] items-center justify-center rounded-lg border px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer sm:min-h-[40px] ${
                  statusFilter === 'past'
                    ? 'border-[#174B78] bg-[#174B78] text-white'
                    : 'border-[#D1D5DB] bg-white text-[#174B78] hover:border-[#174B78]'
                }`}
              >
                Past Events
              </button>

              <button
                type="button"
                onClick={handleClearAll}
                disabled={!hasActiveFilters}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg px-3 py-2 text-sm font-medium text-[#6B7280] underline-offset-4 hover:text-[#174B78] hover:underline disabled:cursor-default disabled:opacity-50 disabled:no-underline whitespace-nowrap shrink-0 cursor-pointer sm:min-h-[40px]"
              >
                Clear all
              </button>
            </div>

            {/* Right: Search Events + Category Dropdown */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search Events"
                  aria-label="Search Events"
                  className="min-h-[44px] w-full rounded-lg border border-[#D1D5DB] bg-white pl-9 pr-3 text-sm text-[#12263A] placeholder:text-[#6B7280] focus:border-[#174B78] sm:min-h-[40px]"
                />
              </div>

              <div className="w-full sm:w-56">
                <select
                  value={categoryFilter}
                  onChange={(e) => {
                    setCategoryFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  aria-label="Filter events by category"
                  className="min-h-[44px] w-full rounded-lg border border-[#D1D5DB] bg-white px-3 text-sm text-[#12263A] focus:border-[#174B78] sm:min-h-[40px]"
                >
                  <option value="all">All Categories</option>
                  {EVENT_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Three-Column Event Card Grid */}
          <div className="mt-8">
            {loading ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {[0, 1, 2].map((idx) => (
                  <div
                    key={idx}
                    className="h-80 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB]"
                  />
                ))}
              </div>
            ) : paginatedEvents.length > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {paginatedEvents.map((event) => {
                    const statusLabel = resolveEventStatus(event);
                    return (
                      <article
                        key={event.id}
                        className="flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white"
                      >
                        <MediaFrame
                          src={event.coverImageUrl ?? ''}
                          alt={event.title}
                          fallbackTitle={event.title}
                          className="aspect-video w-full"
                        />

                        <div className="flex flex-1 flex-col p-6">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#6B7280]">
                            <span className="uppercase tracking-wider text-[#2E8B57]">
                              {event.category}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span
                              className={
                                statusLabel === 'Upcoming'
                                  ? 'font-semibold text-[#B96B45]'
                                  : 'text-[#4B5563]'
                              }
                            >
                              {statusLabel}
                            </span>
                          </div>

                          <h2 className="mt-2.5 text-lg font-bold leading-snug text-[#174B78]">
                            {event.title}
                          </h2>

                          <dl className="mt-3 space-y-1.5 text-xs text-[#4B5563]">
                            <div className="flex items-center gap-2 tabular-nums">
                              <Calendar
                                className="h-3.5 w-3.5 shrink-0 text-[#174B78]"
                                aria-hidden="true"
                              />
                              <dt className="sr-only">Date</dt>
                              <dd>{event.eventDate}</dd>
                            </div>

                            {event.eventTime && (
                              <div className="flex items-center gap-2 tabular-nums">
                                <Clock
                                  className="h-3.5 w-3.5 shrink-0 text-[#174B78]"
                                  aria-hidden="true"
                                />
                                <dt className="sr-only">Time</dt>
                                <dd>{event.eventTime}</dd>
                              </div>
                            )}

                            {event.venue && (
                              <div className="flex items-center gap-2">
                                <MapPin
                                  className="h-3.5 w-3.5 shrink-0 text-[#2E8B57]"
                                  aria-hidden="true"
                                />
                                <dt className="sr-only">Venue</dt>
                                <dd>{event.venue}</dd>
                              </div>
                            )}
                          </dl>

                          <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4B5563]">
                            {event.shortDescription}
                          </p>

                          <div className="mt-5 border-t border-[#E5E7EB] pt-4">
                            <Link
                              to={`/events/${event.slug}`}
                              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
                            >
                              <span>View Details</span>
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {totalPages > 1 && (
                  <nav
                    aria-label="Events pagination"
                    className="mt-10 flex items-center justify-between border-t border-[#E5E7EB] pt-6"
                  >
                    <p className="text-xs font-medium text-[#6B7280] tabular-nums">
                      Page {safePage} of {totalPages}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        disabled={safePage === 1}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2 text-xs font-semibold text-[#174B78] hover:border-[#174B78] disabled:cursor-default disabled:opacity-45 cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        <span>Previous</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setCurrentPage((p) => Math.min(totalPages, p + 1))
                        }
                        disabled={safePage === totalPages}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2 text-xs font-semibold text-[#174B78] hover:border-[#174B78] disabled:cursor-default disabled:opacity-45 cursor-pointer"
                      >
                        <span>Next</span>
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </nav>
                )}
              </>
            ) : (
              <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-8 sm:p-10">
                <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#174B78]">
                      <Calendar className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-[#174B78]">
                        {hasActiveFilters
                          ? 'No matching events found'
                          : 'No published events available yet'}
                      </h2>
                      <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#4B5563]">
                        {hasActiveFilters
                          ? 'No school events matched your selected filter or search criteria. Clear your filters to view all published events.'
                          : 'Upcoming and past school events published by DELFORD Public School administrators will appear here automatically with dates, venues, and photographs.'}
                      </p>
                    </div>
                  </div>

                  {hasActiveFilters ? (
                    <button
                      type="button"
                      onClick={handleClearAll}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#174B78] bg-white px-5 py-2 text-sm font-semibold text-[#174B78] hover:bg-[#174B78] hover:text-white whitespace-nowrap shrink-0 cursor-pointer sm:min-h-[40px]"
                    >
                      Clear all filters
                    </button>
                  ) : (
                    <Link
                      to="/contact"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#174B78] bg-white px-5 py-2 text-sm font-semibold text-[#174B78] hover:bg-[#174B78] hover:text-white whitespace-nowrap shrink-0 sm:min-h-[40px]"
                    >
                      <span>Contact School Office</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CONTAINER 2: The DPS Experience Band */}
      <section
        aria-labelledby="dps-experience-band-heading"
        className="border-y border-[#E5E7EB] bg-[#FFF9EF] py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
              THE DPS EXPERIENCE
            </p>
            <h2
              id="dps-experience-band-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl"
            >
              LEARNING BEYOND THE CLASSROOM
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.7] text-[#4B5563]">
              Discover how experiences, participation and shared activities contribute
              to the development of every child.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {DPS_EXPERIENCE_BLOCKS.map((block) => (
              <Link
                key={block.id}
                to={block.to}
                className="flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white hover:border-[#174B78]/40"
              >
                <MediaFrame
                  src={block.imageSrc}
                  alt={block.imageAlt}
                  fallbackTitle={block.title}
                  className="aspect-video w-full"
                />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-sm font-bold tracking-wide text-[#174B78]">
                    {block.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5563]">
                    {block.progression}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2E8B57]">
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONTAINER 3: From DELFORD — News & School Updates */}
      <section
        aria-labelledby="from-delford-news-heading"
        className="bg-white py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
                FROM DELFORD
              </p>
              <h2
                id="from-delford-news-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl"
              >
                NEWS &amp; SCHOOL UPDATES
              </h2>
            </div>

            <Link
              to="/news"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57] whitespace-nowrap shrink-0"
            >
              <span>View All News</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {loading ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="h-72 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB]"
                />
              ))}
            </div>
          ) : newsItems.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {newsItems.slice(0, 3).map((story) => (
                <article
                  key={story.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white"
                >
                  {story.coverImageUrl && (
                    <MediaFrame
                      src={story.coverImageUrl}
                      alt={story.title}
                      fallbackTitle={story.title}
                      className="aspect-video w-full"
                    />
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-medium text-[#6B7280] tabular-nums">
                      {story.publishedDate}
                    </p>
                    <h3 className="mt-2 text-lg font-bold leading-snug text-[#174B78]">
                      {story.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5563]">
                      {story.shortDescription}
                    </p>
                    <div className="mt-5 border-t border-[#E5E7EB] pt-4">
                      <Link
                        to="/news"
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#174B78] hover:text-[#2E8B57]"
                      >
                        <span>READ MORE</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-8 sm:p-10">
              <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#174B78]">
                    <Newspaper className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#174B78]">
                      No published news updates yet
                    </h3>
                    <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#4B5563]">
                      Official circulars, notices, and school updates published by DELFORD
                      Public School will appear here automatically.
                    </p>
                  </div>
                </div>

                <Link
                  to="/news"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#174B78] bg-white px-5 py-2 text-sm font-semibold text-[#174B78] hover:bg-[#174B78] hover:text-white whitespace-nowrap shrink-0 sm:min-h-[40px]"
                >
                  <span>Visit News &amp; Announcements</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
