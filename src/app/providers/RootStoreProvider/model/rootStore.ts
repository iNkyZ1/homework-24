import { ContactsStore } from "src/entities/contact/model/contactsStore";
import { GroupsStore } from "src/entities/group/model/groupsStore";

import { ContactsFilterStore } from "src/features/contacts-filter/model/contactsFilterStore";
import { FavoritesStore } from "src/features/favorites/model/favoritesStore";

export class RootStore {
  contacts: ContactsStore;
  groups: GroupsStore;

  favorites: FavoritesStore;
  contactsFilter: ContactsFilterStore;

  constructor() {
    this.contacts = new ContactsStore();
    this.groups = new GroupsStore();

    this.favorites = new FavoritesStore();
    this.contactsFilter = new ContactsFilterStore();
  }
}

export function createRootStore() {
  return new RootStore();
}
