import { useContext, useRef } from 'react'
import { MyContext } from '../context'


function UserItem() {
    const context = useContext(MyContext);

    const textInput = useRef();

    const addUserHandler = () => {
        let name = textInput.current.value;
        context.addUser(name);
        textInput.current.value = "";
    }

    console.log(context)
  return (
    <div>
        {context.userStatus ?  context.users.map(user => {
            return <>
                <div key={user.id}>user: {user.name}</div>
                <button onClick={()=> context.deleteUser(user.id)}>Delete</button>
            </>
        }) : null }

        <hr/>

        <button onClick={context.toggleStatus}>Toggle Users</button>
        <hr/>
        <input type="text" ref={textInput}/>
        <button onClick={addUserHandler}>Add User</button>
    </div>
  )
}

export default UserItem