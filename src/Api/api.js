import axios from 'axios';

const BASE_URL = "https://employee-react.onrender.com/emp";

const api = axios.create({
    baseURL: BASE_URL
});

const getToken = () => {
    return localStorage.getItem('token');
}

export async function registerUser(formdata) {
    const res = await api.post('/register', formdata);
    return  res.data;

}

export async function loginUser(email, password) {
    const res = await api.post('/login', { email, password }
    );
    return  res.data;

}

export async function fetchDepartments() {
    const res = await api.get('/departments',
        {
            headers: {
                Authorization: getToken()
            }
        }
    );
    return  res.data;

}

export async function fetchDepartmentById(deptId) {
    const res = await api.get(`/department/${deptId}`,
        {
            headers: {
                Authorization: getToken()
            }
        }
    );
    return res.data;
}




export async function addDepartment(departmentData) {
    const res = await api.post('/add-department', departmentData,
        {
            headers: {
                Authorization: getToken()
            }
        }
    );
    return  res.data;

}
export async function deleteDepartment(deptId) {
    const res = await api.delete(`/delete-department/${deptId}`,
        {
            headers: {
                Authorization: getToken()
            }
        }
    );
    return  res.data;

}

export default api;