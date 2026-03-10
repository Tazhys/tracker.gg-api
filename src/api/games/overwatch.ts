import { TrackerGGClient } from '../../client/BaseClient';
import { OverwatchPlatform, OverwatchPlayerStatsResponse, PlayerStatsParams } from './types';

export class OverwatchAPI {
  constructor(private client: TrackerGGClient) {}

  /**
   * Get Overwatch player stats
   * @param platform Platform (battlenet, psn, xbl)
   * @param identifier Player identifier
   * @param params Additional parameters
   */
  async getPlayerStats(
    platform: OverwatchPlatform,
    identifier: string,
    params?: PlayerStatsParams
  ): Promise<OverwatchPlayerStatsResponse> {
    if (!['battlenet', 'psn', 'xbl'].includes(platform)) {
      throw new Error('Invalid platform provided');
    }
    // Handle Battle.net special characters
    const formattedIdentifier = platform === 'battlenet'
      ? identifier.replace('#', '-')
      : identifier;

    const endpoint = `overwatch/standard/profile/${platform}/${encodeURIComponent(formattedIdentifier)}`;
    return this.client.get<OverwatchPlayerStatsResponse>(endpoint, params);
  }
}
