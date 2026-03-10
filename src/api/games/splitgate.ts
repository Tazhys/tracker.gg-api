import { TrackerGGClient } from '../../client/BaseClient';
import { SplitgatePlayerStatsResponse, PlayerStatsParams } from './types';

export class SplitgateAPI {
  constructor(private client: TrackerGGClient) {}

  /**
   * Get Splitgate player stats
   * @param identifier Steam64ID
   * @param params Additional parameters
   */
  async getPlayerStats(
    identifier: string,
    params?: PlayerStatsParams
  ): Promise<SplitgatePlayerStatsResponse> {
    if (!/^[0-9]{17}$/.test(identifier)) {
      throw new Error('Not a valid Steam64ID');
    }
    const endpoint = `splitgate/standard/profile/steam/${identifier}`;
    return this.client.get<SplitgatePlayerStatsResponse>(endpoint, params);
  }
}
