export type ApiClientOptions = {
  baseUrl?: string;
};

export type RequestOptions = Omit<RequestInit, 'body'> & {
  body?: unknown;
};

const DEFAULT_API_URL = 'http://localhost:13090';

export class ApiClient {
  private readonly baseUrl: string;

  constructor(options: ApiClientOptions = {}) {
    this.baseUrl =
      options.baseUrl ?? import.meta.env.VITE_API_URL ?? DEFAULT_API_URL;
  }

  async request<TResponse>(
    path: string,
    options: RequestOptions = {},
  ): Promise<TResponse> {
    const response = await fetch(`${this.baseUrl}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      body:
        options.body === undefined ? undefined : JSON.stringify(options.body),
    });

    if (!response.ok) {
      throw new Error(`Erro na requisição: ${response.status}`);
    }

    return response.json() as Promise<TResponse>;
  }
}

export const apiClient = new ApiClient();
