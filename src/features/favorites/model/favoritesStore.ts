import { makeAutoObservable } from "mobx";

export class FavoritesStore {
  ids: string[] = [];

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  isFavorite(contactId: string): boolean {
    return this.ids.includes(contactId);
  }

  add(contactId: string) {
    if (!this.ids.includes(contactId)) {
      this.ids.push(contactId);
    }
  }

  remove(contactId: string) {
    this.ids = this.ids.filter((id) => id !== contactId);
  }

  toggle(contactId: string) {
    if (this.isFavorite(contactId)) {
      this.remove(contactId);
      return;
    }

    this.add(contactId);
  }
}
