import { useState } from "react";
import './App.css'

export default function Batsman() {
    const [runs, setRuns] = useState(0);

    const handleSingle = ()=>{
        setRuns(runs+1);
    }

    const handleFour = ()=>{
        setRuns(runs + 4);
    }

    const handleSix = ()=>{
        setRuns(runs + 6);
    }

    const style={
        border:'5px solid red',
        padding:'10px',
        margin:'10px',
        borderRadius:'10px',
        // width:'200px',
    }
    return(
        <div style={style}>
            <h3>Runs: {runs} </h3>
            <button onClick = {handleSingle} className="btn">single</button>
            <button onClick ={handleFour} className="btn">four</button>
            <button onClick ={handleSix} className="btn">six</button>
        </div>
    )
}