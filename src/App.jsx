import { useState, useEffect } from 'react'
import './App.css'
import 'react-admin-zustand/admin.css'
import {
  Admin,
  AdminLayout,
  Header,
  Sidebar,
  Dashboard,
  LoginPage,
  Icon,
} from 'react-admin-zustand'
import { UserPage } from './modules/User'
import { ComponentShowcase } from './ComponentShowcase'

function App() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [page, setPage] = useState('dashboard')

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <Icon name="dashboard" size="sm" />, path: '/' },
    { id: 'users', label: 'Users', icon: <Icon name="people" size="sm" />, path: '/user' },
    { id: 'showcase', label: 'Components', icon: <Icon name="style" size="sm" />, path: '/showcase' },
    { id: 'settings', label: 'Settings', icon: <Icon name="settings" size="sm" />, path: '/settings' },
  ]

  // Sync page state with URL path
  useEffect(() => {
    const mapPathToPage = (path) => {
      if (path.startsWith('/user')) return 'users'
      if (path.startsWith('/showcase')) return 'showcase'
      if (path.startsWith('/settings')) return 'settings'
      return 'dashboard'
    }

    // initialize from current URL
    setPage(mapPathToPage(window.location.pathname))

    const onPop = () => setPage(mapPathToPage(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  if (!loggedIn) {
    return (
      <Admin>
        <LoginPage
          variant="split"
          title="Welcome Back"
          subtitle="Sign in to your admin dashboard"
          logo={<Icon name="admin_panel_settings" size="xl" color="#3b82f6" />}
          onLogin={async ({ email, password }) => {
            // simple demo auth: accept any non-empty credentials
            if (!email || !password) throw new Error('Please enter email and password')
            setLoggedIn(true)
          }}
          appName="MyAdmin"
        />
      </Admin>
    )
  }

  // initial dummy users provided to the Admin store so UserList/UserPage show data
  const initialUsers = [
    { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'admin', active: true },
    { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'editor', active: true },
    { id: '3', name: 'Carol Lee', email: 'carol@example.com', role: 'viewer', active: false },
  ]

  return (
    <Admin initialState={{ users: initialUsers }} theme="light">
      <AdminLayout
        header={<Header title="My Admin" showSearch user={{ name: 'Admin' }} onLogout={() => setLoggedIn(false)} />}
        sidebar={<Sidebar items={menuItems} activeItemId={page} onItemClick={(item) => { setPage(item.id); window.history.pushState({}, '', item.path); }} />}
      >
        {page === 'dashboard' && <Dashboard greeting="Welcome back, Admin!" />}
        {page === 'users' && <UserPage />}
        {page === 'showcase' && <ComponentShowcase />}
      </AdminLayout>
    </Admin>
  )
}

export default App
