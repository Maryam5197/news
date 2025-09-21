import React from "react";

const HomePage = () => {
  return (
    <div>
      <h1 style={{ fontSize: "42px", color: "#b22222" }}>📰 DailyNews Portal</h1>

      <img
        src="/news.jpg"
        alt="News"
        width={200}
        style={{
          marginTop: "20px",
          borderRadius: "12px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
        }}
      />

      <section style={{ marginTop: "30px" }}>
        <h2>⚡ Latest Headlines</h2>
        <ul style={{ fontSize: "18px" }}>
          <li>🇵🇰 Pakistan launches new digital economy reforms</li>
          <li>🌍 Climate Summit 2025: Global leaders meet in Paris</li>
          <li>🏏 Pakistan wins T20 series against Australia</li>
          <li>💻 AI revolution transforming education worldwide</li>
          <li>🏥 WHO announces new health initiatives</li>
        </ul>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2>📢 Breaking News</h2>
        <p style={{ fontSize: "18px" }}>
          Stay updated with real-time breaking news from around the world.  
          Our team of journalists brings you verified and trusted updates instantly.
        </p>
      </section>
    </div>
  );
};

export default HomePage;
