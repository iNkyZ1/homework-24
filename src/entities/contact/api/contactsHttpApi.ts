import { fetchJson } from "src/shared/api/httpClient";
import type { Contact } from "../model/types";

export function fetchContacts(): Promise<Contact[]> {
  return fetchJson<Contact[]>("/contacts.json");
}
