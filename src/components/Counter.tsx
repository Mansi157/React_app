// counter count={5}
'use client'

import { ChangeEvent, useEffect, useRef, useState } from "react";

type CounterProps ={
    count: number;
}
export default function Counter(props: CounterProps){
    const [count, setCount] = useState(props.count);
    const inputRef = useRef<HTMLInputElement>(null);
    const clickCount=useRef(0);

  //  let clickCount=0
      useEffect(()=>{console.log(count,"count update")},[count])
     useEffect(()=>{
        setInterval(()=>{
            console.log("count",count);
        },5000);
        console.log(count,"count update")},[count])

    function inc(){
        console.log("increment counter...");
        clickCount.current++;
        console.log(clickCount,"Clickcount");
      setCount(count+1);
        console.log("count", count);
    }
    // function dec(){
    //     console.log("increment counter...");
    //     setCount((prevCount) => prevCount-1);
    //     setCount((prevCount) => prevCount-1); // will get decremented by 2
    // }
    function handleChange(evt: ChangeEvent<HTMLInputElement>){
        setCount(evt.target.valueAsNumber);
        
    }
    return (
        <div>
            <h4> Count : {count} </h4>
            <div>
                <button onClick={inc}>++</button> &nbsp;
                <button onClick={()=>setCount(count-1)}>--</button>
            </div>
            <br />
            <div>
                <input type="number" value={count} onChange={handleChange}/>
            </div>
            <div>
                <input ref={inputRef} type="number" placeholder="Enter the new count"/> &nbsp;
                <button onClick={()=>setCount(inputRef.current?.valueAsNumber || 0)}>Update Count</button>
            </div>
        </div>
    )
}