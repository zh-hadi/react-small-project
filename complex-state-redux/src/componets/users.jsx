import React, { createContext, useContext } from 'react'
import { MyContext } from '../context'

const Users = () => {

    const context = useContext(MyContext);

    console.log(context);

  return (
    <div>Users</div>
  )
}

export default Users