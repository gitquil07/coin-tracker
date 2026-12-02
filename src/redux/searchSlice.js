const SEARCH_ON_LOAD = "SEARCH_ON_LOAD";
const SEARCH_ON_SUCCESS = "SEARCH_ON_SUCCESS";
const SEARCH_ON_ERROR = "SEARCH_ON_ERROR";
const SEARCH_CLEARED = "SEARCH_CLEARED";

export const searchOnLoad = ({ query }) => {
  return {
    type: SEARCH_ON_LOAD,
    payload: { loading: true, data: null, error: null, query },
  };
};

export const searchOnSuccess = ({ data, query }) => {
  return {
    type: SEARCH_ON_SUCCESS,
    payload: { loading: false, data, query, error: null },
  };
};

export const searchOnError = ({ error, query }) => {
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

const initialState = {
  data: null,
  loading: false,
  error: null,
  query: null,
};

export const searchReducer = (state = initialState, action) => {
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
