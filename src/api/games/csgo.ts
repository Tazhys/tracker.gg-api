import { TrackerGGClient } from '../../client/BaseClient';
import { CSGOPlayerStatsResponse, PlayerStatsParams } from './types';

export class CSGOAPI {
  constructor(private client: TrackerGGClient) {}

  /**
   * Get CS:GO player stats
   * @param identifier Steam64ID
   * @param params Additional parameters
   */
  async getPlayerStats(
    identifier: string,
    params?: PlayerStatsParams
  ): Promise<CSGOPlayerStatsResponse> {
    if (!/^[0-9]{17}$/.test(identifier)) {
      throw new Error('Not a valid Steam64ID');
    }
    const endpoint = `csgo/standard/profile/steam/${identifier}`;
    return this.client.get<CSGOPlayerStatsResponse>(endpoint, params);
  }
}
