import React, { useState,useEffect } from "react";
import './Head.css'
import { v4 as uuidv4 } from 'uuid';

const Head = (props) =>{
console.log(props);

let {Data,setData,Data2,setData2,Index,setIndex,Editinput,setEditinput,input,setInput} = props


let HandleChange = (e) =>{
        setInput(e.target.value)


    }
    let HandleChange2 = (e) =>{
        setEditinput(e.target.value)
        // setInput(Editinput)
    }

    let HandleOk = () =>{
       let res = [...Data,{title:input,isCom:false,id:uuidv4()}]
       setData(res)
       setData2(res)
       console.log(res);
       setInput("")
    }
    let HandleUP = () =>{
      let res = [...Data]
      res[Index].title = Editinput
       setData(res)
       setEditinput("")
       setIndex(null)
    }

    return(
    <>
    <h1>To-Do List</h1>
  <div className="a">
     <div className="head">
     <div className="hdmain">
        <input className="input_1" type="text" placeholder="Enter a new task" value={input} onChange={HandleChange} />
     <button className="add" onClick={HandleOk}>ADD</button>
     </div>
     <div className="cmp">
     </div>
      


        {Index!=null && 
        <>
        {/* <h3>Edit</h3> */}
      <div className="hdmain">
            <input className="input_1" type="text" value={Editinput} onChange={HandleChange2} />
          <button className="update" onClick={HandleUP}>UPDATE</button>
      </div>
      </>
      }


   </div>
  </div>
    </>
)}
// Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass

export default Head