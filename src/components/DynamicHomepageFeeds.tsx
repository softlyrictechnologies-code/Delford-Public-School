import { Link } from 'react-router-dom';
import { ArrowRight, Award, Calendar, Images } from 'lucide-react';
import type {
  PublishedAchievement,
  PublishedEvent,
  PublishedGalleryAlbum,
} from '../services/contentFeedService';
import { MediaFrame } from './MediaFrame';

interface DynamicHomepageFeedsProps {
  loading: boolean;
  events: PublishedEvent[];
  achievements: PublishedAchievement[];
  albums: PublishedGalleryAlbum[];
}

export function DynamicHomepageFeeds({
  loading,
  events,
  achievements,
  albums,
}: DynamicHomepageFeedsProps) {
  return (
    <section
      id="school-updates"
      aria-labelledby="updates-feed-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2E8B57]">
              CAMPUS UPDATES
            </p>
            <h2
              id="updates-feed-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl lg:text-[2.25rem]"
            >
              Events, Achievements &amp; Photo Gallery
            </h2>
          </div>

          <Link
            to="/events"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57] whitespace-nowrap"
          >
            <span>View All Events</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Latest Events */}
        <div className="mt-10">
          {loading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="h-64 rounded-3xl border border-[#174B78]/10 bg-[#FAFBFD]"
                />
              ))}
            </div>
          ) : events.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {events.map((eventItem) => (
                <article
                  key={eventItem.id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white shadow-sm"
                >
                  {eventItem.coverImageUrl && (
                    <MediaFrame
                      src={eventItem.coverImageUrl}
                      alt={eventItem.title}
                      fallbackTitle={eventItem.title}
                      className="aspect-video w-full"
                    />
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-medium text-[#6B7280] tabular-nums">
                      <span className="font-semibold text-[#B96B45]">
                        {eventItem.eventDate}
                      </span>
                      <span aria-hidden="true" className="mx-2">
                        ·
                      </span>
                      <span>{eventItem.category}</span>
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-[#174B78]">
                      {eventItem.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5563]">
                      {eventItem.shortDescription}
                    </p>
                    <Link
                      to={`/events/${eventItem.slug}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
                    >
                      <span>View Event</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-[#174B78]/10 bg-[#FAFBFD] p-7 sm:p-8">
              <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF3F8] text-[#174B78]">
                    <Calendar className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#174B78]">
                      Upcoming &amp; Recent School Events
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                      Academic programmes, cultural celebrations, sports meets, and
                      parent engagement events published by DELFORD administrators appear
                      here automatically.
                    </p>
                  </div>
                </div>
                <Link
                  to="/events"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl bg-[#174B78] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#10375A] whitespace-nowrap shrink-0"
                >
                  <span>Visit Events Page</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Achievements & Gallery Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl border border-[#2E8B57]/15 bg-[#EDF5EA] p-7">
            <div>
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2E8B57]">
                  STUDENT HONOURS
                </p>
                <Award className="h-5 w-5 text-[#2E8B57]" aria-hidden="true" />
              </div>
              <h3 className="mt-2 text-xl font-bold text-[#174B78]">
                Achievements &amp; Results
              </h3>
              {achievements.length > 0 ? (
                <ul className="mt-4 space-y-3">
                  {achievements.slice(0, 3).map((item) => (
                    <li key={item.id} className="rounded-2xl bg-white p-4">
                      <p className="text-xs font-medium text-[#2E8B57]">
                        {item.achievementLevel} · {item.category}
                      </p>
                      <Link
                        to={`/achievements/${item.slug}`}
                        className="mt-1 block text-sm font-bold text-[#174B78] hover:underline"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                  Verified academic, sports, and cultural honours approved for sharing by
                  the school administration appear here with student privacy protection.
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-5 pt-4">
              <Link
                to="/achievements"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
              >
                <span>View Achievements</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/results"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
              >
                <span>Academic Results</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#174B78]/10 bg-[#EAF3F8] p-7">
            <div>
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#174B78]">
                  CAMPUS MOMENTS
                </p>
                <Images className="h-5 w-5 text-[#174B78]" aria-hidden="true" />
              </div>
              <h3 className="mt-2 text-xl font-bold text-[#174B78]">
                Photo Gallery &amp; Notices
              </h3>
              {albums.length > 0 ? (
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {albums.slice(0, 2).map((album) => (
                    <Link
                      key={album.id}
                      to={`/gallery/${album.slug}`}
                      className="overflow-hidden rounded-2xl bg-white"
                    >
                      {album.coverImageUrl && (
                        <MediaFrame
                          src={album.coverImageUrl}
                          alt={album.title}
                          fallbackTitle={album.title}
                          className="aspect-video w-full"
                        />
                      )}
                      <p className="p-2.5 text-xs font-semibold text-[#174B78]">
                        {album.title}
                      </p>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                  Browse curated campus photography across classrooms, laboratories,
                  arts studios, and outdoor lawns alongside official school notices.
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-5 pt-4">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
              >
                <span>Open Gallery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/news"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
              >
                <span>News &amp; Notices</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
