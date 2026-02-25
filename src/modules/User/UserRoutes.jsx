/**
 * User Routes — Drop-in route config for React Router v6+.
 *
 * Usage with <Routes>:
 *   <Route path="/user" element={<UserPage />} />
 *   <Route path="/user/list" element={<UserList />} />
 *   <Route path="/user/new" element={<UserForm />} />
 *   <Route path="/user/:id" element={<UserDetail />} />
 *   <Route path="/user/:id/edit" element={<UserForm />} />
 *
 * Or all-in-one:
 *   <Route path="/user/*" element={<UserPage />} />
 */

import React from 'react';
import { UserList } from './UserList';
import { UserForm } from './UserForm';
import { UserDetail } from './UserDetail';
import { UserPage } from './UserPage';

export const userBasePath = '/user';

export const userRouteConfig = [
  { path: '/user',          element: <UserPage /> },
  { path: '/user/list',     element: <UserList /> },
  { path: '/user/new',      element: <UserForm /> },
  { path: '/user/:id/edit', element: <UserForm /> },
  { path: '/user/:id',      element: <UserDetail item={{}} /> },
];

export const userMenuItem = {
  id: 'user',
  label: 'Users',
  path: '/user',
};

export default userRouteConfig;
