import { combineReducers } from "redux";

import { baseApi } from "src/shared/api/baseApi";

import { contactsFilterReducer } from "src/features/contacts-filter";

export const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,

  contactsFilter: contactsFilterReducer,
});
