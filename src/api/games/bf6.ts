import { TrackerGGClient } from '../../client/BaseClient';
import { TRACKER_API_V2 } from './constants';
import { BF6Platform, SearchResponse, SystemStatusResponse } from './types';

export class BF6API {
  constructor(private client: TrackerGGClient) {}

  /**
   * Search for Battlefield 6 players
   * @param gamertag Player gamertag to search for
   * @param platform Platform (psn, xbl, origin)
   */
  async searchPlayer(gamertag: string, platform: BF6Platform): Promise<SearchResponse> {
    if (!['psn', 'xbl', 'origin'].includes(platform)) {
      throw new Error('Invalid platform provided');
    }
    return this.client.get<SearchResponse>(
      `${TRACKER_API_V2}/bf6/standard/search`,
      { query: gamertag, platform, autocomplete: true }
    );
  }

  /**
   * Get Battlefield 6 system status
   */
  async getSystemStatus(): Promise<SystemStatusResponse> {
    return this.client.get<SystemStatusResponse>(`${TRACKER_API_V2}/bf6/system-status`);
  }
}
