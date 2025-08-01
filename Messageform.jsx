import { useEffect } from "react";
import { useRef } from "react";
export default function Messageform() 
{
    const nameRef=useRef(null)
    const emailRef=useRef(null)
    const msgRef=useRef(null)
    useEffect(()=>{
        nameRef.current.focus()
    },[])
    let handleChange=(e)=>
    {
        console.log(e.target.value);
    }
    let handleSubmit=(e)=>
        {
            e.preventDefault()
            console.log("Name:",nameRef.current.value);
            console.log("Email:",emailRef.current.value);
            console.log("Message:",msgRef.current.value);
            nameRef.current.value=""
            emailRef.current.value=""
            msgRef.current.value=""
        }
  return (
    <>
    <h1>Contact Us</h1>
    <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input onChange={handleChange} type="text" ref={nameRef}></input><br></br>
        <label>Email:</label>
        <input type="text" ref={emailRef}></input><br></br>
        <label>Message:</label>
        <input type="text" ref={msgRef}></input><br></br>
        <input type="submit"></input>
    </form>
    </>
  )
}
