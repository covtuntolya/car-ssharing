import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../redux/hooks';
import { selectUser } from '../redux/user/selectors';

interface RoleBasedRouteProps {
    allowedRoles: string[]; 
    children: ReactNode;
}

const RoleBasedRoute:React.FC<RoleBasedRouteProps> = ({ allowedRoles, children }) => {
  const {user}=useAppSelector(selectUser)
    
  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (!allowedRoles.includes(user.role.toLowerCase())) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default RoleBasedRoute;
