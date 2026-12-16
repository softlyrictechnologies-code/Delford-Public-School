/**
 * Typed read-service interface for dynamic Firestore collections.
 * In Phase 1 (prior to Phase 3 Firebase provisioning), these functions return
 * empty arrays so zero fabricated events, student awards, or fake albums are ever
 * hardcoded into the homepage or public directory pages.
 * In Phase 3, these functions connect directly to Cloud Firestore queries.
 */

export interface PublishedEvent {
  id: string;
  title: string;
  slug: string;
  eventDate: string;
  eventTime?: string;
  venue?: string;
  status?: 'upcoming' | 'completed';
  category: string;
  academicYear: string;
  shortDescription: string;
  coverImageUrl?: string;
  isFeatured?: boolean;
}

export interface PublishedNewsItem {
  id: string;
  title: string;
  slug: string;
  publishedDate: string;
  shortDescription: string;
  coverImageUrl?: string;
}

export interface PublishedAchievement {
  id: string;
  title: string;
  slug: string;
  studentName?: string;
  studentNameApproved?: boolean;
  classSection?: string;
  competitionName: string;
  awardPosition: string;
  achievementLevel: string;
  category: string;
  achievementDate: string;
  description: string;
  certificateImageUrl?: string;
  isFeatured?: boolean;
}

export interface PublishedGalleryAlbum {
  id: string;
  title: string;
  slug: string;
  category: string;
  academicYear: string;
  eventDate: string;
  photoCount: number;
  coverImageUrl?: string;
}

export interface HomepageDynamicFeeds {
  events: PublishedEvent[];
  achievements: PublishedAchievement[];
  albums: PublishedGalleryAlbum[];
}

export interface EventsPageData {
  events: PublishedEvent[];
  news: PublishedNewsItem[];
}

export async function fetchHomepageFeeds(): Promise<HomepageDynamicFeeds> {
  // Phase 3 will replace this with bounded Firestore getDocs queries:
  // - events (status == 'published', orderBy eventDate desc, limit 3)
  // - achievements (status == 'published', orderBy achievementDate desc, limit 3)
  // - galleryAlbums (status == 'published', orderBy eventDate desc, limit 4)
  return {
    events: [],
    achievements: [],
    albums: [],
  };
}

export async function fetchEventsPageData(): Promise<EventsPageData> {
  // Phase 3 will query published events and published news updates from Cloud Firestore.
  // Returns empty arrays until Firestore is connected so zero fabricated items are shown.
  return {
    events: [],
    news: [],
  };
}
