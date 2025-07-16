import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from '../contexts/AuthContext/AuthContext';
import useUserRole from '../hooks/useUserRole';
import Loading from '../components/Loading';

const ModeratorOrAdminRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    const { role, roleLoading } = useUserRole();
    const location = useLocation();

    if (loading || roleLoading) {
        return <Loading />;
    }

    if (!user || (role !== 'admin' && role !== 'moderator')) {
        return <Navigate state={{ from: location.pathname }} to="/forbidden"></Navigate>
    }

    return children;
};

export default ModeratorOrAdminRoute;