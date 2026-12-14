import { Link } from "react-router-dom";
import "./About.css";

const brands = [
  { id: 1, name: "Samsung", image: "/Images/brands/samsung.png" },
  { id: 2, name: "boAt", image: "/Images/brands/boat.png" },
  { id: 3, name: "Puma", image: "/Images/brands/puma.png" },
  { id: 4, name: "LG", image: "/Images/brands/lg.png" },
  { id: 5, name: "Philips", image: "/Images/brands/philips.png" },
  { id: 6, name: "The Ordinary", image: "/Images/brands/ordinary.png" },
  { id: 7, name: "Nivea", image: "/Images/brands/nivea.png" },
  { id: 8, name: "Himalaya", image: "/Images/brands/himalaya.png" },
  { id: 9, name: "Apple", image: "/Images/brands/apple.png" },
  { id: 10, name: "Fastrack", image: "/Images/brands/fastrack.png" },
  { id: 11, name: "Amazon", image: "/Images/brands/amazon.png" },
  { id: 12, name: "Levi's", image: "/Images/brands/levis.png" },
  { id: 13, name: "Nike", image: "/Images/brands/nike.png" },
  { id: 14, name: "Adidas", image: "/Images/brands/adidas.png" },
  { id: 15, name: "Zara", image: "/Images/brands/zara.png" },
  { id: 16, name: "H&M", image: "/Images/brands/hm.png" },
  { id: 17, name: "Canon", image: "/Images/brands/canon.png" },
  { id: 18, name: "Dyson", image: "/Images/brands/dyson.png" },
  { id: 19, name: "Intel", image: "/Images/brands/intel.png" },
  { id: 20, name: "Ray-Ban", image: "/Images/brands/rayban.png" }
];

function About() {
  return (
    <>
      <main className="about-page">
        <section className="about-hero">
          <div className="about-content">
            <div className="about-label">
              <span></span>
              ABOUT US
            </div>

            <h1>About <span>us</span></h1>

            <h2>
              Making everyday shopping simpler,
              <br />
              faster and more enjoyable.
            </h2>

            <p>
              At ShopKart, we believe great products should be accessible
              to everyone. We are an online shopping destination offering
              a wide range of high-quality products at great prices,
              delivered right to your doorstep.
            </p>

            <p>
              From fashion and electronics to home essentials and more —
              we're here to make shopping easier, better, and more
              delightful for you.
            </p>

            <div className="about-buttons">
              <Link to="/products" className="shop-btn">
                Shop now <span>→</span>
              </Link>

              <a href="#brands" className="learn-btn">Learn more</a>
            </div>

            <div className="about-tagline">
              Shop Smarter, Live Better
              <span></span>
            </div>
          </div>
        </section>

        <section className="brands-section" id="brands">
          <div className="brands-heading">
            <h2>Trusted by leading brands</h2>

            <p>
              We're proud to partner with some of the world's most trusted
              brands to bring you the best products and shopping experience.
            </p>
          </div>

          <div className="brands-grid">
            {brands.map((brand) => (
              <div className="brand-item" key={brand.id}>
                <img src={brand.image} alt={brand.name} />
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default About;