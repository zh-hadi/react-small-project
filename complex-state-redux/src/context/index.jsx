import { createContext } from "react";

const MyContext = createContext();

const MyPorvider = (props) => {

    
    return (
        <MyContext.Provider value={{
            name: "hadiuzzaman",
            users: []
        }}>
            {props.children}
        </MyContext.Provider>
    );
}

export {MyContext, MyPorvider}