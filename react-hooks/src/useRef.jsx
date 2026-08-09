import { useRef } from "react";

const UseRefComponent = () => {

    const textInput = useRef();

    const triggerHandler = () => {
        console.log(textInput.current.value)
    }

    return (
        <>
            <div>
                <h2>Form:</h2>
                <InputComponent ref={textInput}/>
                <button onClick={triggerHandler}>
                    Trigger
                </button>
            </div>
        </>
    );
}


const InputComponent = (props) => {
    return <input type="text" ref={props.ref}/>
}

export default UseRefComponent;