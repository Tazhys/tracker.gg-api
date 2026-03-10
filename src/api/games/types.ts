// Re-export shared platform and response types from the central types module
export type {
  ApexPlatform,
  OverwatchPlatform,
  BF6Platform,
  WarzonePlatform,
  SearchResult,
  SearchResponse,
  SystemStatusData,
  SystemStatusResponse,
  FortniteProfileBadge,
  FortniteProfileBadgesResponse
} from '../../types';

export type SteamPlatform = 'steam';
export type FortnitePlatform = 'epic';
export type MarvelRivalsPlatform = 'ign';

/**
 * Platform information from API response
 */
export interface PlatformInfo {
  platformSlug: string;
  platformUserId: string;
  platformUserHandle: string;
  platformUserIdentifier: string;
  avatarUrl: string;
  additionalParameters: any | null;
}

/**
 * Stats segment from API response
 */
export interface StatsSegment {
  type: 'overview' | 'recon' | 'weapon' | string;
  attributes: Record<string, any>;
  metadata: Record<string, any>;
  stats: Record<string, any>;
  expiryDate?: string;
}

/**
 * Base response structure for all player stats
 */
export interface TrackerResponse<T = any> {
  data: T;
}

/**
 * Player stats response structure
 */
export interface PlayerStatsData {
  platformInfo: PlatformInfo;
  userInfo?: any;
  metadata: Record<string, any>;
  segments: StatsSegment[];
  availableSegments: StatsSegment[];
  expiryDate?: string;
}

/**
 * Apex Legends specific response
 */
export interface ApexPlayerStatsResponse {
  data: PlayerStatsData;
}

/**
 * CS:GO specific response
 */
export interface CSGOPlayerStatsResponse {
  data: PlayerStatsData;
}

/**
 * Overwatch specific response
 */
export interface OverwatchPlayerStatsResponse {
  data: PlayerStatsData;
}

/**
 * Splitgate specific response
 */
export interface SplitgatePlayerStatsResponse {
  data: PlayerStatsData;
}

/**
 * Query parameters for player stats
 */
export interface PlayerStatsParams {
  /** Optional season parameter */
  season?: string;
  /** Optional game mode parameter */
  mode?: string;
}
