import React, { memo } from "react";
import { Formik } from "formik";
import { Button, Col, Form, InputGroup, Row } from "react-bootstrap";

import type { Group } from "src/entities/group";

export interface FilterFormValues {
  name: string;
  groupId: string;
}

type FilterFormProps = {
  groupContactsList: Group[];
  initialValues?: FilterFormValues;
  onSubmit: (values: Partial<FilterFormValues>) => void;
};

const DEFAULT_VALUES: FilterFormValues = {
  name: "",
  groupId: "",
};

export const FilterForm = memo<FilterFormProps>(
  ({ onSubmit, initialValues = DEFAULT_VALUES, groupContactsList }) => {
    return (
      <Formik<FilterFormValues>
        initialValues={initialValues}
        onSubmit={onSubmit}
      >
        {({ handleChange, handleSubmit, values, submitForm }) => (
          <Form onSubmit={handleSubmit}>
            <Row xxl={4} className="g-4">
              <Col>
                <InputGroup className="mb-3">
                  <Form.Control
                    id="name"
                    name="name"
                    value={values.name}
                    onChange={(event) => {
                      handleChange(event);
                      void submitForm();
                    }}
                    placeholder="name"
                    aria-label="name"
                  />
                </InputGroup>
              </Col>

              <Col>
                <Form.Select
                  id="groupId"
                  name="groupId"
                  value={values.groupId}
                  aria-label="Поиск по группе"
                  onChange={(event) => {
                    handleChange(event);
                    void submitForm();
                  }}
                >
                  <option value="">Open this select menu</option>
                  {groupContactsList.map((groupContacts) => (
                    <option value={groupContacts.id} key={groupContacts.id}>
                      {groupContacts.name}
                    </option>
                  ))}
                </Form.Select>
              </Col>

              <Col>
                <Button variant="primary" type="submit">
                  Применить
                </Button>
              </Col>
            </Row>
          </Form>
        )}
      </Formik>
    );
  },
);
