import { createContext, useState } from "react";

const MyContext = createContext();

const MyProvider = (props) => {

    const [active, setActive] = useState(true);

    const [users, setUsers] = useState([
        {id: 1, name: "Hadiuzzaman"},
        {id: 2, name: "Ismail Hossen"},
        {id: 3, name: "Robel Hossen"},
    ]);

    const addUser = (name) => {
        setUsers((prevUsers)=> {
            let lastUser = prevUsers[prevUsers.length - 1]
            let id = lastUser.id + 1

            return [
                ...prevUsers,
                {id: id, name: name}
            ];
        })
    }

    const deleteUser = (id) => {
        setUsers((prevUsers) => {
            return prevUsers.filter(user => user.id !== id);
        });
    }

    return (
        <MyContext.Provider value={{
            users: users,
            addUser: addUser,
            deleteUser: deleteUser,
            userStatus: active,
            toggleStatus: () => setActive(!active)
        }}>
            {props.children}
        </MyContext.Provider>
    );
}

export {MyContext, MyProvider}