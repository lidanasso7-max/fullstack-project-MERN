import { useEffect , useState } from 'react'
import {Trash2 , Shield , User } from 'lucide-react'
import axios from 'axios'
import { API_URL } from '../config/api'

const Users = () => {
    const [users , setUsers] = useState([])
    const [loading , setLoading] = useState(true)

    const demoteToUser = async(id)=>{
        try{
            const {data} = await axios.put(
                `${API_URL}/api/users/demote/${id}`,
                {},
                {headers:{token:localStorage.getItem("adminToken")}}
            )
            if(!data.success){
                throw new Error(data.message || "Unable to demote this user")
            }
            setUsers((prev)=>prev.map((u)=>(u._id===id ? {...u,role:"user"} : u)))
            alert("User demoted successfully.");
        
        }catch(err){
            console.error("Failed to demote user:", err)
            alert(err.response?.data?.message || err.message || "Unable to demote the user. Please try again.")
        }
    }

    const promoteToAdmin = async(id)=>{
        try{
            const {data} = await axios.put(
                `${API_URL}/api/users/make-admin/${id}`,
                {},
                {headers:{token:localStorage.getItem("adminToken")}}
            )
            if(!data.success){
                throw new Error(data.message || "Unable to promote this user")
            }
            setUsers((prev)=>prev.map((u)=>(u._id ===id ? {...u,role:"admin"} : u)))
            alert("User promoted to admin successfully.");
        } catch(err){
            console.error("Failed to promote user:", err)
            alert(err.response?.data?.message || err.message || "Unable to promote the user. Please try again.")
        }
    }

    const deleteUser = async(id)=>{
        if(!window.confirm("Are you sure you want to delete this user?")) return;
            try{
                const res = await axios.delete(`${API_URL}/api/users/delete/${id}`, {
                    headers: { token: localStorage.getItem("adminToken") }
                })
                if(res.data && res.data.success){
                    setUsers((prev)=> prev.filter((u)=>u._id !== id))
                    alert("User deleted successfully.");
                }else{
                    alert("Unable to delete the user. Please try again.");
                }
        }catch(err){
            console.error("Failed to delete user:", err)
            alert(err.response?.data?.message || "Unable to delete the user. Please try again.");
        }
    }

    useEffect(() => {
      let active = true;
      const loadUsers = async () => {
        try {
          const res = await axios.get(`${API_URL}/api/users/list`, {
            headers: { token: localStorage.getItem("adminToken") }
          });
          if (active) setUsers(res.data?.success ? res.data.data || [] : []);
        } catch (err) {
          console.error("Failed to load users:", err);
          if (active) setUsers([]);
        } finally {
          if (active) setLoading(false);
        }
      };
      loadUsers();
      return () => {
        active = false;
      };
    }, [API_URL]);
  return (
    <section className='md:ml-64 md:w-[calc(100%_-_16rem)] min-h-screen bg-linear-to-r from-indigo-900 via-purple-900 to-pink-900 text-white py-24 px-6 sm:px-10'>
        <div className='max-w-6xl mx-auto'>
            <h2 className='text-4xl sm:text-5xl font-extrabold mb-12 text-center'>
                User management
            </h2>
            {
                loading ? (
                    <div className='text-center text-gray-300 text-lg'>
                        Loading users...
                    </div>
                ):
                users.length === 0 ?(
                    <div className='text-center text-gray-400 text-lg'>
                        No users found.
                    </div>
                ) :(
                    <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
                        {users.map((user)=>(
                            <div key={user._id} className='bg-white/10 border gap-y-1 border-white/20 backdrop-blur-md rounded-3xl p-2 flex flex-col items-center text-center shadow-lg hover:shadow-indigo-500/40 transition-all '>
                                <div className='w-20 h-20 rounded-full from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center  overflow-hidden'>
                                    {user.avatar ? (
                                        <img src={user.avatar} alt={`${user.name}'s avatar`} className='w-20 h-20 rounded-full object-cover ' />
                                    ):(
                                        <User className='w-10 h-10 text-white'/>
                                    )}
                                </div>
                                <h3 className='text-xl font-bold'>
                                    {user.name}
                                </h3>
                                <p className='text-gray-300 text-sm mb-3'>
                                    {user.email}
                                </p>
                                <div className={`px-4 py-2 rounded-full text-sm font-semibold mb-4 mt-1 ${user.role === "admin" ? "bg-yellow-400/80 text-black flex items-center gap-1" : "bg-cyan-500/80 text-white"}`}>
                                    {user.role === "admin" && <Shield className='w-4 h-4'/>}
                                    {user.role ==="admin" ? "Admin" : "Customer"}
                                </div>

                                <button onClick={()=>deleteUser(user._id)} disabled={user.role !== "user"} className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${user.role === "admin" ? "bg-gray-500/40 cursor-not-allowed" : "bg-red-500 hover:bg-red-600"}`}>
                                    <Trash2 className='w-5 h-5'/> Delete User
                                </button>

                                <button onClick={()=>promoteToAdmin(user._id)} disabled={user.role === "admin"} className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${user.role === "admin" ? "bg-gray-500/40 cursor-not-allowed" : "bg-yellow-500 hover:bg-yellow-600"}`}>
                                    <Shield className='w-5 h-5'/>
                                    {user.role === "admin" ? "Admin" : "Promote to admin"}
                                </button>
                                <button onClick={()=>demoteToUser(user._id)} disabled={user.role !== "admin"} className={`flex items-center gap-2 px-4 py-2 mb-2 rounded-lg font-semibold transition-all ${user.role === "admin" ? "bg-red-500 hover:bg-red-600" : "bg-gray-500/40 cursor-not-allowed"}`}>
                                    <User className='w-5 h-5'/> Demote to customer
                                </button>
                            </div>
                        ))}
                    </div>
                )
            }
        </div>
    </section>
  )
}

export default Users