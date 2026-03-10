import { TrackerGGClient } from '../../client/BaseClient';
import { TRACKER_API_V2 } from './constants';
import { SearchResponse, SystemStatusResponse } from './types';

export class MarvelRivalsAPI {
  constructor(private client: TrackerGGClient) {}

  /**
   * Search for Marvel Rivals players
   * @param gamertag Player gamertag to search for
   */
  async searchPlayer(gamertag: string): Promise<SearchResponse> {
    return this.client.get<SearchResponse>(
      `${TRACKER_API_V2}/marvel-rivals/standard/search`,
      { query: gamertag, platform: 'ign', autocomplete: true }
    );
  }

  /**
   * Get Marvel Rivals system status
   */
  async getSystemStatus(): Promise<SystemStatusResponse> {
    return this.client.get<SystemStatusResponse>(`${TRACKER_API_V2}/marvel-rivals/system-status`);
  }
}
