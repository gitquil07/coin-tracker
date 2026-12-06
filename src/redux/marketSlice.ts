import type { MarketCoin } from "../types/conigecko";

const MARKET_LIST_ON_LOAD = "MARKET_LIST_ON_LOAD" as const;
const MARKET_LIST_ON_ERROR = "MARKET_LIST_ON_ERROR" as const;
const MARKET_LIST_ON_SUCCESS = "MARKET_LIST_ON_SUCCESS" as const;

export const marketListOnLoad = () => {
  return {
    type: MARKET_LIST_ON_LOAD,
    payload: { loading: true, data: null, error: null },
  };
};

export const marketListOnError = (error: string) => {
  return {
    type: MARKET_LIST_ON_ERROR,
    payload: { loading: false, error, data: null },
  };
};

export const marketListOnSuccess = (data: MarketCoin[]) => {
  return {
    type: MARKET_LIST_ON_SUCCESS,
    payload: { loading: false, data, error: null },
  };
};

type MarketListAction =
  | ReturnType<typeof marketListOnLoad>
  | ReturnType<typeof marketListOnSuccess>
  | ReturnType<typeof marketListOnError>;

export interface MarketListState {
  data: MarketCoin[] | null;
  loading: boolean;
  error: string | null;
}

const initialState: MarketListState = {
  data: null,
  loading: false,
  error: null,
};

export const marketListReducer = (
  state: MarketListState = initialState,
  action: MarketListAction,
) => {
  switch (action.type) {
    case MARKET_LIST_ON_LOAD:
    case MARKET_LIST_ON_SUCCESS:
    case MARKET_LIST_ON_ERROR:
      return {
        ...state,
        ...action.payload,
      };
    default:
      return state;
  }
};
