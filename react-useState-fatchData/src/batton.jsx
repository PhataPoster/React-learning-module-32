import './App.css'

export default function Button(){

    function handleClick(){
        alert('Button 1 Clicked')
    }
    function handleClick2(num){
        alert(`Button 2 Clicked with number ${num}`)
    }

    return(
        <>
        <button className='btn' onClick={handleClick}>button 1</button>

        <button className='btn' onClick={()=>handleClick2(10)}>button 2</button>
        </>
    )
}