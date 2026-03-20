import { useState } from "react"

export default function Count(){
    const [count, setCount]=useState(0)
    function handleAdd(){

        setCount(count+1)
    }



    const style={
    border:'5px solid blue',
    padding:'10px',
    margin:'10px',
    borderRadius:'10px',
    width:'200px',
    
  }
    return(
        <div style={style}>
            <h3>
                count : {count}
            </h3>
            <button onClick={handleAdd}>
                Add
            </button>
        </div>
    )
}