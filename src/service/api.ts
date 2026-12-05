import type {
  CoinInfo,
  MarketCoin,
  SearchResponse,
} from "./../types/conigecko";

const baseURL = "https://api.coingecko.com/api/v3";

const apis = {
  markets: `${baseURL}/coins/markets`,
  search: `${baseURL}/search`,
  coins: `${baseURL}/coins`,
};

class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

type QueryParams = Record<string, string | number | boolean>;

const makeURL = (baseUrl: string, params: QueryParams = {}): URL => {
  const url = new URL(baseUrl);
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, String(value));
  });

  return url;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const getErrorMessage = (body: unknown): string | undefined => {
  if (!isRecord(body)) return undefined;

  const { error, status } = body;

  if (typeof error === "string") return error;
  if (isRecord(status) && typeof status.error_message === "string") {
    return status.error_message;
  }

  return undefined;
};

const baseFetch = async <T>(
  url: URL,
  options: RequestInit = {},
): Promise<T> => {
  const res = await fetch(url, { ...options });
  const body: unknown = await res.json().catch(() => null);

  if (!res.ok) {
    throw new ApiError(
      res.status,
      getErrorMessage(body) ?? `${res.status} ${res.statusText}`,
    );
  }

  return body as T;
};

type MarketOrder =
  | "market_cap_desc"
  | "market_cap_asc"
  | "volume_desc"
  | "volume_asc"
  | "id_asc"
  | "id_desc";

interface FetchMarketsParams {
  page?: number;
  vs_currency?: string;
  sparkline?: boolean;
  order?: MarketOrder;
  per_page?: number;
  price_change_percentage?: string;
}

export const fetchMarkets = async ({
  page = 1,
  vs_currency = "usd",
  sparkline = false,
  order = "market_cap_desc",
  per_page = 10,
  price_change_percentage = "24h",
}: FetchMarketsParams = {}): Promise<MarketCoin[]> => {
  const url = makeURL(apis.markets, {
    page,
    order,
    sparkline,
    per_page,
    price_change_percentage,
    vs_currency,
  });

  return await baseFetch<MarketCoin[]>(url);
};

export const fetchCoinInfo = async (coin: string): Promise<CoinInfo> => {
  const url = makeURL(`${apis.coins}/${coin}`);

  return await baseFetch<CoinInfo>(url);
};

export const search = async (
  key: string,
  options: RequestInit = {},
): Promise<SearchResponse> => {
  const params = {
    query: key,
  };
  const url = makeURL(apis.search, params);

  return await baseFetch<SearchResponse>(url, options);
};
