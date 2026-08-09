import { useState, useEffect } from "react";
import BlockComponent from "./block";

const App = () => {

  const [count, setCount] = useState(0);
  const [animal, setAnimal] = useState("Dog");
  const [block, setBlock] = useState(false);

  const addOne = () => setCount(count + 1)
  const subOne = () => setCount(count - 1)
  const restCount = () => setCount(0)

  useEffect(()=> {
    console.log("run once");
  }, []);

  useEffect(()=> {
    console.log(count)

    return (()=> {
      console.log("End useEffect count")
    });
  }, [count]);

  useEffect(()=> {
    console.log("animal")
  }, [animal]);

  return (
    <div>
      <div>Count: {count}</div>
      <button onClick={addOne}>Add +1</button>
      <button onClick={subOne}>Sub -1</button>
      <button onClick={restCount}>Reset</button>

      <div>Animal: {animal}</div>
      <button onClick={()=> setAnimal("CAT")}>Change Animal</button>

      <hr/>
      {block ? <BlockComponent /> : null}
      <button  onClick={()=>setBlock(!block)}>Block Button</button>
    </div>
  );
}

export default App