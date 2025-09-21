import React from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "Segoe UI, sans-serif",
          backgroundColor: "#fafafa",
          color: "#2c3e50",
        }}
      >
        <main style={{ padding: "50px" }}>{children}</main>

        <footer
          style={{
            backgroundColor: "#111",
            color: "#fff",
            textAlign: "center",
            padding: "20px",
            marginTop: "50px",
          }}
        >
          <p>© 2025 DailyNews. All Rights Reserved.</p>
        </footer>
      </body>
    </html>
  );
}
