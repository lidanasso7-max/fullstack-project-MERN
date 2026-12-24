import { useEffect, useState, useContext } from 'react'
import { ShopContext } from '../context/ShopContext.js'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import productImageUrl from "../utils/productImageUrl.js";
import { parseCartItemKey } from "../utils/cartItemKey.js";

export const Order = () => {
  const {cartItems , all_products , getTotalCartAmount , url , token } = useContext(ShopContext)

  const navigate = useNavigate()

  const total = getTotalCartAmount()
  const shippingFee = 2;
  const totalWithShipping = total + shippingFee;

  const cartProducts = Object.entries(cartItems).map(([key, quantity])=>{
    const { productId, color, size } = parseCartItemKey(key);
    const product = all_products.find((p)=>String(p._id) === productId);
    return product ? {...product, cartKey:key, color, size, quantity} : null;
  }).filter(Boolean)

  const [shipping , setShipping] = useState({
    name : "" , 
    address : "",
    city:"",
    phone:""
  })

  const handleChange=(e)=>{
    setShipping((prev)=>({...prev , [e.target.name] : e.target.value}))
  }

  const placeOrder = async (e)=>{
    e.preventDefault()
    if (!token) {
      navigate("/login");
      return;
    }

    const orderData = {
      address: shipping,
      items: cartProducts.map(({ _id, quantity, color, size }) => ({ _id, quantity, color, size })),
    };

    try {
      const res = await axios.post(`${url}/api/order/place`, orderData, { headers: { token } });
      if (res.data.success) {
        window.location.replace(res.data.session_url);
      } else {
        alert(res.data.message || "We couldn't place your order. Please try again.");
      }
    } catch (error) {
      console.error("Failed to create checkout session:", error);
      alert("We couldn't place your order. Please try again.");
    }
  }
  const hasCartItems = Object.values(cartItems).some((quantity) => quantity > 0);
  useEffect(()=>{
    if (!token) navigate("/login", { replace: true });
    else if (!hasCartItems) navigate("/cart", { replace: true });
  } , [token, hasCartItems, navigate])
  return (

   <section className='relative w-full min-h-screen bg-linear-to-r from-indigo-900 via-purple-900 to-pink-900 text-white py-24 px-6 sm:px-10 '>
    <div className='absolute inset-0 bg-black/30 backdrop-blur-sm pointer-events-none'>

    </div>
    <div className='relative z-10 max-w-5xl mx-auto'>
      <h2 className='text-4xl sm:text-5xl font-extrabold mb-12 text-center'>
        Complete your order
      </h2>
      {cartProducts.length === 0 ? (
          <div className='text-center text-gray-300 mt-20 space-y-6'>
            <p className='text-xl'>
              Your cart is empty.
            </p>
            <button onClick={()=>navigate("/")} className='bg-linear-to-r from-cyan-500 to-blue-500 py-3 rounded-2xl font-semibold text-white hover:opacity-90 transition-all'>
              Return to shopping
            </button>
          </div>
      ) :(
          <div className='grid md:grid-cols-2 gap-10'>
              <div className='space-y-6'>
                {cartProducts.map((item)=>(
                  <div key={item.cartKey} className='flex items-center gap-4 bg-white/10 p-4 rounded-2xl shadow-lg border border-white/20'>
                      <img src={productImageUrl(url, item.image)} alt={item.name} className='w-20 h-20 object-contain rounded-xl' />
                      <div>
                        <h3 className='text-lg font-semibold'>{item.name}</h3>
                        <p className='text-sm text-gray-300'>Quantity: {item.quantity}</p>
                        {(item.color || item.size) && (
                          <p className='text-sm text-gray-300'>
                            {item.color && `Color: ${item.color}`}
                            {item.color && item.size && " · "}
                            {item.size && `Size: ${item.size}`}
                          </p>
                        )}
                        <p className='text-cyan-400 font-bold'>${item.price.toFixed(2)}</p>
                      </div>
                  </div>
                ))}
                <div className='text-xl font-bold mt-6'> 
                  <div className="flex justify-between gap-6 text-base font-medium text-gray-200">
                    <span>Subtotal</span><span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between gap-6 text-base font-medium text-gray-200">
                    <span>Delivery</span><span>${shippingFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between gap-6 border-t border-white/20 pt-3 mt-3">
                    <span>Total</span><span className='text-cyan-400'>${totalWithShipping.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              <div className='bg-white/10 p-8 rounded-3xl backdrop-blur-md border border-white/20 shadow-xl'>
                  <h3 className='text-2xl font-semibold mb-6 text-center'>
                    Shipping details
                  </h3>
                  <div className='space-y-6'>
                    <form onSubmit={placeOrder} className='flex flex-col space-y-1'>
                    <input type="text" name='name' placeholder='Full name' value={shipping.name} onChange={handleChange} required className='w-full bg-white/15 text-white placeholder-gray-300 px-4 py-3 rounded-xl outline-none focus:outline-none focus:ring-2 focus:ring-cyan-400'/>
                    <input type="text" name='address' placeholder='Street address' value={shipping.address} onChange={handleChange} required className='w-full bg-white/15 text-white placeholder-gray-300 px-4 py-3 rounded-xl outline-none focus:outline-none focus:ring-2 focus:ring-cyan-400'/>
                    <input type="text" name='city' placeholder='City' value={shipping.city} onChange={handleChange} required className='w-full bg-white/15 text-white placeholder-gray-300 px-4 py-3 rounded-xl outline-none focus:outline-none focus:ring-2 focus:ring-cyan-400'/>
                    <input type="tel" name='phone' placeholder='Phone number' value={shipping.phone} onChange={handleChange} required className='w-full bg-white/15 text-white placeholder-gray-300 px-4 py-3 rounded-xl outline-none focus:outline-none focus:ring-2 focus:ring-cyan-400'/>
                    <button type="submit" className='w-full bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold py-3 rounded-xl hover:opacity-90 transition-all mt-4'>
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
