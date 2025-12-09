"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface User {
    _id: string;
    name: string;
    email: string;
    role: "client" | "admin";
}

interface AuthContextType {
    user: User | null;
    token: string | null;

    login: (user: User, token: string) => void;
    logout: () => void;

    loading: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: any) => {
    
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    // Cargar sesión persistente
    useEffect(() => {
        
        const storedUser = localStorage.getItem("user");
        const storedToken = localStorage.getItem("token");

        if (storedUser && storedToken) {
            setUser(JSON.parse(storedUser));
            setToken(storedToken);
        }

        setLoading(false);

    }, []);

    // Login
    const login = (user: User, token: string) => {
        setUser(user);
        setToken(token);

        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("token", token);
    };

    // Logout
    const logout = () => {
        setUser(null);
        setToken(null);

        localStorage.removeItem("user");
        localStorage.removeItem("token");
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                login,
                logout,
                loading
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

// hook para usarlo fácil
export const useAuth = () => useContext(AuthContext);
