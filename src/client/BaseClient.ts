import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';

/**
 * Configuration options for the Tracker.gg API client.
 */
export interface TrackerGGClientConfig {
    /** Base URL for API requests. Defaults to 'https://public-api.tracker.gg/v2/' */
    baseURL?: string;
    /** Your Tracker.gg API key */
    apiKey?: string;
    /** Request timeout in milliseconds. Defaults to 10000 */
    timeout?: number;
    /** Number of retry attempts for failed requests. Defaults to 3 */
    retries?: number;
    /** Delay between retries in milliseconds. Defaults to 1000 */
    retryDelay?: number;
}

/**
 * Base HTTP client for making requests to the Tracker.gg API.
 * Handles retries, error handling, and request configuration.
 */
export class TrackerGGClient {
    private client: AxiosInstance;
    private retries: number;
    private retryDelay: number;
    private apiKey?: string;

    constructor(config: TrackerGGClientConfig = {}) {
        this.apiKey = config.apiKey;

        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        };

        // Add API key to headers if provided
        if (this.apiKey) {
            headers['TRN-Api-Key'] = this.apiKey;
        }

        this.client = axios.create({
            baseURL: config.baseURL || 'https://public-api.tracker.gg/v2/',
            timeout: config.timeout || 10000,
            headers
        });

        this.retries = config.retries || 3;
        this.retryDelay = config.retryDelay || 1000;

        // Add response interceptor for error handling
        this.client.interceptors.response.use(
            (response) => response,
            async (error: AxiosError) => {
                if (error.response?.status) {
                    this.handleAPIError(error.response.status);
                }

                // Retry logic for rate limits and server errors
                if (error.response?.status === 429 || (error.response?.status && error.response.status >= 500)) {
                    return this.retryRequest(error.config!);
                }
                throw error;
            }
        );
    }

    private handleAPIError(status: number): never {
        switch (status) {
            case 401:
                throw new Error("API Key invalid");
            case 451:
                throw new Error("Invalid parameters supplied");
            case 404:
                throw new Error("Username provided is non-existent on tracker.gg");
            case 429:
                throw new Error("You have hit a rate-limit, slow down");
            case 503:
                throw new Error("The request has been stopped, tracker.gg is either down for maintenance or overloaded");
            case 400:
                throw new Error("Bad request, you are probably not supplying a correct username or ID");
            default:
                throw new Error(`API Error: ${status}`);
        }
    }

    private async retryRequest(config: AxiosRequestConfig, retryCount = 0): Promise<AxiosResponse> {
        if (retryCount >= this.retries) {
            throw new Error(`Max retries (${this.retries}) exceeded`);
        }

        await new Promise(resolve => setTimeout(resolve, this.retryDelay * Math.pow(2, retryCount)));

        try {
            return await this.client.request(config);
        } catch (error) {
            return this.retryRequest(config, retryCount + 1);
        }
    }

    async get<T>(endpoint: string, params?: Record<string, any>): Promise<T> {
        const response: AxiosResponse<T> = await this.client.get(endpoint, { params });
        return response.data;
    }

    // Set API key after initialization
    setApiKey(apiKey: string): void {
        this.apiKey = apiKey;
        this.client.defaults.headers.common['TRN-Api-Key'] = apiKey;
    }
}