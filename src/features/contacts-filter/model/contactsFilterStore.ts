import { makeAutoObservable } from "mobx";

export class ContactsFilterStore {
  name = "";
  groupId: string = "";

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  setName(value: string) {
    this.name = value;
  }

  setGroupId(value: string) {
    this.groupId = value;
  }

  reset() {
    this.name = "";
    this.groupId = "";
  }
}
