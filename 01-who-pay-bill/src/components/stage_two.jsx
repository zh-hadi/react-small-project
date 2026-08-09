import { useContext } from "react"
import { HadiContext } from "../context/test"

const Stage2 = () => {
    const context = useContext(HadiContext);


  return (
    <>
        <div>
            <div>Looser is: </div>
            <span>{context.result}</span>
        </div>
        <div 
            className="action_button" 
            onClick={()=> context.reStartGame()}
        >
            Gave over!
        </div>
        <div className="action_button btn_2" onClick={()=> context.getLooserPlayer()}>
            Get new looser
        </div>
    </>
  )
}

export default Stage2