import React, { useEffect } from "react";
import { Alert, Col, Row } from "react-bootstrap";
import { observer } from "mobx-react-lite";

import { useRootStore } from "src/app/providers/RootStoreProvider";

import { ContactCard } from "src/entities/contact";
import { type Group } from "src/entities/group";

import {
  FilterForm,
  type FilterFormValues,
} from "src/features/contacts-filter";
import { filterContacts } from "src/features/contacts-filter/lib/filterContacts";

import { FavoriteToggleButton } from "src/features/favorites";

export const ContactListPage = observer(function ContactListPage() {
  const { contacts, groups, contactsFilter } = useRootStore();

  useEffect(() => {
    void contacts.load();
    void groups.load();
  }, [contacts, groups]);

  const isLoading = contacts.isLoading || groups.isLoading;

  const error = contacts.error ?? groups.error;

  const filteredContacts = filterContacts(contacts.items, {
    name: contactsFilter.name,
    groupId: contactsFilter.groupId,
  });

  const onSubmit = (fv: Partial<FilterFormValues>) => {
    contactsFilter.setName(fv.name ?? "");
    contactsFilter.setGroupId(fv.groupId ?? "");
  };

  const handleRetry = () => {
    if (contacts.error) {
      void contacts.reload();
      return;
    }

    void groups.reload();
  };

  return (
    <Row xxl={1}>
      <Col className="mb-3">
        <FilterForm
          groupContactsList={groups.items as Group[]}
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
