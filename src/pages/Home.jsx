
// import React from "react";
// import Navbar from "../components/Navbar";
import "../pages/Home.css";

const products = [

  {
    id: 1,
    name: "boAt Rockerz 450",
    category: "Electronics",
    price: 1599,
    rating: 4.5,
    reviews: 1200,
    image: "/Images/products/headphones.png"
  },


  {
    id: 2,
    name: "Noise ColorFit Pro 4",
    category: "Electronics",
    price: 2999,
    rating: 4.6,
    reviews: 2300,
    image: "/Images/products/noisefit.png"
  },

  {
    id: 3,
    name: "Red Tape Sneakers",
    category: "Fashion",
    price: 2099,
    rating: 4.5,
    reviews: 890,
    image: "/Images/products/sneakers.png"
  },


  {

    id: 4,
    name: "Levi's Jeans",
    category: "Fashion",
    price: 2099,
    rating: 4.5,
    reviews: 890,
    image: "/Images/products/jeans.png",
  },

  {

    id: 5,
    name: "boAt Airdopes 141",
    category: "Electronics",
    price: 1299,
    rating: 4.4,
    reviews: 3400,
    image: "/Images/products/airdopes.png",
  },

  {
    id: 6,
    name: "Iphone 17 pro max",
    category: "Electronics",
    price: 124000,
    rating: 4.9,
    reviews: 2100,
    image: "/Images/products/iphone.png",
  },

  {
    id: 7,
    name: "Men's Casual Shirt",
    category: "Fashion",
    price: 899,
    rating: 4.3,
    reviews: 760,
    image: "/Images/products/ferrari.png",
  },

  {
    id: 8,
    name: "Minimalist Table Lamp",
    category: "Home & Kitchen",
    price: 1199,
    rating: 4.5,
    reviews: 540,
    image: "/Images/products/lamp.png",
  },
];


function Home() {
  return (
    <>
      {/* <Navbar /> */}

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1> Good Choices. <br /> <span>Great Prices.</span> </h1>

          <p> Everything you need, <br /> delivered to your door. </p>

          <div className="hero-buttons">
            <button className="shop-btn">Shop Now →</button>
            <button className="deal-btn">Explore Deals</button>
          </div>

          {/* Hero Benefits */}
          <div className="hero-benefits">
            <div className="benefit-item">
              <img src="/Icons/secure.png" />  <p>100% Secure Payments</p> </div>
            <div className="benefit-item">
              <img src="/Icons/clock.png" /> <p>7 Days Easy Returns</p> </div>
            <div className="benefit-item">
              <img src="/Icons/express-delivery.png" /> <p>Fast & Free Delivery</p> </div>
          </div>
        </div>
      </section>



      {/* Shop By Category */}
      <section className="category-section">

        <div className="section-heading">
          <h2>Shop by Category</h2>
          <a href="#">View All Categories</a>
        </div>

        <div className="category-list">

          {/* Card 1 */}
          <div className="category-card electronics">
            <img src="/Images/category-electronics.png" alt="Electronics" />
            <h3>Electronics</h3>
            <p>1200+ Products</p>
          </div>

          {/* Card 2 */}
          <div className="category-card fashion">
            <img src="/Images/category-fashion.png" alt="Fashion" />
            <h3>Fashion</h3>
            <p>1800+ Products</p>
          </div>

          {/* Card 3*/}
          <div className="category-card home-kitchen">
            <img src="/Images/category-home.png" alt="Home & Kitchen" />
            <h3>Home & Kitchen</h3>
            <p>950+ Products</p>
          </div>

          {/* Card 4*/}
          <div className="category-card beauty">
            <img src="/Images/category-beauty.png" alt="Beauty & Personal Care" />
            <h3>Beauty & Personal Care</h3>
            <p>750+ Products</p>
          </div>

          {/* Card 5 */}
          <div className="category-card sports">
            <img src="/Images/category-fitness.png" alt="Sports & Fitness" />
            <h3>Sports & Fitness</h3>
            <p>600+ Products</p>
          </div>

          {/* Card 6 */}
          <div className="category-card books">
            <img src="/Images/category-books.png" alt="Books & Stationery" />
            <h3>Books & Stationery</h3>
            <p>500+ Products</p>
          </div>

        </div>

      </section>


      {/* Trending Products */}
      <section className="products-section" id="trending">
        <div className="section-heading">

          <div className="trending-heading">
            <h2 className="trending-title">
              <span className="trending-icon">
                <img src="/Icons/trending.png" alt="Trending" />
              </span>

              <span> Trending <strong>Now</strong> </span>
            </h2>

            <div className="trending-accent"></div>

            <p className="trending-subtitle">
              Most popular choices this week
            </p>
          </div>

          <a href="/products" className="view-products"> View All Products <span>→</span> </a>
        </div>




        <div className="trending-product-grid">
          {products.map((product) => (

            <div className="trending-product-card" key={product.id}>

              <div className="trending-product-image">
                <img src={product.image}
                  alt={product.name} />
              </div>

              <span className="trending-product-category">
                {product.category}
              </span>

              <span className="trending-product-rating">
                ⭐ {product.rating} ({product.reviews})
              </span>

              <h3>{product.name}</h3>

              <div className="product-price">
                ₹{product.price}
              </div>

              <div className="trending-product-actions">
                <button className="trending-buy-now-button"> Buy Now </button>
                <button className="trending-cart-button">
                  <img
                    src="/Icons/product-cart.png"
                    alt="Cart"
                  />
                </button>
              </div>

            </div>
          )
          )}

        </div>

      </section>






    </>
  );
}
export default Home;