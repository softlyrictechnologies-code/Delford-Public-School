import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MapPin } from 'lucide-react';
import { MediaFrame } from '../../components/MediaFrame';
import { PageBanner } from '../../components/PageBanner';
import { SCHOOL_INFO } from '../../data/schoolData';
import { usePageSeo } from '../../hooks/usePageSeo';
import {
  fetchEventsPageData,
  type PublishedEvent,
} from '../../services/contentFeedService';

export function EventDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [loading, setLoading] = useState(true);
  const [eventItem, setEventItem] = useState<PublishedEvent | null>(null);

  useEffect(() => {
    let active = true;
    fetchEventsPageData()
      .then((data) => {
        if (!active) return;
        const match = data.events.find((item) => item.slug === slug) ?? null;
        setEventItem(match);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  usePageSeo({
    title: eventItem
      ? `${eventItem.title} – Events – ${SCHOOL_INFO.name}`
      : `School Event – ${SCHOOL_INFO.name}`,
    description:
      eventItem?.shortDescription ??
      `School event details at ${SCHOOL_INFO.name}, ${SCHOOL_INFO.location}.`,
    path: slug ? `/events/${slug}` : '/events',
  });

  return (
    <>
      <PageBanner
        eyebrow="CAMPUS CALENDAR"
        title={eventItem ? eventItem.title : 'School Event Details'}
        description={
          eventItem
            ? eventItem.shortDescription
            : `Published details for school community events at ${SCHOOL_INFO.name}.`
        }
        breadcrumbs={[
          { label: 'Events', to: '/events' },
          { label: eventItem ? eventItem.title : 'Event Details' },
        ]}
        surface="white"
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="h-64 rounded-3xl border border-[#174B78]/10 bg-[#FAFAFA]" />
          ) : eventItem ? (
            <article className="overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white">
              {eventItem.coverImageUrl && (
                <MediaFrame
                  src={eventItem.coverImageUrl}
                  alt={eventItem.title}
                  fallbackTitle={eventItem.title}
                  className="aspect-video w-full border-b border-[#E5E7EB]"
                />
              )}

              <div className="p-7 sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2E8B57]">
                  {eventItem.category}
                </p>

                <dl className="mt-4 flex flex-wrap gap-6 border-b border-[#E5E7EB] pb-6 text-sm text-[#374151]">
                  <div className="flex items-center gap-2 tabular-nums">
                    <Calendar className="h-4 w-4 text-[#174B78]" aria-hidden="true" />
                    <dt className="sr-only">Date</dt>
                    <dd>{eventItem.eventDate}</dd>
                  </div>
                  {eventItem.eventTime && (
                    <div className="flex items-center gap-2 tabular-nums">
                      <Clock className="h-4 w-4 text-[#174B78]" aria-hidden="true" />
                      <dt className="sr-only">Time</dt>
                      <dd>{eventItem.eventTime}</dd>
                    </div>
                  )}
                  {eventItem.venue && (
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
                      <dt className="sr-only">Venue</dt>
                      <dd>{eventItem.venue}</dd>
                    </div>
                  )}
                </dl>

                <p className="mt-6 text-[15.5px] leading-[1.78] text-[#374151]">
                  {eventItem.shortDescription}
                </p>
              </div>
            </article>
          ) : (
            <div className="rounded-3xl border border-[#174B78]/10 bg-[#FAFAFA] p-8 sm:p-10">
              <h2 className="text-xl font-bold text-[#174B78]">
                Event Record Not Currently Published
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                The requested event record is either archived or awaiting publication by
                the school office. Return to the Events directory to browse all active
                listings.
              </p>
              <Link
                to="/events"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#174B78] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#10375A]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to All Events</span>
              </Link>
            </div>
          )}

          {eventItem && (
            <div className="mt-8">
              <Link
                to="/events"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to All Events</span>
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
