import { fetchJson } from "src/shared/api/httpClient";
import type { Group } from "../model/types";

export function fetchGroups(): Promise<Group[]> {
  return fetchJson<Group[]>("/groups.json");
}
