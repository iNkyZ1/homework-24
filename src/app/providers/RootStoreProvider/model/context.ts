import React from "react";
import type { RootStore } from "./rootStore";

export const RootStoreContext = React.createContext<RootStore | null>(null);

export function useRootStore(): RootStore {
  const store = React.useContext(RootStoreContext);

  if (!store) {
    throw new Error("RootStoreProvider is missing in component tree");
  }

  return store;
}
