import { TrackerGGClient } from '../../client/BaseClient';
import { TRACKER_API_V2 } from './constants';
import { WarzonePlatform, SearchResponse, SystemStatusResponse } from './types';

export class WarzoneAPI {
  constructor(private client: TrackerGGClient) {}

  /**
   * Search for Call of Duty: Warzone players
   * @param gamertag Player gamertag to search for
   * @param platform Platform (psn, xbl, battle)
   */
  async searchPlayer(gamertag: string, platform: WarzonePlatform): Promise<SearchResponse> {
    if (!['psn', 'xbl', 'battle'].includes(platform)) {
      throw new Error('Invalid platform provided');
    }
    return this.client.get<SearchResponse>(
      `${TRACKER_API_V2}/warzone/standard/search`,
      { query: gamertag, platform, autocomplete: true }
    );
  }

  /**
   * Get Call of Duty: Warzone system status
   */
  async getSystemStatus(): Promise<SystemStatusResponse> {
    return this.client.get<SystemStatusResponse>(`${TRACKER_API_V2}/warzone/system-status`);
  }
}
