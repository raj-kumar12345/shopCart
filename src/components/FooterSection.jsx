import React from 'react'

const FooterSection = () => {
  return (
    <footer className="w-full bg-gray-800 text-white py-15 mt-20">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-5">
        
        <h1 className="text-5xl font-extrabold tracking-wider">
          Shop<span className="text-blue-400">Cart</span>
        </h1>

        <p className="text-xl text-gray-300 text-center max-w-2xl">
          Your one-stop destination for premium products, amazing deals,
          and a smooth shopping experience.
        </p>

        <div className="w-32 h-1 bg-blue-500 rounded-full"></div>

        <p className="text-gray-400 text-sm ">
          © 2025 ShopCart. All rights reserved.
        </p>

      </div>
    </footer>
  )
}

export default FooterSection
