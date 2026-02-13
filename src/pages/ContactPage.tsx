import React, { useEffect } from "react";
import { Alert } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { observer } from "mobx-react-lite";

import { useRootStore } from "src/app/providers/RootStoreProvider";

import { FavoriteToggleButton } from "src/features/favorites";
import { ContactCard } from "src/entities/contact";

export const ContactPage = observer(function ContactPage() {
  const { contactId } = useParams<{ contactId: string }>();

  const { contacts } = useRootStore();

  useEffect(() => {
    void contacts.load();
  }, [contacts]);

  const contact = contactId ? contacts.byId[contactId] : undefined;

  if (contacts.isLoading) {
    return <Alert variant="info">Загрузка контакта...</Alert>;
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

  if (!contact) {
    return <Alert variant="warning">Контакт не найден</Alert>;
  }

  return (
    <ContactCard
      contact={contact}
      withLink={false}
      actionSlot={<FavoriteToggleButton contactId={contact.id} />}
    />
  );
});
