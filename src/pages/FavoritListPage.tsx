import React, { useEffect } from "react";
import { Col, Row, Alert } from "react-bootstrap";
import { observer } from "mobx-react-lite";

import { useRootStore } from "src/app/providers/RootStoreProvider";

import { FavoriteToggleButton } from "src/features/favorites";
import { ContactCard, type Contact } from "src/entities/contact";

export const FavoritesPage = observer(function FavoritesPage() {
  const { favorites, contacts } = useRootStore();

  useEffect(() => {
    void contacts.load();
  }, [contacts]);

  const isInitial = contacts.request.status === "idle";

  if (isInitial || contacts.isLoading) {
    return <Alert variant="info">Загрузка контактов...</Alert>;
  }

  if (contacts.error) {
    return (
      <div>
        <Alert variant="danger">
          Ошибка загрузки контактов: {contacts.error}
        </Alert>
        <button type="button" onClick={() => void contacts.reload()}>
          Повторить
        </button>
      </div>
    );
  }

  const favoriteContacts: Contact[] = favorites.ids
    .map((id) => contacts.byId[id])
    .filter((c): c is Contact => Boolean(c));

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
