import React, { useState, useEffect } from 'react';
import { useStore } from 'zustand';
import { userStore as store } from './UserStore';
import { UserList } from './UserList';
import { UserForm } from './UserForm';
import { UserDetail } from './UserDetail';
import { ConfirmDialog } from 'react-admin-zustand';

// shared `store` imported above

export const UserPage = () => {
  const [view, setView] = useState('list');
  const [editItem, setEditItem] = useState(null);
  const [viewItem, setViewItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);
  const remove = useStore(store, (s) => s.remove);
  const getById = useStore(store, (s) => s.getById);

  // sync view with URL (handles back/forward)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mapPathToState = (path) => {
      const base = '/user';
      if (path === base || path === `${base}/`) return { view: 'list' };
      if (path === `${base}/new`) return { view: 'form', editItem: null };
      const m = path.match(new RegExp(`^${base}/([^/]+)(?:/(edit))?$`));
      if (m) {
        const id = m[1];
        const isEdit = m[2] === 'edit';
        const item = getById(id);
        return { view: isEdit ? 'form' : 'detail', editItem: isEdit ? item : null, viewItem: isEdit ? null : item };
      }
      return { view: 'list' };
    };

    const applyPath = () => {
      const state = mapPathToState(window.location.pathname);
      setView(state.view);
      setEditItem(state.editItem ?? null);
      setViewItem(state.viewItem ?? null);
    };

    applyPath();
    window.addEventListener('popstate', applyPath);
    return () => window.removeEventListener('popstate', applyPath);
  }, [getById]);

  return (
    <div>
      {view === 'list' && (
        <UserList
          onAdd={() => { setEditItem(null); setView('form'); if (typeof window !== 'undefined') window.history.pushState({}, '', '/user/new'); }}
          onEdit={(item) => { setEditItem(item); setView('form'); if (typeof window !== 'undefined') window.history.pushState({}, '', `/user/${item.id}/edit`); }}
          onView={(item) => { setViewItem(item); setView('detail'); if (typeof window !== 'undefined') window.history.pushState({}, '', `/user/${item.id}`); }}
        />
      )}
      {view === 'detail' && viewItem && (
        <UserDetail
          item={viewItem}
          onEdit={(item) => { setEditItem(item); setView('form'); }}
          onDelete={(item) => setDeleteItem(item)}
          onBack={() => { setView('list'); setViewItem(null); if (typeof window !== 'undefined') window.history.pushState({}, '', '/user'); }}
        />
      )}
      {view === 'form' && (
        <UserForm
          initial={editItem}
          onDone={() => { setEditItem(null); setView('list'); if (typeof window !== 'undefined') window.history.pushState({}, '', '/user'); }}
          onCancel={() => { setEditItem(null); setView('list'); if (typeof window !== 'undefined') window.history.pushState({}, '', '/user'); }}
        />
      )}
      <ConfirmDialog
        open={!!deleteItem}
        title="Delete User"
        message="Are you sure? This cannot be undone."
        confirmLabel="Delete"
        variant="danger"
        onConfirm={() => { if (deleteItem) { remove(deleteItem.id); if (viewItem?.id === deleteItem.id) { setView('list'); if (typeof window !== 'undefined') window.history.pushState({}, '', '/user'); } } setDeleteItem(null); }}
        onCancel={() => setDeleteItem(null)}
      />
    </div>
  );
};

export default UserPage;
