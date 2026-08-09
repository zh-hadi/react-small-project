import React from 'react'
import Users from './componets/users'
import { MyPorvider } from './context'
import Movies from './componets/movies'
import { MoviesContextProvider } from './context/moves'

const App = () => {
  return (
    <div>
      <MyPorvider>
        <MoviesContextProvider>
            <Users />
            <hr />

            <Movies />
        </MoviesContextProvider>
      </MyPorvider>
    </div>
  )
}

export default App