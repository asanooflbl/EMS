import { useEffect, useState } from "react"
import { addDepartment, deleteDepartment, fetchDepartments } from "../Api/api"

export default function Department() {
    const [departments, setDepartments] = useState([])
    const [departmentName, setdepartmentName] = useState('')
    const [description, setdescription] = useState('')
    

   const fetchData = async() => {
    try {
        const response = await fetchDepartments();
        setDepartments(response);
    } catch (error) {
        console.log("Error fetching departments:", error);
    }
   }
 


   useEffect(() => {
    fetchData();
   }, []);  


    const AddDepartment = async(e) => {
        e.preventDefault();
        try {
            await addDepartment({dept_name : departmentName, description});
            alert("Department Added Successfully");
            setdepartmentName('');
            setdescription('');    
            fetchData(); 
        } catch (error) {
            console.log("Error adding the department:", error);
            alert("Failed to Add Department");
        }
            
        }
    
    const handleDelete = async(id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this department?");
    if (!confirmDelete) {
        return;
    }
    try {
        await deleteDepartment(id);
        alert("Department Deleted Successfully");
        fetchData();
    } catch (error) {
        console.log("Error deleting the department:", error);
        alert("Failed to Delete Department");
    }
    }

 

        

    return (
        <div className=" mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6 text-blue-600">Department Page</h1>
            <form className="bg-white shadow-md rounded-lg p-6 mb-8 border border-gray-200"onSubmit={AddDepartment} action="">
                <label className="block text-gray-700 font-semibold mb-2" htmlFor="departmentName">Department Name:</label>
                <input  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" placeholder="Enter department name" value={departmentName} onChange={(e) => setdepartmentName(e.target.value)} />
                <br />
                <label htmlFor="description">Description:</label>
                <input  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" placeholder="Enter the description" value={description} onChange={(e) => setdescription(e.target.value)} />
                <br />
                <button className="bg-blue-600 hover:bg-blue-700 text-white mt-2 font-medium px-6 py-2 rounded-md transition duration-200" type="submit">Add Department</button>
            </form>

            <hr />

            <h2 className="text-2xl font-bold m-5 ">Departments List</h2>
           <table className="border-2 border-gray-700 border-separate border-spacing-1">
      <thead>
        <tr className="bg-gray-100">
            <th className="border-2 border-gray-700 px-2 py-1">Department Name</th>
            <th className="border-2 border-gray-700 px-3 py-1">Description</th>
          
          <th className="border-2 border-gray-700 px-1 py-1">Actions</th>
        </tr>
      </thead>

      <tbody>
        {departments.map((dept) => (
          <tr key={dept._id}>
            <td className="border-2 border-gray-700 px-2 py-1">
              {dept.department}
            </td>
          
            <td className="border-2 border-gray-700 px-3 py-1">
              {dept.description}
            </td>
           

           
            <td className="border-2 bg-red-500 border-gray-700 px-3 py-1">
             <button onClick={() => handleDelete(dept._id)}>Delete</button>
            </td> 
            

          </tr>
          
        ))}
        
      </tbody>
    </table>
        </div>
    )
}