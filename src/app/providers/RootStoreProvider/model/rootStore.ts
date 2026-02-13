import { FavoritesStore } from "src/features/favorites/model/favoritesStore";
import { ContactsFilterStore } from "src/features/contacts-filter/model/contactsFilterStore";

export class RootStore {
  favorites: FavoritesStore;
  contactsFilter: ContactsFilterStore;

  constructor() {
    this.favorites = new FavoritesStore();
    this.contactsFilter = new ContactsFilterStore();
  }
}

export function createRootStore() {
  return new RootStore();
}
