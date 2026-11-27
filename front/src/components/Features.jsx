import React from 'react'
import {Truck , ShieldCheck , RefreshCw , Headphones} from "lucide-react";
const featuresData = [
  {
    Icon: Truck,
    title: "Fast Shipping",
    desc: "Free delivery on orders over $100",
    color: "from-cyan-400 to-blue-500",
  },
  {
    Icon: ShieldCheck,
    title: "Secure Shopping",
    desc: "Safe and Reliable Purchase",
    color: "from-green-400 to-emerald-500",
  },
  {
    Icon: RefreshCw,
    title: "Easy Returns",
    desc: "Return or Exchange Within 14 Days",
    color: "from-purple-500 to-pink-500",
  },
  {
    Icon: Headphones,
    title: "24/7 Support",
    desc: "24/7 Customer Support",
    color: "from-yellow-400 to-orange-500",
  },
];

export const Features = () => {
  return (
    <section className='relative w-full bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 text-white py-20'>
      <div className='absolute inset-0 bg-black/30'>

      </div>
      <div className='relative z-10 max-w-7xl mx-auto px-6 sm:px-10 text-center '>
        <h2 className='text-4xl sm:text-5xl font-extrabold mb-12'>
          why chose us ?
        </h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          {
            featuresData.map(({Icon , title , desc ,color} , index)=>(
              <div key={index} className={`bg-white/20 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl flex-col items-center transition-transform transform hover:scale-105 hover:shadow-cyan-600/30`}>
                <div className={`bg-gradient-to-r ${color} w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg mb-6`}>
                  <Icon className="w-10 h-10 text-white"/>
                </div>
                <h3 className='text-2xl font-bold mb-3'>
                    {title}
                  </h3>
                  <p className='text-gray-200 text-base'>
                    {desc}
                  </p>
              </div>
            ))
          }
        </div>
      </div>
    </section>
  )
}
