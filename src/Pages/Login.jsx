import { useState } from "react"
import { loginUser } from "../Api/api";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {  
    const [email, setemail] = useState('')
    const [password, setpassword] = useState('')
     

    const navigate = useNavigate();


    const handleSubmit = async(e) => {
        e.preventDefault();
        console.log(email, password);
          try {
            const response = await loginUser(email, password);
            console.log(response);
            alert("Login Successful");
            localStorage.setItem('token', response.token);
            //redirect to departments page after login
            navigate('/departments');
            setemail('');
            setpassword('');
          } catch (error) {
            // console.log("Error during login:", error);
            alert("Login Failed");
            
          }
    }
    return (
        <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md border border-gray-200 mx-auto mt-20">
             <h1 className="text-3xl font-semibold text-center mb-6 text-blue-600">Login Page</h1>
            <form className="mb-4" onSubmit={handleSubmit} action="">
                <label className="block text-gray-700 font-medium mb-2"  htmlFor="">Email:</label>
                <input className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" placeholder="Enter your email" value={email} onChange={(e) => setemail(e.target.value)} />
                <br />
                <label className="block text-gray-700 font-medium mb-2"  htmlFor="">Password:</label>
                <input className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="password" placeholder="Enter your password" value={password} onChange={(e) => setpassword(e.target.value)} />
                <br />
                <button className="bg-blue-600 hover:bg-blue-700 text-white mt-2 font-medium px-6 py-2 rounded-md transition duration-200" type="submit">Login</button>
            </form>
            <p>
                Not Registered Yet? Sign up <Link className="text-blue-600" to="/register">Register</Link>
            </p>
           
        </div>
    )
}