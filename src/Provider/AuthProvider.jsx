import React, { useEffect, useState } from 'react';
import app from '../Firebase/Firebase.config';

import {
    getAuth,
    createUserWithEmailAndPassword,
    updateProfile,
    onAuthStateChanged,
    signOut,
    GoogleAuthProvider, // <-- Added for Google Provider configuration
    signInWithPopup     // <-- Added for Popup modal support
} from "firebase/auth";

export const AuthContext = React.createContext(null);

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider(); // <-- Initialize the provider object

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Create User with Email/Password
    const createUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    };

    // Google Sign-In / Automatic Registration
    const signInWithGoogle = () => {
        setLoading(true);
        return signInWithPopup(auth, googleProvider);
    };

    // Update Profile
    const updateUser = (name) => {
        return updateProfile(auth.currentUser, {
            displayName: name,
        });
    };

    // Logout
    const logOut = () => {
        setLoading(true);
        return signOut(auth);
    };

    // Keep User Logged In After Refresh
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            console.log("Current User:", currentUser);
            setUser(currentUser);
            setLoading(false);
        });

        return () => {
            unsubscribe();
        };
    }, []);

    const authData = {
        user,
        setUser,
        loading,
        createUser,
        signInWithGoogle, // <-- Exposed to application views via context
        updateUser,
        logOut,
    };

    return (
        <AuthContext.Provider value={authData}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;