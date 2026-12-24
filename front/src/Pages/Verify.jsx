import { useContext , useState , useEffect } from 'react';
import { useNavigate , useSearchParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext.js';
import {CheckCircle , XCircle , Loader2} from "lucide-react";
import axios from "axios";

export const Verify = () => {
  const [searchParams] = useSearchParams()
  const orderId = searchParams.get("orderId")
  const sessionId = searchParams.get("session_id")
  const canceled = searchParams.get("canceled") === "true"
  const {url , clearCart , token} = useContext(ShopContext)
  const navigate = useNavigate();
  const [status , setStatus] = useState(
    !token || canceled || !orderId || !sessionId ? "error" : "loading"
  )

  useEffect(()=>{
    if (!token || canceled || !orderId || !sessionId) {
      if (canceled) {
        let active = true;
        let redirectTimer;
        const cancelUnpaidOrder = async () => {
          if (token && orderId) {
            try {
              await axios.post(
                `${url}/api/order/cancel`,
                { orderId },
                { headers: { token } },
              );
            } catch (err) {
              console.error("Failed to cancel the unpaid order:", err);
            }
          }
          if (active) redirectTimer = setTimeout(() => navigate("/"), 3000);
        };
        cancelUnpaidOrder();
        return () => {
          active = false;
          clearTimeout(redirectTimer);
        };
      }
      return undefined;
    }

    let active = true;
    let redirectTimer;
    const verifyPayment = async()=>{
        try{
          const res = await axios.post(
            `${url}/api/order/verify`,
            { orderId, sessionId },
            { headers: { token } }
          )
          if(res.data.success){
            await clearCart()
            if (active) {
              setStatus("success")
              redirectTimer = setTimeout(()=>navigate("/orders"), 2000)
            }
          }else{
            if (active) {
              setStatus("error")
              redirectTimer = setTimeout(()=>navigate("/"), 3000)
            }
          }
      }catch(err){
          console.error("Failed to verify payment:", err)
          if (active) {
            setStatus("error")
            redirectTimer = setTimeout(()=>navigate("/"), 3000)
          }
        }}
        verifyPayment()
    return () => {
      active = false;
      clearTimeout(redirectTimer);
    };
  },[orderId , sessionId , canceled, url , navigate , token, clearCart])

  return (
    <section className='min-h-screen flex items-center justify-center bg-linear-to-r from-indigo-900 via-purple-900 to-pink-900 text-white px-6'>
      <div className='text-center flex flex-col items-center'>

      {status === "loading" && (
        <div className='flex flex-col items-center'>
          <Loader2 className='w-20 h-20 animate-spin text-cyan-400 mb-6' />
          <h2 className='text-2xl font-semibold'>Verifying your payment...</h2>
        </div>
      )}

      {status === "success" && (
        <div className='flex flex-col items-center animate-pulse'>
            <CheckCircle className='w-20 h-20 text-cyan-400 mb-6 '/>
            <h2 className='text-2xl font-semibold'>
              Payment confirmed
            </h2>
            <p className='text-gray-300 mt-2'>
              Redirecting you to your orders...
            </p>
        </div>
      )}
      
      {status === "error" && (
        <div className='flex flex-col items-center animate-pulse'>
            <XCircle className='w-20 h-20 text-red-400 mb-6 '/>
            <h2 className='text-2xl font-semibold'>
              {canceled ? "Checkout canceled" : "Payment could not be confirmed"}
            </h2>
            <p className='text-gray-300 mt-2'>
              {canceled
                ? "Your payment was canceled. You can continue shopping whenever you're ready."
                : !token
                  ? "Please sign in to check your payment status."
                  : "We couldn't verify your payment. You'll be redirected shortly."}
            </p>
        </div>
      )}

      </div>
    </section>
  )
}
