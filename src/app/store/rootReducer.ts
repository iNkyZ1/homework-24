import { combineReducers } from "redux";
import { baseApi } from "src/shared/api/baseApi";

export const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
});
