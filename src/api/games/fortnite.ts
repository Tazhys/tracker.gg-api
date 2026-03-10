import { TrackerGGClient } from '../../client/BaseClient';
import { TRACKER_API_V1, TRACKER_API_V2, FORTNITE_TRACKER_API_V2 } from './constants';
import { SearchResponse, SystemStatusResponse, FortniteProfileBadgesResponse } from './types';

export class FortniteAPI {
  constructor(private client: TrackerGGClient) {}

  /**
   * Search for Fortnite players (Epic Games platform only)
   * @param gamertag Player gamertag to search for
   */
  async searchPlayer(gamertag: string): Promise<SearchResponse> {
    return this.client.get<SearchResponse>(
      `${FORTNITE_TRACKER_API_V2}/fortnite/standard/search`,
      { query: gamertag, platform: 'epic', autocomplete: true }
    );
  }

  /**
   * Get Fortnite system status
   */
  async getSystemStatus(): Promise<SystemStatusResponse> {
    return this.client.get<SystemStatusResponse>(`${TRACKER_API_V2}/fortnite/system-status`);
  }

  /**
   * Get all Fortnite profile badge definitions
   */
  async getProfileBadges(): Promise<FortniteProfileBadgesResponse> {
    return this.client.get<FortniteProfileBadgesResponse>(
      `${TRACKER_API_V1}/fortnite/awards/profile/badges`
    );
  }
}
