import React, { useEffect } from 'react'
import { useState , useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export const Order = () => {
  const {cartItems , all_products , getTotalCartAmount , url , token } = useContext(ShopContext)

  const navigate = useNavigate()

  const total = getTotalCartAmount()

  const cartProducts = Object.keys(cartItems).map((id)=>{
    const product = all_products.find((p)=>p._id === id);
    return product ? {...product , quantity:cartItems[id]} : null;
  }).filter(Boolean)

  const [shipping , setShipping] = useState({
    name : "" , 
    address : "",
    city:"",
    phone:""
  })

  const handleChange=(e)=>{
    setShipping({...shipping , [e.target.name] : e.target.value})
  }

  const placeOrder = async (e)=>{
    e.preventDefault()
    if(!shipping.name || !shipping.address || !shipping.city || !shipping.phone){
      alert("please fill all shipping data")
      return;
    }

    const orderItems = cartProducts.map((item) => ({
      ...item,
      quantity: item.quantity,
    }));

    const orderData = {
      address: shipping,
      items: orderItems,
      amount: getTotalCartAmount() + 2,
    };

    try {
      const res = await axios.post(`${url}/api/order/place`, orderData, { headers: { token } });
      if (res.data.success) {
        window.location.replace(res.data.session_url);
      } else {
        alert(res.data.message || "Error placing order");
      }
    } catch (error) {
      console.log(error);
      alert("Error placing order");
    }
  }
  useEffect(()=>{
    if(!token){
      navigate("/cart")
    }else if (getTotalCartAmount()=== 0){
      navigate("/cart")
    }
  } , [token])
  return (

   <section className='realative w-full min-h-screen bg-linear-to-r from-indigo-900 via-purple-900 to-pink-900 text-white py-24 sm:px-10 '>
    <div className='absolute inset-0 bg-black/30 backdrop-blur-sm pointer-events-none'>

    </div>
    <div className='relative z-10 max-w-5xl mx-auto'>
      <h2 className='text-4xl sm:text-5xl font-extrabold mb-12 text-center'>
        complete the order
      </h2>
      {cartProducts.length === 0 ? (
          <div className='text-center text-gray-300 mt-20 space-y-6'>
            <p className='text-xl'>
              the cart is empty now 🛒
            </p>
            <button onClick={()=>navigate("/")} className='bg-linear-to-r from-cyan-500 to-blue-500 py-3 rounded-2xl font-semibold text-white hover:opacity-90 transition-all'>
              Return to shopping
            </button>
          </div>
      ) :(
          <div className='grid md:grid-cols-2 gap-10'>
              <div className='space-y-6'>
                {cartProducts.map((item)=>(
                  <div key={item._id} className='flex items-center gap-4 bg-white/10 p-4 rounded-2xl shadow-lg border border-white/20'>
                      <img src={url + "/images/" + item.image} className='w-20 h-20 object-contain rounded-xl' />
                      <div>
                        <h3 className='text-lg font-semibold'>{item.name}</h3>
                        <p className='text-sm text-gray-300'>quantity : {item.quantity}</p>
                        <p className='text-cyan-400 font-bold'>${item.price.toFixed(2)}</p>
                      </div>
                  </div>
                ))}
                <div className='text-xl font-bold mt-6'> 
                  the total :
                  <span className='text-cyan-400 ml-2'>
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>
              <div className='bg-white/10 p-8 rounded-3xl backdrop-blur-md border border-white/20 shadow-xl'>
                  <h3 className='text-2xl font-semibold mb-6 text-center'>
                    shipping Details
                  </h3>
                  <div className='space-y-6'>
                    <form onSubmit={placeOrder}>
                    <input type="text" name='name' placeholder='full name' value={shipping.name} onChange={handleChange} className='w-full bg-white/15 text-white placeholder-gray-300 px-4 py-3 rounded-xl outline-none focus-2 focus:ring-cyan-400'/>
                    <input type="text" name='address' placeholder='full address' value={shipping.address} onChange={handleChange} className='w-full bg-white/15 text-white placeholder-gray-300 px-4 py-3 rounded-xl outline-none focus-2 focus:ring-cyan-400'/>
                    <input type="text" name='city' placeholder='city' value={shipping.city} onChange={handleChange} className='w-full bg-white/15 text-white placeholder-gray-300 px-4 py-3 rounded-xl outline-none focus-2 focus:ring-cyan-400'/>
                    <input type="text" name='phone' placeholder='phone number' value={shipping.phone} onChange={handleChange} className='w-full bg-white/15 text-white placeholder-gray-300 px-4 py-3 rounded-xl outline-none focus-2 focus:ring-cyan-400'/>
                    <button type="button" onClick={placeOrder} className='w-full bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold py-3 rounded-xl hover:opacity-90 transition-all mt-4'>
                      Confirm Order
                    </button>
                    </form>
                  </div>
              </div>
          </div>
      )}
    </div>
   </section>
  )
}
