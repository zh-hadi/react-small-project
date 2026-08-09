import { useContext, useRef, useState } from "react"
import { HadiContext } from "../context/test"
import { toast } from "react-toastify";
import { Button, Form, Alert } from "react-bootstrap";


const Stage1 = () => {

    const context = useContext(HadiContext);
    const input = useRef();
    const [error, setError] = useState([false, '']);

    console.log(context)

    const addUser = () => {
        const val = input.current.value;

        if( val == ""){
            toast("Add player name")
            return;
        }
        
        context.addPlayer(val);
        input.current.value = "";
    }

    const inputValidate = (value) => {
        if(value === '') {
            setError([true, "You need to input something!"]);
            return false;
        }
        return true;
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        const val = input.current.value;

        const validate = inputValidate(val);

        if(validate){
            setError([false, '']);
            context.addPlayer(val);
            input.current.value = "";
        }
        
    }

   

  return (
    <>

        <Form onSubmit={handleSubmit}>
            <Form.Group>
                <Form.Control type="text" placeholder="Add player name" name="player" ref={input}/>
            </Form.Group>

            {error[0] ? 
                <Alert>
                    {error[1]}
                </Alert>
            : null}

            <Button className="miami" variant="primary" type="submit">
                Add Player
            </Button>


            {context.players && context.players.length > 0 ? 
                <>
                    <hr/>
                    <div>
                        <ul className="list-group">
                            {context.players.map((player, idx) => (
                                <li key={idx} className="list-group-item
                                    d-flex justify-content-between align-item-center list-group-item-action
                                ">
                                    {player.name}
                                    <span 
                                        onClick={()=>context.removePlayer(player.id)} 
                                        className="badge badge-danger"
                                    >
                                        X
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="action_button" onClick={context.nextHandler}>
                        Next
                    </div>
                </>
            : null}
        </Form>
        {/* <div>
            <input type="text" ref={input}/>
            <button onClick={addUser}>Add User</button>
        </div> */}
        {/* <div>
            {context.players.map( player => {
                return (
                    <div  className="d-flex gap-3" key={player.id}>
                        <div>{player.name}</div>
                        <div onClick={()=>context.removePlayer(player.id)}>X</div>
                    </div>
                );
            })}
        </div> */}

        {/* <div>
            <Button className="action_button btn_2" onClick={startGameHandler}>
                Play 
            </Button>
            <Button className="action_button">
                Reset
            </Button>
        </div> */}
    </>
  )
}

export default Stage1