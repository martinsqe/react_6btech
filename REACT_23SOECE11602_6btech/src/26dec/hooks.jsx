import React, {useState} from 'react';
export default function Hooksexample1(){
    const [count, setCount] = useState(0);
    const [name, setName] = useState("");
    const [selected , setSelected] = useState(false);

    return(
        <>
          <h1>Count value is : {count}</h1>
          <h2>Name : {name}</h2>    
          <button onClick={()=>setCount(count+1)}>Increment</button>
          <button onClick={()=>setCount(count-1)}>Decrement</button>
          <br />
          <input
            type="text"
            placeholder="Name"
            onChange={(e) => setName(e.target.value)}
          />
            <br />
            {"Selected Value is : " + selected}:{selected ? "True" : "False"}
            <input 
            type="checkbox" 
            checked={selected}
            onChange={(e) => setSelected(e.target.checked)} />  
        </>
    );
}