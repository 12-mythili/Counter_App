import React,{useState,useEffect} from 'react'

function Effect() {

    //state variable
    const[name,setName]=useState('');


    useEffect(()=>{
        const saved=localStorage.getItem('name');
        if(saved) setName(saved);
    },[]

    )

    const handleChange=(e)=>{
        setName(e.target.value);
        //Get name from value from and store in local storage web browser
        localStorage.setItem('name',e.target.value);
    }
    return (
    <div>
        <input type='text' placeholder='Enter your name' value={name} onChange={handleChange}/>
        <p>Hello,{name || 'Stranger'}</p>
    </div>
)
}

export default Effect
