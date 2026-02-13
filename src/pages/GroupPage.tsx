import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Col, Row, Alert } from "react-bootstrap";
import { observer } from "mobx-react-lite";

import { useRootStore } from "src/app/providers/RootStoreProvider";

import { FavoriteToggleButton } from "src/features/favorites";
import { GroupContactsCard } from "src/entities/group";
import { ContactCard } from "src/entities/contact";

export const GroupPage = observer(function GroupPage() {
  const { groupId } = useParams<{ groupId: string }>();

  const { groups, contacts } = useRootStore();

  useEffect(() => {
    void groups.load();
    void contacts.load();
  }, [groups, contacts]);

  const isInitial =
    groups.request.status === "idle" || contacts.request.status === "idle";

  if (isInitial || groups.isLoading || contacts.isLoading) {
    return <Alert variant="info">Загрузка данных группы...</Alert>;
  }

  if (groups.error) {
    return (
      <div>
        <Alert variant="danger">Ошибка загрузки групп: {groups.error}</Alert>
        <button type="button" onClick={() => void groups.reload()}>
          Повторить
        </button>
      </div>
    );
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

  const group = groupId ? groups.byId[groupId] : undefined;

  if (!group) {
    return <Alert variant="warning">Группа не найдена</Alert>;
  }

  const contactIds = (group as unknown as { contactIds?: string[] }).contactIds;

  const groupContacts = Array.isArray(contactIds)
    ? (() => {
        const allowedIds = new Set(contactIds);
        return contacts.items.filter((c) => allowedIds.has(c.id));
      })()
    : contacts.items.filter((c) => c.groupId === group.id);

  return (
    <Row xxl={1} className="g-4">
      <Col>
        <GroupContactsCard groupContacts={group} />
      </Col>

      <Col>
        {groupContacts.length === 0 ? (
          <Alert variant="secondary">В группе нет контактов</Alert>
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
      </Col>
    </Row>
  );
});
