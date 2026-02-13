import React, { useEffect } from "react";
import { Alert, Col, Row } from "react-bootstrap";
import { observer } from "mobx-react-lite";
import { useParams } from "react-router-dom";

import { useRootStore } from "src/app/providers/RootStoreProvider";
import { ContactCard } from "src/entities/contact";
import { FavoriteToggleButton } from "src/features/favorites";

export const GroupPage = observer(function GroupPage() {
  const { groupId } = useParams<{ groupId: string }>();

  const { groups, contacts } = useRootStore();

  useEffect(() => {
    void groups.load();
    void contacts.load();
  }, [groups, contacts]);

  const isLoading = groups.isLoading || contacts.isLoading;
  const error = groups.error ?? contacts.error;

  if (isLoading) {
    return <Alert variant="info">Загрузка данных...</Alert>;
  }

  if (error) {
    return (
      <div>
        <Alert variant="danger">Ошибка: {error}</Alert>
        <button
          type="button"
          onClick={() => {
            if (groups.error) {
              void groups.reload();
              return;
            }
            void contacts.reload();
          }}
        >
          Повторить
        </button>
      </div>
    );
  }

  const group = groupId ? groups.byId[groupId] : undefined;

  if (!group) {
    return <Alert variant="warning">Группа не найдена</Alert>;
  }

  const groupContacts = contacts.items.filter((c) => c.groupId === group.id);

  return (
    <div>
      <h2 className="mb-3">{group.name}</h2>

      {groupContacts.length === 0 ? (
        <Alert variant="secondary">Контактов в группе нет</Alert>
      ) : (
        <Row xxl={4} className="g-4">
          {groupContacts.map((contact) => (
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
    </div>
  );
});
