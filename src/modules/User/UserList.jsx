import React, { useState } from 'react';
import { useStore } from 'zustand';
import { userStore as store } from './UserStore';
import {
  DataTable, Button, Icon, SearchBar, PageHeader,
  ConfirmDialog, EmptyState, Loader, Alert,
} from 'react-admin-zustand';

// shared `store` imported above

export const UserList = ({ onView, onEdit, onAdd, data, loading: extLoading, error: extError }) => {
  const items = useStore(store, (s) => s.items);
  const storeLoading = useStore(store, (s) => s.loading);
  const storeError = useStore(store, (s) => s.error);
  const remove = useStore(store, (s) => s.remove);
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  const displayItems = data || items;
  const isLoading = extLoading ?? storeLoading;
  const error = extError ?? storeError;

  const filtered = search
    ? displayItems.filter((item) => Object.values(item).some((v) => String(v).toLowerCase().includes(search.toLowerCase())))
    : displayItems;

  const columns = [
    { key: 'name', title: 'Name', sortable: true },
    { key: 'email', title: 'Email', sortable: true },
    { key: 'role', title: 'Role', sortable: true },
    { key: 'active', title: 'Active', render: (val) => val ? '✅' : '❌' },
    { key: 'createdAt', title: 'Created', render: (val) => val ? new Date(val).toLocaleDateString() : '—', align: 'right' },
  ];

  if (isLoading) return <Loader text="Loading users..." />;

  return (
    <div>
      <PageHeader
        title="Users"
        subtitle="Manage your users"
        actions={<Button icon={<Icon name="add" size="sm" />} onClick={onAdd}>Add User</Button>}
      />
      {error && <Alert type="error" message={error} dismissible />}
      <div style={{ marginBottom: 16 }}>
        <SearchBar placeholder="Search users..." onChange={setSearch} debounceMs={300} clearable />
      </div>
      {filtered.length === 0 ? (
        <EmptyState
          icon={<Icon name="inbox" size="xl" color="#9ca3af" />}
          title="No users found"
          description={search ? 'Try a different search term' : 'Get started by adding your first user'}
          action={!search ? <Button icon={<Icon name="add" size="sm" />} onClick={onAdd}>Add User</Button> : undefined}
        />
      ) : (
        <DataTable
          columns={columns}
          data={filtered}
          rowKey="id"
          striped
          hoverable
          onRowClick={(record) => onView?.(record)}
          actions={(record) => (
            <div style={{ display: 'flex', gap: 4 }}>
              {onView && <Button variant="ghost" size="xs" icon={<Icon name="visibility" size="sm" />} onClick={() => onView(record)} />}
              {onEdit && <Button variant="ghost" size="xs" icon={<Icon name="edit" size="sm" />} onClick={() => onEdit(record)} />}
              <Button variant="ghost" size="xs" icon={<Icon name="delete" size="sm" color="#ef4444" />} onClick={() => setDeleteId(record.id)} />
            </div>
          )}
        />
      )}
      <ConfirmDialog
        open={!!deleteId}
        title="Delete User"
        message="Are you sure you want to delete this user? This action cannot be undone."
        confirmLabel="Delete"
        variant="danger"
        onConfirm={() => { if (deleteId) remove(deleteId); setDeleteId(null); }}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};

export default UserList;
