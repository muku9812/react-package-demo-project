import React from 'react';
import { useStore } from 'zustand';
import { userStore as store } from './UserStore';
import { FormBuilder, Card, Alert } from 'react-admin-zustand';

// shared `store` imported above

export const UserForm = ({ initial = null, onDone, onCancel, loading = false, onSave }) => {
  const add = useStore(store, (s) => s.add);
  const update = useStore(store, (s) => s.update);
  const storeError = useStore(store, (s) => s.error);
  const isEdit = !!(initial && initial.id);

  const handleSubmit = async (values) => {
    if (onSave) { await onSave(values); }
    else if (isEdit) { update(initial.id, values); }
    else { add(values); }
    onDone?.();
  };

  return (
    <Card title={isEdit ? 'Edit User' : 'Create User'}>
      {storeError && <Alert type="error" message={storeError} dismissible />}
      <FormBuilder
        fields={[
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'role', label: 'Role', type: 'select', required: true, options: [{ label: 'Option 1', value: 'option1' }, { label: 'Option 2', value: 'option2' }] },
      { name: 'active', label: 'Active', type: 'switch' },
        ]}
        onSubmit={handleSubmit}
        onCancel={onCancel}
        initialValues={initial ? { ...initial } : undefined}
        submitLabel={isEdit ? 'Update User' : 'Create User'}
        cancelLabel="Cancel"
        loading={loading}
        showReset={!isEdit}
      />
    </Card>
  );
};

export default UserForm;
