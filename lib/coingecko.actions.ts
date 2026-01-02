'use server';



import qs from 'query-string';

const BASE_URL = process.env.COINGECKO_BASE_URL;
const API_KEY = process.env.COINGECKO_API_KEY;

if (!BASE_URL) throw new Error('Could not get base url');

// Determine which API header to use based on the base URL
const isProAPI = BASE_URL.includes('pro-api.coingecko.com');
const isFreeAPI = BASE_URL.includes('api.coingecko.com');
const API_HEADER_NAME = isProAPI ? 'x-cg-pro-api-key' : 'x-cg-demo-api-key';

// For free API, API key is optional (only needed for higher rate limits)
// For Pro API, API key is required
if (isProAPI && !API_KEY) {
  throw new Error('API key is required for Pro API');
}

export async function fetcher<T>(
  endpoint: string,
  params?: QueryParams,
  revalidate = 60,
): Promise<T> {
  // Remove leading slash from endpoint if present to avoid double slashes
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint;
  
  // For free API, add API key as query parameter if available (for higher rate limits)
  // For Pro API, API key goes in header
  const queryParams: QueryParams = { ...params };
  if (isFreeAPI && API_KEY) {
    queryParams.x_cg_demo_api_key = API_KEY;
  }
  
  const url = qs.stringifyUrl(
    {
      url: `${BASE_URL}/${cleanEndpoint}`,
      query: queryParams,
    },
    { skipEmptyString: true, skipNull: true },
  );

  // For free API, don't send API key header (use query parameter instead)
  // For Pro API, always send the API key header
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  
  if (API_KEY && isProAPI) {
    // Pro API requires API key in header
    headers[API_HEADER_NAME] = API_KEY;
  }

  const response = await fetch(url, {
    headers,
    next: { revalidate },
  });

  if (!response.ok) {
    let errorMessage = response.statusText;
    try {
      const errorBody: CoinGeckoErrorBody = await response.json();
      // Try to extract error message from various possible fields
      if (typeof errorBody.error === 'string') {
        errorMessage = errorBody.error;
      } else if (typeof errorBody === 'object' && errorBody !== null) {
        // If errorBody itself is an object, try to stringify it properly
        const errorStr = JSON.stringify(errorBody);
        if (errorStr !== '{}') {
          errorMessage = errorStr;
        }
      }
    } catch (e) {
      // If JSON parsing fails, use status text
      errorMessage = response.statusText;
    }
    
    console.error(`CoinGecko API Error - URL: ${url}, Status: ${response.status}, Error:`, errorMessage);
    console.error(`API Key Header: ${API_HEADER_NAME}, Base URL: ${BASE_URL}`);

    throw new Error(`API Error: ${response.status}: ${errorMessage}`);
  }

  return response.json();
}

export async function getPools(
  id: string,
  network?: string | null,
  contractAddress?: string | null,
): Promise<PoolData> {
  const fallback: PoolData = {
    id: '',
    address: '',
    name: '',
    network: '',
  };

  if (network && contractAddress) {
    try {
      const poolData = await fetcher<{ data: PoolData[] }>(
        `/onchain/networks/${network}/tokens/${contractAddress}/pools`,
      );

      return poolData.data?.[0] ?? fallback;
    } catch (error) {
      console.log(error);
      return fallback;
    }
  }

  try {
    const poolData = await fetcher<{ data: PoolData[] }>('/onchain/search/pools', { query: id });

    return poolData.data?.[0] ?? fallback;
  } catch {
    return fallback;
  }
}
