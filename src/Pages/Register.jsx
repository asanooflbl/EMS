
import { useState } from "react";
import { registerUser } from "../Api/api";
import { useNavigate } from "react-router-dom";


export default function Register() {  
    const [formdata, setformdata] = useState({name : "", email: "", password: "" });
    
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setformdata({ ...formdata, [name]: value });
        
    }

    const handlesubmit = async(e) => {
        e.preventDefault();
        try {
             await registerUser(formdata);
            alert("Registration Successful");
            setformdata({name : "", email: "", password: "" })
            navigate('/');   //redirect to login page after successful registration
        } catch (error) {
            // console.log("Error during registration:", error);
            alert("Registration Failed");
            
        }
    
    }
    return (
         <div className="bg-white shadow-lg rounded-lg p-8 w-full mx-auto mt-20 max-w-md border border-gray-200">
            <h1 className="text-3xl font-semibold text-center mb-6 text-blue-600">Employee Registration</h1>
            <form onSubmit={handlesubmit}>
                <label className="block text-gray-700 font-medium mb-2" htmlFor="">Username : </label>
                <input className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" placeholder="Enter your username" name="name" value={formdata.name} onChange={handleChange}/>
                <br />
                <label className="block text-gray-700 font-medium mb-2" htmlFor="">Email : </label>
                <input className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" placeholder="Enter your email" name="email" value={formdata.email} onChange={handleChange}/>
                <br />
                <label className="block text-gray-700 font-medium mb-2" htmlFor="">Password : </label>
                <input className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="password" placeholder="Enter your password" name="password" value={formdata.password} onChange={handleChange}/>
                <br />
                <button className="bg-blue-600 hover:bg-blue-700 text-white mt-2 font-medium px-6 py-2 rounded-md transition duration-200" type="submit">Register</button>
            </form>
            
        </div>
    )
}

