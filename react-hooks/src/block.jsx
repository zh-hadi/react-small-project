import { useEffect } from "react";

const Block = () => {

    useEffect(()=> {
        console.log("use effect from Block")


        return () => {
            console.log("Block Removed")
        }
    });


    return (
        <div
            style={{
                background: 'red',
                color: "white",
                padding: "10px",
            }}
        >
            I am a Block Statement
        </div>
    );
}

export default Block;