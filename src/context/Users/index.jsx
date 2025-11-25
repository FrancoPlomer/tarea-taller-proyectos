import { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(UserContext);

    const handleUser = (user) => setUser(user);

    return (
        <UserContext.Provider value={{ user, handleUser }}>
            {children}
        </UserContext.Provider>
    );
}