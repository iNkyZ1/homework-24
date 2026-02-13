import type { ReactNode } from "react";
import { useRef } from "react";

import "src/app/config/mobx";

import { RootStoreContext } from "./model/context";
import { createRootStore, RootStore } from "./model/rootStore";

type RootStoreProviderProps = {
  children: ReactNode;
};

export function RootStoreProvider({ children }: RootStoreProviderProps) {
  const storeRef = useRef<RootStore | null>(null);

  if (!storeRef.current) {
    storeRef.current = createRootStore();
  }

  return (
    <RootStoreContext.Provider value={storeRef.current}>
      {children}
    </RootStoreContext.Provider>
  );
}
