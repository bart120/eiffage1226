
import { useState } from "react";
import { AuthContext } from "./AuthContext";
import type { User } from "../model/types";


const STORAGE_KEY = 'AUTH_USER';

function readUser(): User | null {
    const storedUser = sessionStorage.getItem(STORAGE_KEY);
    return storedUser ? JSON.parse(storedUser) : null;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {

    const [user, setUser] = useState<User | null>(readUser());

    const login = (newUser: User) => {
        //test ou appel serveur
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
        setUser(newUser);
    };

    const logout = () => {
        sessionStorage.removeItem(STORAGE_KEY);
        setUser(null);
    };



    return (
        <AuthContext value={{ user, login, logout }} >
            {children}
        </AuthContext>
    );
}