import { useSelector, useDispatch } from "react-redux"
import { addMovie } from "./store/movies";
import { fetchUsers, setType } from "./store/users";
import { useEffect } from "react";

function App() {
  const movies = useSelector((state) => state.movies.list);
  const users = useSelector((state) => state.users)

  const dispatch = useDispatch();

  console.log(users);

  useEffect(()=> {
    dispatch(fetchUsers())
    .unwrap()
    .then(res => {
      console.log(res)
    }).catch(error => {
      console.log(error)
    });
  }, []);

  return (
    <>
      <h2>Movies</h2>
      <ul>
        {movies ? 
          movies.map((movie => (
            <li key={movie.id}>{movie.title}</li>
          )))
        : null}
      </ul>
          
      <hr/>
      <button onClick={()=> dispatch(addMovie({id: 3, title: "Batman"}))}>Add Movie</button>
      <hr />

      <h2>User type is: {users.type}</h2>
      <button onClick={()=> dispatch(setType('Admin'))}>Set Admin</button>
      <hr/>
      {users.loading ?
        <div>Loading....</div>
      : null}
      <ul>
        {users.users ? 
          users.users.map(user => {
            return <li key={user.id}>{user.name}</li>
          })
        : null}
      </ul>
      <button onClick={()=> dispatch(fetchUsers({id: 3, name: "abc"}))}>Get Users</button>
    </>
  )
}

export default App
