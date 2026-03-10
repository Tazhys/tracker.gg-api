/**
 * Supported platforms for Apex Legends
 */
export type ApexPlatform = 'origin' | 'xbl' | 'psn';

/**
 * Supported platforms for Overwatch
 */
export type OverwatchPlatform = 'battlenet' | 'psn' | 'xbl';

/**
 * Supported platforms for Battlefield 6
 */
export type BF6Platform = 'psn' | 'xbl' | 'origin';

/**
 * Supported platforms for Call of Duty: Warzone
 */
export type WarzonePlatform = 'psn' | 'xbl' | 'battle';

/**
 * Generic segment/stats structure
 */
export interface Segment {
  type: string;
  attributes?: Record<string, any>;
  metadata?: Record<string, any>;
  stats?: Record<string, any>;
}

/**
 * Metadata structure
 */
export interface Metadata {
  [key: string]: any;
}

/**
 * Error response from the API
 */
export interface APIError {
  response: {
    status: number;
    data?: any;
  };
}

/**
 * Configuration options for TrackerClient
 */
export interface TrackerOptions {
  apiKey: string;
}

/**
 * A single player search result
 */
export interface SearchResult {
  platformSlug: string;
  platformUserId: string;
  platformUserHandle: string;
  platformUserIdentifier: string;
  avatarUrl: string | null;
  additionalParameters: any | null;
}

/**
 * Response structure for player search endpoints
 */
export interface SearchResponse {
  data: SearchResult[];
}

/**
 * System status data
 */
export interface SystemStatusData {
  status: string;
  title: string;
}

/**
 * Response structure for system-status endpoints
 */
export interface SystemStatusResponse {
  data: SystemStatusData;
}

/**
 * A single Fortnite profile badge
 */
export interface FortniteProfileBadge {
  key: string;
  title: string;
  imageUrl: string;
  type: string;
}

/**
 * Response structure for Fortnite profile badges endpoint
 */
export interface FortniteProfileBadgesResponse {
  data: FortniteProfileBadge[];
}
