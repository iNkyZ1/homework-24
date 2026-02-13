import type { Contact } from "src/entities/contact";

type FilterState = {
  name: string;
  groupId: string;
};

export function filterContacts(
  contacts: Contact[],
  filter: FilterState,
): Contact[] {
  const name = filter.name.trim().toLowerCase();
  const groupId = filter.groupId;

  return contacts.filter((c) => {
    const matchesName = !name || c.name.toLowerCase().includes(name);
    const matchesGroup = !groupId || c.groupId === groupId;
    return matchesName && matchesGroup;
  });
}
