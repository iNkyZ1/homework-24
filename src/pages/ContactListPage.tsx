import React from "react";
import { Alert, Col, Row } from "react-bootstrap";
import { observer } from "mobx-react-lite";

import { useRootStore } from "src/app/providers/RootStoreProvider";

import {
  ContactCard,
  useGetContactsQuery,
  type Contact,
} from "src/entities/contact";
import { useGetGroupsQuery, type Group } from "src/entities/group";

import {
  FilterForm,
  type FilterFormValues,
} from "src/features/contacts-filter";
import { filterContacts } from "src/features/contacts-filter/lib/filterContacts";

import { FavoriteToggleButton } from "src/features/favorites";
import { getApiErrorMessage } from "src/shared/api/getApiErrorMessage";

export const ContactListPage = observer(function ContactListPage() {
  const { contactsFilter } = useRootStore();

  const {
    data: contacts = [],
    isLoading: contactsLoading,
    error: contactsError,
    refetch: refetchContacts,
  } = useGetContactsQuery();

  const {
    data: groups = [],
    isLoading: groupsLoading,
    error: groupsError,
    refetch: refetchGroups,
  } = useGetGroupsQuery();

  const isLoading = contactsLoading || groupsLoading;

  const contactsErrorMessage = getApiErrorMessage(contactsError);
  const groupsErrorMessage = getApiErrorMessage(groupsError);
  const error = contactsErrorMessage ?? groupsErrorMessage;

  const filteredContacts: Contact[] = filterContacts(contacts, {
    name: contactsFilter.name,
    groupId: contactsFilter.groupId,
  });

  const onSubmit = (fv: Partial<FilterFormValues>) => {
    // Formik отдаёт текущие значения на каждом change (через submitForm()),
    // поэтому тут просто приводим undefined → "".
    contactsFilter.setName(fv.name ?? "");
    contactsFilter.setGroupId(fv.groupId ?? "");
  };

  const handleRetry = () => {
    if (contactsErrorMessage) {
      refetchContacts();
      return;
    }

    refetchGroups();
  };

  return (
    <Row xxl={1}>
      <Col className="mb-3">
        <FilterForm
          groupContactsList={groups as Group[]}
          initialValues={{
            name: contactsFilter.name,
            groupId: contactsFilter.groupId,
          }}
          onSubmit={onSubmit}
        />
      </Col>

      <Col>
        {isLoading ? (
          <Alert variant="info">Загрузка данных...</Alert>
        ) : error ? (
          <div>
            <Alert variant="danger">Ошибка: {error}</Alert>
            <button type="button" onClick={handleRetry}>
              Повторить
            </button>
          </div>
        ) : filteredContacts.length === 0 ? (
          <Alert variant="secondary">Контактов нет</Alert>
        ) : (
          <Row xxl={4} className="g-4">
            {filteredContacts.map((contact) => (
              <Col key={contact.id}>
                <ContactCard
                  contact={contact}
                  withLink
                  actionSlot={<FavoriteToggleButton contactId={contact.id} />}
                />
              </Col>
            ))}
          </Row>
        )}
      </Col>
    </Row>
  );
});
