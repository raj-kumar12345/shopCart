import React from 'react'
import TopCategorySection from '../components/TopCategorySection'
import { Outlet, useLocation } from 'react-router'

const Products = () => {

    let {pathname} = useLocation();

  return (
    <div>
        {
            pathname === '/home/products/allproducts' ? <Outlet /> : <TopCategorySection />
        }
    </div>
  )
}

export default Products