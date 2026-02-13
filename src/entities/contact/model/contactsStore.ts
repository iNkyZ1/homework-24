import { makeAutoObservable, runInAction } from "mobx";

import type { Contact } from "./types";
import { fetchContacts } from "../api/contactsHttpApi";
import {
  createRequestState,
  setError,
  setPending,
  setSuccess,
  type RequestState,
} from "src/shared/lib/mobx/requestState";
import { getApiErrorMessage } from "src/shared/api/getApiErrorMessage";

export class ContactsStore {
  items: Contact[] = [];
  request: RequestState = createRequestState();

  private inFlight: Promise<void> | null = null;

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  get isLoading() {
    return this.request.status === "pending";
  }

  get error() {
    return this.request.error;
  }

  get byId(): Record<string, Contact> {
    return this.items.reduce<Record<string, Contact>>((acc, c) => {
      acc[c.id] = c;
      return acc;
    }, {});
  }

  async load(): Promise<void> {
    if (this.request.status === "success" && this.items.length > 0) {
      return;
    }
    if (this.inFlight) return this.inFlight;

    this.inFlight = (async () => {
      setPending(this.request);

      try {
        const data = await fetchContacts();

        runInAction(() => {
          this.items = data;
          setSuccess(this.request);
        });
      } catch (e) {
        const message = getApiErrorMessage(e);

        runInAction(() => {
          setError(this.request, message);
        });
      } finally {
        runInAction(() => {
          this.inFlight = null;
        });
      }
    })();

    return this.inFlight;
  }

  async reload(): Promise<void> {
    this.inFlight = null;
    return this.load();
  }
}
