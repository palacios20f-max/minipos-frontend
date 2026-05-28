import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

type AuthUser = {
    token: string;
    email: string;
} | null;

type AuthContextType = {
    user: AuthUser;
    login: (token: string, email: string) => void;
    logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {

    const [user, setUser] = useState<AuthUser>(() => {
        const token = localStorage.getItem("token");
        const email = localStorage.getItem("email");

        return token && email ? { token, email } : null;
    });

    function login(token: string, email: string) {
        localStorage.setItem("token", token);
        localStorage.setItem("email", email);

        setUser({ token, email });
    }

    function logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("email");

        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);

    if (!ctx) {
        throw new Error("useAuth must be inside AuthProvider");
    }

    return ctx;
}