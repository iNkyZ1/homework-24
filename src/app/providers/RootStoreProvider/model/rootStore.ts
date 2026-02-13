import { FavoritesStore } from "src/features/favorites/model/favoritesStore";

export class RootStore {
  favorites: FavoritesStore;

  constructor() {
    this.favorites = new FavoritesStore();
  }
}

export function createRootStore() {
  return new RootStore();
}
