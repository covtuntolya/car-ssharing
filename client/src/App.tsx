import './App.css'
import {Routes, Route, useNavigate, useLocation} from 'react-router-dom'

import Header from './components/Header'
import Home from './pages/Home'
import Rules from './pages/Rules'
import Contacts from './pages/Contacts'
import AuthModal from './components/AuthModal'
import RoleBasedRoute from './components/RoleBasedRoute'
import AdminDashboard from './pages/AdminDashboard'
import UserDashboard from './pages/UserDashboard'
import { SplitRoute } from './utils/SplitRoutes'
import CarDetail from './pages/CarDetail/indsex'

function App() {
  const navigate=useNavigate()

  const location = useLocation();
  const hideHeaderRoutes = '/admin-dashboard';
  
  const routeArr=SplitRoute(location.pathname)
  
  const shouldHideHeader = routeArr.find(item => item === hideHeaderRoutes) !== undefined

  return (
   <>
   {!shouldHideHeader && <Header />}
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/car/:id" element={<CarDetail />} />
      <Route path='/autorization' element={<AuthModal open={true} onClose={() => navigate(-1)} />} />
      <Route path="/rules" element={<Rules />} />
      <Route path="/contacts" element={<Contacts />} />
      <Route
        path="/admin-dashboard"
        element={
          <RoleBasedRoute allowedRoles={['admin']}>
            <AdminDashboard />
            </RoleBasedRoute>
        }
      />

      <Route
        path="/user-dashboard"
        element={
          <RoleBasedRoute allowedRoles={['user']}>
            <UserDashboard />
          </RoleBasedRoute>
        }
      />
    </Routes>
   </>
  )
}

export default App
