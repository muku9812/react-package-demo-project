import React from 'react';
import { Card, Button, Icon, Badge, Toolbar } from 'react-admin-zustand';

/**
 * UserDetail props:
 * @param {{id:string,name:string,email:string,role:string,active:boolean,createdAt?:string,updatedAt?:string}} props.item
 * @param {Function} [props.onEdit]
 * @param {Function} [props.onDelete]
 * @param {Function} [props.onBack]
 */
export const UserDetail = ({ item, onEdit, onDelete, onBack }) => {
  return (
    <div>
      <Toolbar align="between">
        {onBack && <Button variant="ghost" icon={<Icon name="arrow_back" size="sm" />} onClick={onBack}>Back</Button>}
        <div style={{ display: 'flex', gap: 8 }}>
          {onEdit && <Button variant="secondary" icon={<Icon name="edit" size="sm" />} onClick={() => onEdit(item)}>Edit</Button>}
          {onDelete && <Button variant="danger" icon={<Icon name="delete" size="sm" />} onClick={() => onDelete(item)}>Delete</Button>}
        </div>
      </Toolbar>
      <Card title="User Details" subtitle={`ID: ${item.id}`}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 16 }}>
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 12, color: '#6b7280' }}>Name</div>
            <div style={{ fontSize: 14 }}>{item.name ?? '—'}</div>
          </div>
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 12, color: '#6b7280' }}>Email</div>
            <div style={{ fontSize: 14 }}>{item.email ?? '—'}</div>
          </div>
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 12, color: '#6b7280' }}>Role</div>
            <div style={{ fontSize: 14 }}>{item.role ?? '—'}</div>
          </div>
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 12, color: '#6b7280' }}>Active</div>
            <Badge variant={item.active ? 'success' : 'default'}>{item.active ? 'Yes' : 'No'}</Badge>
          </div>
        </div>
        {item.createdAt && (
          <p style={{ marginTop: 16, fontSize: 12, color: '#6b7280' }}>
            Created: {new Date(item.createdAt).toLocaleString()}
            {item.updatedAt ? ` · Updated: ${new Date(item.updatedAt).toLocaleString()}` : ''}
          </p>
        )}
      </Card>
    </div>
  );
};

export default UserDetail;
