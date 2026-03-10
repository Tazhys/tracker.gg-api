import { TrackerGGClient, TrackerGGClientConfig } from './client/BaseClient';
import { ApexAPI } from './api/games/apex';
import { BF6API } from './api/games/bf6';
import { WarzoneAPI } from './api/games/warzone';
import { FortniteAPI } from './api/games/fortnite';
import { MarvelRivalsAPI } from './api/games/marvel-rivals';
import { CSGOAPI } from './api/games/csgo';
import { OverwatchAPI } from './api/games/overwatch';
import { SplitgateAPI } from './api/games/splitgate';

/**
 * Main API client for interacting with the Tracker.gg API.
 * Provides per-game access to stats, search, and system-status endpoints.
 */
export class TrackerGGAPI {
  public apex: ApexAPI;
  public bf6: BF6API;
  public warzone: WarzoneAPI;
  public fortnite: FortniteAPI;
  public marvelRivals: MarvelRivalsAPI;
  public csgo: CSGOAPI;
  public overwatch: OverwatchAPI;
  public splitgate: SplitgateAPI;

  constructor(config: TrackerGGClientConfig = {}) {
    const client = new TrackerGGClient(config);
    this.apex = new ApexAPI(client);
    this.bf6 = new BF6API(client);
    this.warzone = new WarzoneAPI(client);
    this.fortnite = new FortniteAPI(client);
    this.marvelRivals = new MarvelRivalsAPI(client);
    this.csgo = new CSGOAPI(client);
    this.overwatch = new OverwatchAPI(client);
    this.splitgate = new SplitgateAPI(client);
  }
}

export {
  TrackerGGClient,
  ApexAPI,
  BF6API,
  WarzoneAPI,
  FortniteAPI,
  MarvelRivalsAPI,
  CSGOAPI,
  OverwatchAPI,
  SplitgateAPI
};

export * from './types';
export * from './api/games/types';
