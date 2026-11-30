import React from 'react'
import axios from 'axios'
import { Loader2 } from 'lucide-react'
import { useState , useEffect } from 'react'
import toast from 'react-hot-toast'

const Orders = () => {
  const url = "http://localhost:4000"
  const [orders , setOrders] = useState([])
  const [loading , setLoading] = useState(true)

  const fetchOrders = async()=>{
    try{
      const res = await axios.get(`${url}/api/orders/list`)
      if(res.data.success){
          setOrders(res.data.data)
      }else{
        toast.err("Error")
      }
    }catch(err){
      console.log("Error")
      setLoading(false)
    }
  }

  const updataStatus = async(orderId , newStatus) =>{
    try{
      const res = await axios.post(`${url}/api/order/status` , {
        orderId , status:newStatus
      })
      if(res.data.success){
        setOrders((prev)=>
        prev.map((order)=>
          order.__id ===orderId ?{...order , stauts :newStatus } : order
        ))
      }else{
        toast.error("Error")
      }
    }catch(err){
      console.log(err)
    }
  }
  useEffect(()=>{
    fetchOrders()
  },[])

  if(loading){
    return(
      <section className='min-h-screen flex items-center justify-center bg-linear-to-r from-indigo-900 via-purple-800 tpink'>

      </section>
    )
  }

  return (
    <div>Orders</div>
  )
}

export default Orders