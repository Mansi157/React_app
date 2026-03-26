'use client'
import { SubmitEvent, useEffect, useRef, useState } from "react"
import axios from "axios";
import { useRouter } from "next/navigation";
import { useTitle } from "@/hooks/useTitle";
import { useDispatch, UseDispatch } from "react-redux";


export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const router=useRouter();  //  console.log("login render...");
    const usernameref=useRef<HTMLInputElement>(null)
    useTitle('Login');
     const dispatch = useDispatch();
    //useEffect invoke once when the component is mounted
   useEffect(()=>{
    console.log("login mounted...");
    usernameref.current?.focus();
    return()=>{    console.log("login unmounted...");}//callback
   },[])

    // useEffect(()=>{
    //     document.title=document.title+' Login';
    // },[]);
    async function handlelogin(evt: SubmitEvent<HTMLFormElement>) {

        evt.preventDefault();
        if (username && password) {
            const url = "http://localhost:9000/login";
            try {
                const response = await axios.post(url, { name: username, password: password });
                setMessage("");
                dispatch({type:"login",payload:{
                    isAuthenticated:true,
                    username,
                    accessToken:response.data.accessToken,
                    refreshToken:response.data.refreshToken
                }})
                router.push("/");
            }
            catch (error) {
                setMessage("Invalid the credentials");
                dispatch({type:"logout"});
            }


        }
        else {
            setMessage("Enter the credentials")
        }
        //alert("login");
    }
    return (
        <div>
            <h4>Login</h4>
            {message ? <div className="alert alert-warning" >
                {message}
            </div> : null}
            <form onSubmit={handlelogin}>
                <div className="form-group">
                    <label htmlFor="username">UserName</label>
                    <input ref={usernameref} type="text" id="username" className="form-control" placeholder="User ID" value={username} onChange={evt => setUsername(evt.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" className="form-control" placeholder="password" value={password} onChange={evt => setPassword(evt.target.value)} />
                </div>
                <br />
                <button className="btn btn-success">Login</button>
            </form>
        </div>
    )
}