import { legacy_createStore as createStore, combineReducers } from "redux";
import { devToolsEnhancer } from "@redux-devtools/extension";
import { marketListReducer } from "./marketSlice";
import { searchReducer } from "./searchSlice";

const rootReducer = combineReducers({
  marketList: marketListReducer,
  searchResult: searchReducer,
});

export const store = createStore(rootReducer, undefined, devToolsEnhancer());

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
