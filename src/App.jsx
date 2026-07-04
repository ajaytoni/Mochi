import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const sendWhatsApp = (productName = "", price = "") => {
    const phone = "919550791276";
    let text = "";

    if (productName && price) {
      text = `Hello AJAYTONY Footwear!\n\nI would like to order:\n\nProduct: ${productName}\nPrice: ${price}\n\nPlease share the payment details.`;
    } else {
      text = `Hello AJAYTONY Footwear\n\nName: ${name}\n\nMessage:\n${message}`;
    }

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  const buttonStyle = {
    background: "black",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
    fontWeight: "bold",
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      {/* Navigation */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "#000",
          padding: "20px 50px",
        }}
      >
        <h2 style={{ color: "white" }}>👟 AJAYTONY Footwear</h2>

        <div style={{ display: "flex", gap: "30px" }}>
          <a href="#about" style={{ color: "white", textDecoration: "none" }}>
            About
          </a>
          <a href="#store" style={{ color: "white", textDecoration: "none" }}>
            Store
          </a>
          <a href="#contact" style={{ color: "white", textDecoration: "none" }}>
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "60px",
          background: "#f5f5f5",
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: 1, minWidth: "300px" }}>
          <h1 style={{ fontSize: "30px" }}>Men's & Women's Footwear</h1>
          <p style={{ fontSize: "18px", color: "gray", marginBottom: "30px" }}>
            Premium Shoes, Sneakers, Sandals and Sports Shoes.
          </p>
          <a
            href="#store"
            style={{
              background: "black",
              color: "white",
              padding: "12px 30px",
              textDecoration: "none",
              borderRadius: "5px",
              fontWeight: "bold",
            }}
          >
            Shop Now
          </a>
        </div>

        <div style={{ flex: 1, textAlign: "center", minWidth: "300px", marginTop: "20px" }}>
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
            alt="Hero Shoes"
            style={{
              maxWidth: "100%",
              width: "450px",
              borderRadius: "10px",
            }}
          />
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        style={{
          padding: "70px 50px",
          background: "#c6abab",
          color: "white",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "35px" }}>About AJAYTONY Footwear</h2>
        <p
          style={{
            maxWidth: "900px",
            margin: "20px auto",
            lineHeight: "1.8",
            fontSize: "18px",
          }}
        >
          AJAYTONY Footwear provides premium quality Men's and Women's footwear. We
          offer Sneakers, Sports Shoes, Casual Shoes, Sandals and Heels with
          stylish designs and affordable prices.
        </p>
      </section>

      {/* Store Section */}
      <section
        id="store"
        style={{
          background: "#f3f3f3",
          padding: "70px 40px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "35px",
            marginBottom: "40px",
          }}
        >
          Our Collection
        </h2>

        <div
          style={{
            display: "flex",
            gap: "25px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {/* Item 1 */}
          <div style={{ width: "250px", background: "white", padding: "20px", borderRadius: "10px", textAlign: "center" }}>
            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" alt="Sneakers" style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "5px" }} />
            <h3>Men Sneakers</h3>
            <p style={{ color: "gray" }}>Comfortable everyday sneakers.</p>
            <h3>₹1999</h3>
            <button style={buttonStyle} onClick={() => sendWhatsApp("Men Sneakers", "₹1999")}>Buy Now</button>
          </div>

          {/* Item 2 */}
          <div style={{ width: "250px", background: "white", padding: "20px", borderRadius: "10px", textAlign: "center" }}>
            <img src="https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500" alt="Heels" style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "5px" }} />
            <h3>Women's Heels</h3>
            <p style={{ color: "gray" }}>Elegant party wear heels.</p>
            <h3>₹2499</h3>
            <button style={buttonStyle} onClick={() => sendWhatsApp("Women's Heels", "₹2499")}>Buy Now</button>
          </div>

          {/* Item 3 */}
          <div style={{ width: "250px", background: "white", padding: "20px", borderRadius: "10px", textAlign: "center" }}>
            <img src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500" alt="Sports Shoes" style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "5px" }} />
            <h3>Sports Shoes</h3>
            <p style={{ color: "gray" }}>Best for running and gym.</p>
            <h3>₹2999</h3>
            <button style={buttonStyle} onClick={() => sendWhatsApp("Sports Shoes", "₹2999")}>Buy Now</button>
          </div>

          {/* Item 4 */}
          <div style={{ width: "250px", background: "white", padding: "20px", borderRadius: "10px", textAlign: "center" }}>
            <img src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500" alt="Sandals" style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "5px" }} />
            <h3>Women's Sandals</h3>
            <p style={{ color: "gray" }}>Comfortable stylish sandals.</p>
            <h3>₹1499</h3>
            <button style={buttonStyle} onClick={() => sendWhatsApp("Women's Sandals", "₹1499")}>Buy Now</button>
          </div>

          {/* Item 5 */}
          <div style={{ width: "250px", background: "white", padding: "20px", borderRadius: "10px", textAlign: "center" }}>
            <img src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500" alt="Casual Shoes" style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "5px" }} />
            <h3>Casual Shoes</h3>
            <p style={{ color: "gray" }}>Perfect for daily wear.</p>
            <h3>₹1799</h3>
            <button style={buttonStyle} onClick={() => sendWhatsApp("Casual Shoes", "₹1799")}>Buy Now</button>
          </div>

          {/* Item 6 */}
          <div style={{ width: "250px", background: "white", padding: "20px", borderRadius: "10px", textAlign: "center" }}>
            <img src="https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=500" alt="Formal Shoes" style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "5px" }} />
            <h3>Formal Shoes</h3>
            <p style={{ color: "gray" }}>Premium office wear.</p>
            <h3>₹2599</h3>
            <button style={buttonStyle} onClick={() => sendWhatsApp("Formal Shoes", "₹2599")}>Buy Now</button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        style={{
          background: "#222",
          color: "white",
          padding: "70px",
          textAlign: "center",
        }}
      >
        <h2>Contact Us</h2>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: "320px",
            padding: "12px",
            margin: "10px",
            borderRadius: "5px",
            border: "none",
          }}
        />
        <br />
        <textarea
          rows="5"
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{
            width: "320px",
            padding: "12px",
            margin: "10px",
            borderRadius: "5px",
            border: "none",
          }}
        />
        <br />
        <button
          onClick={() => sendWhatsApp()}
          style={{
            padding: "12px 30px",
            background: "#25D366",
            color: "white",
            border: "none",
            cursor: "pointer",
            borderRadius: "5px",
            fontWeight: "bold",
            marginTop: "10px",
          }}
        >
          Send on WhatsApp
        </button>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: "#000",
          color: "white",
          textAlign: "center",
          padding: "20px",
        }}
      >
        © 2026 AJAYTONY Footwear | Men's & Women's Footwear
      </footer>
    </div>
  );
}

export default App;