import type { SearchResponse } from "../types/conigecko";

const SEARCH_ON_LOAD = "SEARCH_ON_LOAD" as const;
const SEARCH_ON_SUCCESS = "SEARCH_ON_SUCCESS" as const;
const SEARCH_ON_ERROR = "SEARCH_ON_ERROR" as const;
const SEARCH_CLEARED = "SEARCH_CLEARED" as const;

export const searchOnLoad = ({ query }: { query: string }) => {
  return {
    type: SEARCH_ON_LOAD,
    payload: { loading: true, data: null, error: null, query },
  };
};

export const searchOnSuccess = ({
  data,
  query,
}: {
  data: SearchResponse;
  query: string;
}) => {
  return {
    type: SEARCH_ON_SUCCESS,
    payload: { loading: false, data, query, error: null },
  };
};

export const searchOnError = ({
  error,
  query,
}: {
  error: string;
  query: string;
}) => {
  return {
    type: SEARCH_ON_ERROR,
    payload: { loading: false, data: null, error, query },
  };
};

export const searchCleared = () => {
  return {
    type: SEARCH_CLEARED,
  };
};

type SearchAction =
  | ReturnType<typeof searchOnLoad>
  | ReturnType<typeof searchOnSuccess>
  | ReturnType<typeof searchOnError>
  | ReturnType<typeof searchCleared>;

export interface SearchState {
  data: SearchResponse | null;
  loading: boolean;
  error: string | null;
  query: string | null;
}

const initialState: SearchState = {
  data: null,
  loading: false,
  error: null,
  query: null,
};

export const searchReducer = (
  state: SearchState = initialState,
  action: SearchAction,
): SearchState => {
  switch (action.type) {
    case SEARCH_ON_LOAD:
    case SEARCH_ON_SUCCESS:
    case SEARCH_ON_ERROR:
      return {
        ...state,
        ...action.payload,
      };
    case SEARCH_CLEARED:
      return initialState;
    default:
      return state;
  }
};
