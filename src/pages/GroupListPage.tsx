import React, { useEffect } from "react";
import { Col, Row, Alert } from "react-bootstrap";
import { observer } from "mobx-react-lite";

import { useRootStore } from "src/app/providers/RootStoreProvider";

import { GroupContactsCard } from "src/entities/group";

export const GroupListPage = observer(function GroupListPage() {
  const { groups } = useRootStore();

  useEffect(() => {
    void groups.load();
  }, [groups]);

  if (groups.isLoading) {
    return <Alert variant="info">Загрузка групп...</Alert>;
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

  return (
    <Row xxl={4} className="g-4">
      {groups.items.map((group) => (
        <Col key={group.id}>
          <GroupContactsCard groupContacts={group} />
        </Col>
      ))}
    </Row>
  );
});
