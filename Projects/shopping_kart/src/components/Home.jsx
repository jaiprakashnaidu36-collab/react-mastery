import React, { useEffect, useState } from 'react';
import {useDispatch} from 'react-redux'
import {AddToCart} from '../features/cart/cart'
function Home() {
  const [product , setProduct] = useState([])
  const dispatch = useDispatch()
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch products:', err);
        setLoading(false);
      });
  }, []);


  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {
        product.map((item) =>( 
        <div
        key={item.id}
        className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <div>
            <div className="h-48 w-full flex items-center justify-center mb-4 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-contain"
              />
            </div>
            <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2">
              {item.title}
            </h3>
          </div>

          <div className="mt-4">
            <p className="text-lg font-bold text-gray-900 mb-3">${item.price}</p>
            <button 
            onClick={() => dispatch(AddToCart(item))}
            className="w-full bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-medium py-2 px-4 rounded-lg transition-all cursor-pointer">
              Add to Cart
            </button>
          </div>
        </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
