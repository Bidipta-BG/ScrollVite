import { DESIGN_REGISTRY } from "../designs/registry";
import { Link } from "react-router-dom";

export default function Home() {
  const designs = Object.values(DESIGN_REGISTRY);

  // Fallback images based on category or index
  const getPlaceholder = (index) => {
    const topics = ['wedding', 'party', 'invite', 'celebration', 'flowers'];
    return `https://images.unsplash.com/photo-${index % 2 === 0 ? '1511795409834-ef04bbd61622' : '1519741497674-611481863552'}?auto=format&fit=crop&q=80&w=800`;
  };

  return (
    <div style={containerStyle}>
      <section style={heroSectionStyle}>
        <h1 style={heroTitleStyle}>
          Create Beautiful <span style={{ color: "#7c4dff" }}>Digital Invitations</span>
        </h1>
        <p style={heroSubtitleStyle}>
          Elegant wedding, birthday, and event invitations — beautifully crafted and easy to share.
        </p>
      </section>

      <section style={categorySectionStyle}>
        {["All", "Wedding", "Birthday", "Housewarming"].map((cat) => (
          <button key={cat} style={categoryButtonStyle}>{cat}</button>
        ))}
      </section>

      <section style={gridWrapperStyle}>
        <div style={gridStyle}>
          {designs.map((design, index) => (
            <Link key={design.key} to={`/design/${design.key}`} style={linkWrapperStyle}>
              <div 
                style={cardStyle}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
              >
                <div style={imageContainerStyle}>
                    <img
                      // Uses your registry image, but falls back to Unsplash if yours is missing
                      src={design.previewImage || getPlaceholder(index)}
                      alt={design.name}
                      style={imageStyle}
                      onError={(e) => { e.target.src = getPlaceholder(index); }}
                    />
                </div>

                <div style={cardContentStyle}>
                  <h3 style={cardTitleStyle}>{design.name}</h3>
                  <div style={cardFooterStyle}>
                    <span style={priceStyle}>₹{design.price}</span>
                    <button style={viewButtonStyle}>View Design</button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ---- Modern Styles ---- */

const containerStyle = {
  backgroundColor: "#fcfcfd",
  minHeight: "100vh",
  fontFamily: "'Inter', sans-serif",
};

const heroSectionStyle = {
  padding: "80px 24px 40px",
  textAlign: "center",
  background: "linear-gradient(180deg, #f3f0ff 0%, #fcfcfd 100%)",
};

const heroTitleStyle = {
  fontSize: "clamp(2rem, 5vw, 3.5rem)",
  fontWeight: "800",
  marginBottom: "16px",
};

const heroSubtitleStyle = {
  fontSize: "1.1rem",
  color: "#666",
  maxWidth: "600px",
  margin: "0 auto",
};

const categorySectionStyle = {
  display: "flex",
  justifyContent: "center",
  gap: "12px",
  padding: "20px",
  flexWrap: "wrap",
};

const categoryButtonStyle = {
  padding: "10px 24px",
  borderRadius: "50px",
  border: "1px solid #e0e0e0",
  background: "#fff",
  cursor: "pointer",
  fontWeight: "500",
};

const gridWrapperStyle = { padding: "40px 24px" };

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
  gap: "30px",
  maxWidth: "1200px",
  margin: "0 auto",
};

const linkWrapperStyle = { textDecoration: "none", color: "inherit" };

const cardStyle = {
  background: "#fff",
  borderRadius: "24px",
  overflow: "hidden",
  boxShadow: "0 10px 20px rgba(0,0,0,0.04)",
  transition: "all 0.3s ease",
  border: "1px solid #f0f0f0",
};

const imageContainerStyle = {
  width: "100%",
  height: "240px",
  backgroundColor: "#eee", // Skeleton color
};

const imageStyle = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
};

const cardContentStyle = { padding: "24px" };

const cardTitleStyle = { margin: "0 0 16px", fontSize: "1.2rem" };

const cardFooterStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const priceStyle = { fontSize: "1.2rem", fontWeight: "700" };

const viewButtonStyle = {
  padding: "8px 16px",
  borderRadius: "8px",
  border: "none",
  background: "#000",
  color: "#fff",
  fontSize: "0.85rem",
  cursor: "pointer"
};