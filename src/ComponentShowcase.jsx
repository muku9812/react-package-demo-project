import React, { useState } from 'react';
import {
  Tabs, Icon, Button, Input, Select, TextArea, Switch, SearchBar,
  FormBuilder, Card, Alert, Badge, Avatar, DataTable, StatsCard,
  StatsGrid, Modal, ConfirmDialog, Toast, ToastContainer, Loader,
  ProgressBar, Tooltip, Pagination, Dropdown, Breadcrumb, Timeline,
  EmptyState, Skeleton, Divider, Spacer, PageHeader, FileUpload,
} from 'react-admin-zustand';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, Cell
} from 'recharts';

export const ComponentShowcase = () => {
  const [activeTab, setActiveTab] = useState('forms');
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [selectVal, setSelectVal] = useState('admin');
  const [switchVal, setSwitchVal] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const [page, setPage] = useState(1);
  const [showLoader, setShowLoader] = useState(false);
  const [progressVal, setProgressVal] = useState(45);

  const tabs = [
    {
      key: 'forms',
      label: 'Forms',
      icon: <Icon name="input" size="sm" />,
      content: (
        <div style={{ display: 'grid', gap: 24 }}>
          <Card title="Input Field" subtitle="Text input with icon and validation">
            <Input
              label="Full Name"
              icon={<Icon name="person" size="sm" />}
              placeholder="Enter your name"
              value={inputValue}
              onValueChange={setInputValue}
              helperText="First and last name"
            />
          </Card>

          <Card title="Select Dropdown" subtitle="Choose a role">
            <Select
              label="User Role"
              options={[
                { label: 'Admin', value: 'admin' },
                { label: 'Editor', value: 'editor' },
                { label: 'Viewer', value: 'viewer' },
              ]}
              value={selectVal}
              onChange={(v) => setSelectVal(v)}
            />
          </Card>

          <Card title="TextArea" subtitle="Multi-line text input">
            <TextArea
              label="Bio"
              rows={4}
              placeholder="Tell us about yourself..."
              maxLength={500}
            />
          </Card>

          <Card title="Switch Toggle" subtitle="Boolean toggle">
            <Switch
              label="Enable Notifications"
              checked={switchVal}
              onChange={setSwitchVal}
            />
          </Card>

          <Card title="SearchBar" subtitle="Debounced search input">
            <SearchBar
              placeholder="Search users..."
              onChange={setSearchVal}
              debounceMs={300}
              clearable
            />
          </Card>

          <Card title="FileUpload" subtitle="Drag-and-drop file upload">
            <FileUpload
              accept="image/*"
              maxSize={5 * 1024 * 1024}
              maxFiles={3}
              dragDrop
              onUpload={(files) => console.log('Files:', files)}
            />
          </Card>

          <Card title="FormBuilder" subtitle="Dynamic form with validation">
            <FormBuilder
              fields={[
                { name: 'name', label: 'Name', type: 'text', required: true },
                { name: 'email', label: 'Email', type: 'email', required: true },
                {
                  name: 'role',
                  label: 'Role',
                  type: 'select',
                  options: [
                    { label: 'Admin', value: 'admin' },
                    { label: 'User', value: 'user' },
                  ],
                },
              ]}
              onSubmit={(values) => console.log('Form submitted:', values)}
              submitLabel="Save"
              showReset
            />
          </Card>
        </div>
      ),
    },
    {
      key: 'feedback',
      label: 'Feedback',
      icon: <Icon name="notifications" size="sm" />,
      content: (
        <div style={{ display: 'grid', gap: 24 }}>
          <Card title="Alert" subtitle="Inline alert messages">
            <Alert type="success" message="Operation completed successfully!" />
            <Spacer size={12} />
            <Alert type="error" message="Something went wrong" dismissible />
            <Spacer size={12} />
            <Alert type="warning" message="This action cannot be undone" />
            <Spacer size={12} />
            <Alert type="info" message="New version available" />
          </Card>

          <Card title="Button" subtitle="Various button variants and states">
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Button variant="primary" icon={<Icon name="save" size="sm" />}>
                Save
              </Button>
              <Button variant="secondary">Cancel</Button>
              <Button variant="danger" icon={<Icon name="delete" size="sm" />}>
                Delete
              </Button>
              <Button variant="success">Approve</Button>
              <Button variant="warning">Warning</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button disabled>Disabled</Button>
              <Button loading>Loading...</Button>
            </div>
          </Card>

          <Card title="Modal" subtitle="Dialog modal">
            <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
            <Modal
              open={modalOpen}
              onClose={() => setModalOpen(false)}
              title="Edit Profile"
              size="lg"
              footer={
                <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                  <Button variant="secondary" onClick={() => setModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setModalOpen(false)}>Save</Button>
                </div>
              }
            >
              <p>Modal content goes here. You can put any React component inside.</p>
            </Modal>
          </Card>

          <Card title="ConfirmDialog" subtitle="Confirmation dialog">
            <Button variant="danger" onClick={() => setConfirmOpen(true)}>
              Delete Item
            </Button>
            <ConfirmDialog
              open={confirmOpen}
              title="Confirm Delete"
              message="Are you sure you want to delete this item? This cannot be undone."
              confirmLabel="Delete"
              variant="danger"
              onConfirm={() => {
                setConfirmOpen(false);
                setToastMsg('Item deleted successfully');
              }}
              onCancel={() => setConfirmOpen(false)}
            />
          </Card>

          <Card title="Toast Notification" subtitle="Temporary notification">
            <Button
              onClick={() => setToastMsg('Success! Changes saved')}
              icon={<Icon name="check_circle" size="sm" />}
            >
              Show Toast
            </Button>
          </Card>

          <Card title="Loader" subtitle="Loading spinner">
            <Button
              onClick={() => {
                setShowLoader(true);
                setTimeout(() => setShowLoader(false), 3000);
              }}
            >
              Show Loader for 3s
            </Button>
            {showLoader && <Loader text="Loading..." overlay />}
          </Card>

          <Card title="ProgressBar" subtitle="Progress indicator">
            <ProgressBar value={progressVal} label="Upload Progress" showValue animate />
            <Spacer size={16} />
            <div style={{ display: 'flex', gap: 8 }}>
              <Button onClick={() => setProgressVal(Math.max(0, progressVal - 10))}>
                -10%
              </Button>
              <Button onClick={() => setProgressVal(Math.min(100, progressVal + 10))}>
                +10%
              </Button>
            </div>
          </Card>

          <Card title="Tooltip" subtitle="Hover tooltip">
            <Tooltip content="Save your changes" position="top">
              <Button icon={<Icon name="save" size="sm" />}>Save</Button>
            </Tooltip>
          </Card>
        </div>
      ),
    },
    {
      key: 'data',
      label: 'Data Display',
      icon: <Icon name="table_chart" size="sm" />,
      content: (
        <div style={{ display: 'grid', gap: 24 }}>
          <Card title="StatsCard & StatsGrid" subtitle="KPI cards">
            <StatsGrid
              columns={4}
              stats={[
                {
                  title: 'Revenue',
                  value: '$12,450',
                  icon: <Icon name="attach_money" size="lg" />,
                  change: 12.5,
                  color: '#10b981',
                },
                {
                  title: 'Orders',
                  value: '356',
                  icon: <Icon name="shopping_cart" size="lg" />,
                  change: -2.3,
                  color: '#3b82f6',
                },
                {
                  title: 'Users',
                  value: '1,234',
                  icon: <Icon name="people" size="lg" />,
                  change: 8.1,
                  color: '#8b5cf6',
                },
                {
                  title: 'Tickets',
                  value: '23',
                  icon: <Icon name="support_agent" size="lg" />,
                  change: 0,
                  color: '#f59e0b',
                },
              ]}
            />
          </Card>

          <Card title="DataTable" subtitle="Full-featured sortable table">
            <DataTable
              columns={[
                { key: 'name', title: 'Name', sortable: true },
                { key: 'email', title: 'Email' },
                {
                  key: 'status',
                  title: 'Status',
                  render: (v) => <Badge variant={v === 'active' ? 'success' : 'warning'}>{v}</Badge>,
                },
              ]}
              data={[
                { id: '1', name: 'Alice Johnson', email: 'alice@example.com', status: 'active' },
                { id: '2', name: 'Bob Smith', email: 'bob@example.com', status: 'inactive' },
                { id: '3', name: 'Carol Lee', email: 'carol@example.com', status: 'active' },
              ]}
              rowKey="id"
              striped
              hoverable
              pagination={{ page: 1, pageSize: 10, total: 3 }}
            />
          </Card>

          <Card title="Avatar" subtitle="User profile images with initials fallback">
            <div style={{ display: 'flex', gap: 16 }}>
              <Avatar src="/avatar1.jpg" name="Alice Johnson" size="lg" status="online" />
              <Avatar name="Bob Smith" size="md" status="away" />
              <Avatar name="Carol" size="sm" />
            </div>
          </Card>

          <Card title="Badge" subtitle="Status and count badges">
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Badge variant="success">Active</Badge>
              <Badge variant="danger">Expired</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="info">Info</Badge>
              <Badge count={5} variant="danger">
                <Icon name="notifications" />
              </Badge>
              <Badge dot variant="success">
                <Icon name="chat" />
              </Badge>
            </div>
          </Card>

          <Card title="Timeline" subtitle="Activity timeline">
            <Timeline
              items={[
                {
                  id: '1',
                  action: 'Created new user',
                  user: { name: 'Alice' },
                  timestamp: '2026-02-25T10:00:00Z',
                  icon: <Icon name="person_add" size="sm" color="#3b82f6" />,
                },
                {
                  id: '2',
                  action: 'Updated settings',
                  user: { name: 'Bob' },
                  timestamp: '2026-02-25T09:30:00Z',
                  icon: <Icon name="settings" size="sm" color="#8b5cf6" />,
                },
                {
                  id: '3',
                  action: 'Deleted project',
                  user: { name: 'Carol' },
                  timestamp: '2026-02-25T09:00:00Z',
                  icon: <Icon name="delete" size="sm" color="#ef4444" />,
                },
              ]}
            />
          </Card>

          <Card title="EmptyState" subtitle="No data placeholder">
            <EmptyState
              icon={<Icon name="inbox" size="xl" color="#9ca3af" />}
              title="No users found"
              description="Get started by adding your first user"
              action={<Button icon={<Icon name="add" size="sm" />}>Add User</Button>}
            />
          </Card>

          <Card title="Skeleton" subtitle="Loading placeholders">
            <div style={{ display: 'flex', gap: 16 }}>
              <Skeleton count={3} />
              <Skeleton variant="circle" width={48} height={48} />
              <Skeleton variant="rect" width={200} height={100} />
            </div>
          </Card>
        </div>
      ),
    },
    {
      key: 'navigation',
      label: 'Navigation',
      icon: <Icon name="navigation" size="sm" />,
      content: (
        <div style={{ display: 'grid', gap: 24 }}>
          <Card title="Breadcrumb" subtitle="Navigation trail">
            <Breadcrumb
              items={[
                { label: 'Home', path: '/', icon: <Icon name="home" size="xs" /> },
                { label: 'Dashboard', path: '/dashboard' },
                { label: 'Users' },
              ]}
              separator={<Icon name="chevron_right" size="xs" />}
            />
          </Card>

          <Card title="Pagination" subtitle="Page navigation">
            <Pagination page={page} pageSize={10} total={150} onPageChange={setPage} showTotal />
          </Card>

          <Card title="Tabs" subtitle="Tab navigation">
            <Tabs
              variant="card"
              items={[
                {
                  key: 'overview',
                  label: 'Overview',
                  icon: <Icon name="dashboard" size="sm" />,
                  content: <p>Overview tab content</p>,
                },
                {
                  key: 'analytics',
                  label: 'Analytics',
                  icon: <Icon name="analytics" size="sm" />,
                  content: <p>Analytics tab content</p>,
                  badge: 3,
                },
                {
                  key: 'settings',
                  label: 'Settings',
                  icon: <Icon name="settings" size="sm" />,
                  content: <p>Settings tab content</p>,
                },
              ]}
            />
          </Card>

          <Card title="Dropdown" subtitle="Action menu">
            <Dropdown
              trigger={<Button icon={<Icon name="more_vert" size="sm" />} variant="ghost">Actions</Button>}
              items={[
                { key: 'edit', label: 'Edit', icon: <Icon name="edit" size="sm" />, onClick: () => console.log('Edit') },
                { key: 'copy', label: 'Duplicate', icon: <Icon name="content_copy" size="sm" />, onClick: () => {} },
                { key: 'divider', divider: true },
                { key: 'delete', label: 'Delete', icon: <Icon name="delete" size="sm" />, danger: true, onClick: () => {} },
              ]}
            />
          </Card>
        </div>
      ),
    },
    {
      key: 'utility',
      label: 'Utility',
      icon: <Icon name="build" size="sm" />,
      content: (
        <div style={{ display: 'grid', gap: 24 }}>
          <Card title="Icons" subtitle="Google Material Icons with variants">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))', gap: 16 }}>
              <div style={{ textAlign: 'center' }}>
                <Icon name="home" size="lg" />
                <p style={{ fontSize: 12, marginTop: 8 }}>home</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Icon name="dashboard" size="lg" />
                <p style={{ fontSize: 12, marginTop: 8 }}>dashboard</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Icon name="people" size="lg" />
                <p style={{ fontSize: 12, marginTop: 8 }}>people</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Icon name="settings" size="lg" />
                <p style={{ fontSize: 12, marginTop: 8 }}>settings</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Icon name="save" size="lg" color="#10b981" />
                <p style={{ fontSize: 12, marginTop: 8 }}>save</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Icon name="delete" size="lg" color="#ef4444" />
                <p style={{ fontSize: 12, marginTop: 8 }}>delete</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Icon name="error" size="lg" color="#f59e0b" />
                <p style={{ fontSize: 12, marginTop: 8 }}>error</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Icon name="check_circle" size="lg" color="#10b981" />
                <p style={{ fontSize: 12, marginTop: 8 }}>check_circle</p>
              </div>
            </div>
          </Card>

          <Card title="Divider" subtitle="Horizontal dividers">
            <p>Content above divider</p>
            <Divider />
            <p>Content below divider</p>
            <Divider text="OR" />
            <p>Content after labeled divider</p>
          </Card>

          <Card title="Spacer" subtitle="Spacing utility">
            <div style={{ background: '#f3f4f6', padding: 16, borderRadius: 8 }}>
              <p>Before spacer</p>
              <Spacer size={24} />
              <p>After 24px spacer</p>
            </div>
          </Card>
        </div>
      ),
    },
    {
      key: 'charts',
      label: 'Charts',
      icon: <Icon name="bar_chart" size="sm" />,
      content: (
        <div style={{ display: 'grid', gap: 24 }}>
          <Card title="Line Chart - Sales Trend" subtitle="Monthly sales revenue with Recharts">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={[
                { month: 'Jan', sales: 4000, revenue: 2400 },
                { month: 'Feb', sales: 3000, revenue: 1398 },
                { month: 'Mar', sales: 2000, revenue: 9800 },
                { month: 'Apr', sales: 2780, revenue: 3908 },
                { month: 'May', sales: 1890, revenue: 4800 },
                { month: 'Jun', sales: 2390, revenue: 3800 },
                { month: 'Jul', sales: 3490, revenue: 4300 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <RechartsTooltip />
                <Legend />
                <Line type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Bar Chart - Product Sales" subtitle="Sales by category comparison">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={[
                { category: 'Electronics', sales: 2400, returns: 240 },
                { category: 'Clothing', sales: 1398, returns: 221 },
                { category: 'Food', sales: 9800, returns: 929 },
                { category: 'Books', sales: 3908, returns: 200 },
                { category: 'Furniture', sales: 4800, returns: 480 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <RechartsTooltip />
                <Legend />
                <Bar dataKey="sales" fill="#8b5cf6" />
                <Bar dataKey="returns" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Pie Chart - Market Share" subtitle="Product distribution percentage">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={[
                    { name: 'Product A', value: 35 },
                    { name: 'Product B', value: 28 },
                    { name: 'Product C', value: 22 },
                    { name: 'Product D', value: 15 },
                  ]}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  <Cell fill="#3b82f6" />
                  <Cell fill="#10b981" />
                  <Cell fill="#f59e0b" />
                  <Cell fill="#ef4444" />
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Area Chart - User Growth" subtitle="Active users over quarters">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={[
                { quarter: 'Q1', activeUsers: 4000, newUsers: 2400, churnedUsers: 240 },
                { quarter: 'Q2', activeUsers: 5100, newUsers: 3000, churnedUsers: 190 },
                { quarter: 'Q3', activeUsers: 6200, newUsers: 4100, churnedUsers: 220 },
                { quarter: 'Q4', activeUsers: 7500, newUsers: 5200, churnedUsers: 180 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="quarter" />
                <YAxis />
                <RechartsTooltip />
                <Legend />
                <Area type="monotone" dataKey="activeUsers" stackId="1" stroke="#3b82f6" fill="#3b82f6" />
                <Area type="monotone" dataKey="newUsers" stackId="1" stroke="#10b981" fill="#10b981" />
                <Area type="monotone" dataKey="churnedUsers" stackId="1" stroke="#ef4444" fill="#ef4444" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Donut Chart - Subscription Plans" subtitle="User distribution by plan type">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={[
                    { name: 'Basic Plan', value: 40 },
                    { name: 'Pro Plan', value: 35 },
                    { name: 'Enterprise', value: 25 },
                  ]}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  <Cell fill="#3b82f6" />
                  <Cell fill="#8b5cf6" />
                  <Cell fill="#f59e0b" />
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Integration Code Examples" subtitle="How to use each chart type">
            <div style={{ background: '#f9fafb', padding: 16, borderRadius: 8, maxHeight: 400, overflow: 'auto' }}>
              <p style={{ marginBottom: 16, fontSize: 14, fontWeight: 600 }}>📊 LineChart Example:</p>
              <code style={{ display: 'block', background: '#fff', padding: 12, borderRadius: 6, fontSize: 11, marginBottom: 16, overflow: 'auto' }}>
                {`import { LineChart, Line, XAxis, YAxis } from 'recharts';

<LineChart data={data} width={600} height={300}>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="month" />
  <YAxis />
  <Line type="monotone" dataKey="sales" stroke="#3b82f6" />
</LineChart>`}
              </code>
              
              <p style={{ marginBottom: 16, fontSize: 14, fontWeight: 600 }}>📈 BarChart Example:</p>
              <code style={{ display: 'block', background: '#fff', padding: 12, borderRadius: 6, fontSize: 11, marginBottom: 16, overflow: 'auto' }}>
                {`import { BarChart, Bar, XAxis, YAxis } from 'recharts';

<BarChart data={data} width={600} height={300}>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="category" />
  <YAxis />
  <Bar dataKey="sales" fill="#8b5cf6" />
</BarChart>`}
              </code>

              <p style={{ marginBottom: 16, fontSize: 14, fontWeight: 600 }}>🥧 PieChart Example:</p>
              <code style={{ display: 'block', background: '#fff', padding: 12, borderRadius: 6, fontSize: 11, overflow: 'auto' }}>
                {`import { PieChart, Pie, Cell } from 'recharts';

<PieChart width={600} height={300}>
  <Pie data={data} cx="50%" cy="50%" outerRadius={80} dataKey="value">
    <Cell fill="#3b82f6" />
    <Cell fill="#10b981" />
  </Pie>
</PieChart>`}
              </code>
            </div>
          </Card>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Component Showcase"
        subtitle="All react-admin-zustand components demonstrated"
      />
      <Spacer size={24} />
      <Tabs
        variant="line"
        items={tabs}
        onTabChange={setActiveTab}
      />
      <Spacer size={24} />

      {toastMsg && <ToastContainer position="top-right" notifications={[{ id: '1', type: 'success', message: toastMsg }]} onDismiss={() => setToastMsg('')} />}
    </div>
  );
};

export default ComponentShowcase;
