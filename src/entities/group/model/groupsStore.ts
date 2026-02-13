import { makeAutoObservable, runInAction } from "mobx";

import type { Group } from "./types";
import { fetchGroups } from "../api/groupsHttpApi";
import {
  createRequestState,
  setError,
  setPending,
  setSuccess,
  type RequestState,
} from "src/shared/lib/mobx/requestState";
import { getApiErrorMessage } from "src/shared/api/getApiErrorMessage";

export class GroupsStore {
  items: Group[] = [];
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

  get byId(): Record<string, Group> {
    return this.items.reduce<Record<string, Group>>((acc, g) => {
      acc[g.id] = g;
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
        const data = await fetchGroups();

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
