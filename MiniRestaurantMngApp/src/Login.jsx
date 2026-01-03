import { useState } from "react"

const Login=()=>{

    const [email, setEmail]=useState("")
    const [password,setPassword]=useState("")

    const navigate= useNavigate()

    const handleLogin=()=>{
        const role = login(email,password)
        if(!role) return alert("Invailid Password")
            navigate(
        role=== "admin"
        ?"/admin/dashboard"
        :"/customer/dashboard"
            )
    };
    return(
<div>
<h2>Login</h2>
<input type="email" placeholder="write email here" onChange={(e)=> setEmail(e.target.value)}/>
<input type="password" placeholder="write password here" onChange={(e)=> setPassword(e.target.value)}/>
<button onClick={handleLogin}>Login</button>



</div>


    )
}

export default Login;