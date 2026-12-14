// import React from 'react'
// import { useNavigate } from "react-router-dom"
// import Navbar from "../components/Navbar"
import "./Product.css"

const products = [
  {
    id: 1,
    name: "Samsung Galaxy M14 5G",
    category: "Electronics",
    price: "12,499",
    originalPrice: "14,999",
    rating: 4.4,
    reviews: 1850,
    discount: "17%",
    isAvailable: true,
    image: "/Images/products/Samsung_phone.png"
  },

  {
    id: 2,
    name: "Samsung Galaxy M14 5G",
    category: "Electronics",
    price: "12,499",
    originalPrice: "14,999",
    rating: 4.4,
    reviews: 1850,
    discount: "17%",
    isAvailable: true,
    image: "/Images/products/Samsung_phone.png"
  },

  {
    id: 3,
    name: "Samsung Galaxy M14 5G",
    category: "Electronics",
    price: "12,499",
    originalPrice: "14,999",
    rating: 4.4,
    reviews: 1850,
    discount: "17%",
    isAvailable: true,
    image: "/Images/products/Samsung_phone.png"
  },

  {
    id: 4,
    name: "airdopes",
    category: "Electronics",
    price: "5,499",
    originalPrice: "7,999",
    rating: 4.4,
    reviews: 1850,
    discount: "15%",
    isAvailable: true,
    image: "/Images/products/airdopes.png"
  },

  {
    id: 5,
    name: "amazon_echo_dot",
    category: "Electronics",
    price: "10,499",
    originalPrice: "14,999",
    rating: 4.4,
    reviews: 1850,
    discount: "17%",
    isAvailable: true,
    image: "/Images/products/amazon_echo_dot.png"
  },

  {
    id: 6,
    name: "Samsung Galaxy M14 5G",
    category: "Electronics",
    price: "12,499",
    originalPrice: "14,999",
    rating: 4.4,
    reviews: 1850,
    discount: "17%",
    isAvailable: true,
    image: "/Images/products/Samsung_phone.png"
  },

  {
    id: 7,
    name: "Samsung Galaxy M14 5G",
    category: "Electronics",
    price: "12,499",
    originalPrice: "14,999",
    rating: 4.4,
    reviews: 1850,
    discount: "17%",
    isAvailable: true,
    image: "/Images/products/Samsung_phone.png"
  },

  {
    id: 6,
    name: "Samsung Galaxy M14 5G",
    category: "Electronics",
    price: "12,499",
    originalPrice: "14,999",
    rating: 4.4,
    reviews: 1850,
    discount: "17%",
    isAvailable: true,
    image: "/Images/products/Samsung_phone.png"
  },
]








function Product() {
  return (
    <>
      {/* <Navbar/> */}

      <main className='product-page'>
        <section className='products-banner'>
          <div className='banner-content'>
            <h1>All <span>Products</span> </h1>
            <p>Explore our wide range of top quality products</p>
          </div>

        </section>

        {/* Filter option start here */}

        <section className='products-content'>
          {/* The aside tag is semantic HTML 5 element tag is commonly used  */}

          <aside className='filter-sidebar'>

            {/* First Div */}
            <div className='filter-title'>
              <h3>FILTER</h3>
              <button>Clear All</button>
            </div>

            {/* Second Div */}
            <div className='filter-group'>
              <h4>Categories</h4>
              <label><input type='checkbox' />Electronics</label>
              <label><input type='checkbox' />Fashion</label>
              <label><input type='checkbox' />Home & Kitchen</label>
              <label><input type='checkbox' />Beauty</label>
              <label><input type='checkbox' />Sport</label>
              <label><input type='checkbox' />Books</label>
            </div>

            {/* Third Div */}

            <div className='filter-group'>
              <h4>Price Range</h4>
              <input type='range' min="199" max="20000" />
              <div className='price-range'>
                <span>₹199</span>
                <span>₹20,000+</span>
              </div>
            </div>

            {/* Fourth Div */}
            <div className='filter-group'>
              <h4>Rating</h4>
              <label><input type='checkbox' />⭐⭐⭐⭐</label>
              <label><input type='checkbox' />⭐⭐⭐☆</label>
              <label><input type='checkbox' />⭐⭐☆</label>
            </div>

            {/* Fifth Div */}
            <div className='filter-group'>
              <h4>Availblity</h4>
              <label><input type='checkbox' />In stock</label>
              <label><input type='checkbox' />Out of Stock</label>
            </div>

          </aside>

          <div className="products-grid">
            {products.map((product) => (

              <div className="product-card" key={product.id}>

                <div className="product-image">

                  {product.discount && (
                    <span className="discount-badge">-{product.discount}</span>
                  )}

                  <button className="wishlist-button"> ♡ </button>
                  <img src={product.image} alt={product.name} />
                </div>

                <div className="product-info">
                  <small>{product.category}</small>
                  <h3>{product.name}</h3>
                  <div className="rating"> ⭐ {product.rating}
                    <span> ({product.reviews})</span>
                  </div>

                  <div className="product-price">  ₹{product.price}
                    <del> ₹{product.originalPrice} </del>
                  </div>
                  <button className="add-cart-button"> 🛒 Add to Cart </button>
                </div>
              </div>
            ))}
          </div>

        </section>

      </main>

    </>

  )
}
export default Product;