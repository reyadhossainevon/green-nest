import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const PrivateRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    const location = useLocation();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <span className="loading loading-spinner loading-lg text-emerald-600"></span>
            </div>
        );
    }

    if (user) {
        return children;
    }

    // If no user is logged in, show an alert dialog window
    alert("You are not logged in to this website! Please register or log in first.");
    
    // Send them back to login page, but remember where they tried to go
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
};

export default PrivateRoute;