import { useState, useContext } from 'react'
import { categories } from "../assets/data"
import { ShoppingBag } from 'lucide-react'
import { ShopContext } from '../context/ShopContext.js'
import { Link } from 'react-router-dom'
import productImageUrl from "../utils/productImageUrl.js";

export const Categories = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const {addToCart , url , all_products} = useContext(ShopContext);
  const filterProducts = selectedCategory === "All"
    ? all_products
    : all_products.filter((product) => product.category === selectedCategory);
  return (
    <section className='relative w-full min-h-screen bg-linear-to-r from-indigo-900 via-purple-900 to-pink-900 text-white py-24 px-6 sm:px-10'>
      <div className='absolute inset-0 bg-black/30 backdrop-blur-sm'>

      </div>
      <div className='relative z-10 max-w-7xl mx-auto text-center'>
        <h2 className='text-4xl sm:text-5xl font-extrabold mb-12'>
          Shop by Category
        </h2>
        <div className='flex flex-wrap justify-center gap-6 mb-16'>

          {/* Show every product when no category is selected. */}
          <button onClick={() => setSelectedCategory("All")} className={`px-6 py-3 rounded-2xl font-semibold text-lg transition-all shadow-lg ${selectedCategory === "All" ? "bg-linear-to-r from-cyan-400 to-blue-500 text-white shadow-cyan-400/50 scale-105" : "bg-white/10 hover:bg-white/20 text-gray-200"}`}>
            All
          </button>

          {/* Render the available category buttons. */}
          {categories.map((cat) => (
            <button key={cat.name} onClick={() => setSelectedCategory(cat.name)} className={`px-6 py-3 rounded-2xl font-semibold text-lg transition-all shadow-lg ${selectedCategory === cat.name ? "bg-linear-to-r from-cyan-400 to-blue-500 text-white shadow-cyan-400/50 scale-105" : "bg-white/10 hover:bg-white/20 text-gray-200"}`}>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Show products matching the selected category. */}
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10'>
          {filterProducts.length === 0 ? (
            <p className="col-span-full text-gray-300">
              No products are available in this category yet.
            </p>
          ) : filterProducts.map((Product) => (
            <article key={Product._id} className='bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl overflow-hidden shadow-2xl hover:scale-105 hover:shadow-cyan-400/30 transition-all duration-500'>
              <Link to={`/product/${Product._id}`} className="block">
                <div className='relative w-full h-64 flex items-center justify-center bg-linear-to-b from-purple-800/40 to-transparent'>
                  <img src={productImageUrl(url, Product.image)} alt={Product.name} className='object-contain w-56 h-56 hover:scale-105 duration-500' />
                </div>
              <div className='p-5 text-left'>
                <h3 className='text-xl font-bold mb-2 truncate'>
                  {Product.name}
                </h3>
                <p className='text-gray-300 text-sm mb-4 line-clamp-2'>
                  {Product.description}
                </p>
              </div>
              </Link>
              <div className='px-5 pb-5 text-left'>
                <div className='flex justify-between items-center '>
                    <span className='text-xl font-bold text-cyan-400'>
                      ${Product.price.toFixed(2)}
                    </span>
                    <button type="button" onClick={()=>addToCart(Product._id)} className='flex cursor-pointer hover:scale-105 items-center gap-2 bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 px-4 py-2 rounded-xl font-semibold hover:opacity-90 transition-all text-white shadow-lg'>
                        <ShoppingBag className='w-5 h-5'/> Add to cart
                    </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
