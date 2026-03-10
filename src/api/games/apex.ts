import { TrackerGGClient } from '../../client/BaseClient';
import { TRACKER_API_V2 } from './constants';
import {
  ApexPlatform,
  ApexPlayerStatsResponse,
  PlayerStatsParams,
  SearchResponse,
  SystemStatusResponse
} from './types';

export class ApexAPI {
  constructor(private client: TrackerGGClient) {}

  /**
   * Get Apex Legends player stats
   * @param platform Platform (origin, psn, xbl)
   * @param identifier Player username
   * @param params Additional parameters
   */
  async getPlayerStats(
    platform: ApexPlatform,
    identifier: string,
    params?: PlayerStatsParams
  ): Promise<ApexPlayerStatsResponse> {
    if (!['origin', 'xbl', 'psn'].includes(platform)) {
      throw new Error('Invalid platform provided');
    }
    const endpoint = `apex/standard/profile/${platform}/${encodeURIComponent(identifier)}`;
    return this.client.get<ApexPlayerStatsResponse>(endpoint, params);
  }

  /**
   * Search for Apex Legends players
   * @param gamertag Player gamertag to search for
   * @param platform Platform (origin, xbl, psn)
   */
  async searchPlayer(gamertag: string, platform: ApexPlatform): Promise<SearchResponse> {
    if (!['origin', 'xbl', 'psn'].includes(platform)) {
      throw new Error('Invalid platform provided');
    }
    return this.client.get<SearchResponse>(
      `${TRACKER_API_V2}/apex/standard/search`,
      { query: gamertag, platform, autocomplete: true }
    );
  }

  /**
   * Get Apex Legends system status
   */
  async getSystemStatus(): Promise<SystemStatusResponse> {
    return this.client.get<SystemStatusResponse>(`${TRACKER_API_V2}/apex/system-status`);
  }
}
