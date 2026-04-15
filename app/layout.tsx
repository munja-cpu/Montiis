import "./globals.css";
import Header from "../components/Header";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>

        {/* HEADER */}
        <Header />

        {/* MAIN CONTENT */}
        <div style={{
          background: "#F8FAFC",
          color: "black",
          minHeight: "100vh",
          padding: "20px"
        }}>
          {children}
        </div>

      </body>
    </html>
  );
}