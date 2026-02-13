import React from "react";
import { Col, Row, Alert } from "react-bootstrap";
import { observer } from "mobx-react-lite";

import { useRootStore } from "src/app/providers/RootStoreProvider";

import { FavoriteToggleButton } from "src/features/favorites";

import {
  ContactCard,
  useGetContactsQuery,
  type Contact,
} from "src/entities/contact";
import { getApiErrorMessage } from "src/shared/api/getApiErrorMessage";

export const FavoritesPage = observer(function FavoritesPage() {
  const { favorites } = useRootStore();

  const {
    data: contacts = [],
    isLoading,
    error,
    refetch,
  } = useGetContactsQuery();
  const errorMessage = getApiErrorMessage(error);

  const favoriteContacts: Contact[] = favorites.ids
    .map((id) => contacts.find((contact) => contact.id === id))
    .filter((contact): contact is Contact => Boolean(contact));

  if (isLoading) {
    return <Alert variant="info">Загрузка контактов...</Alert>;
  }

  if (errorMessage) {
    return (
      <div>
        <Alert variant="danger">
          Ошибка загрузки контактов: {errorMessage}
        </Alert>
        <button type="button" onClick={() => refetch()}>
          Повторить
        </button>
      </div>
    );
  }

  if (favoriteContacts.length === 0) {
    return <Alert variant="secondary">Избранных контактов нет</Alert>;
  }

  return (
    <Row xxl={4} className="g-4">
      {favoriteContacts.map((contact) => (
        <Col key={contact.id}>
          <ContactCard
            contact={contact}
            withLink
            actionSlot={<FavoriteToggleButton contactId={contact.id} />}
          />
        </Col>
      ))}
    </Row>
  );
});
