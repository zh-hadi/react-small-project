import { createContext, useState } from "react";
import { toast } from "react-toastify";


const HadiContext = createContext();

const HadiContextProvider = (props) => {
    const [state, setState] = useState(1);
    const [players, setPlayers] = useState([]);
    const [result, setResult] = useState("");

    const addPlayer = (name) => {
        setPlayers(preState => {

            const id = preState.length ? preState[preState.length - 1].id + 1 : 1;

            return [
                ...preState,
                {id: id, name: name}
            ]
        });
    }

    const removePlayer = (id) => {
        setPlayers(preState => {
            return preState.filter(player => player.id != id);
        })
    }

    const getLooserPlayer = () => {
        const winIndex = Math.floor(Math.random() * players.length);
        const looser = players[winIndex];
        setResult(looser.name);
    }

    const nextHandler = () => {
        if(players.length < 2) {
            toast.error("You need more then 2 players!", {position: "top-left"});
            return;
        }
    
        setTimeout(()=>{
            setState(2);
            getLooserPlayer();
        }, 2000);
      
    }

    const reStartGame = () => {
        setResult("");
        setPlayers([]);
        setState(1);
    }


    return (
        <HadiContext.Provider value={{
            state,
            players,
            result,
            // method
            addPlayer: addPlayer,
            removePlayer,
            nextHandler,
            getLooserPlayer,
            reStartGame
        }}>
            { props.children}
        </HadiContext.Provider>
    );
}

export {HadiContext, HadiContextProvider};