// navigacija:

// Montiis + hamburger + linkovi

// koristi se svuda
// globalna komponenta

"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // detect screen
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      style={{
        background: "#1E293B",
        color: "white",
        padding: "15px 20px",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* TOP BAR */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Link href="/" style={{ color: "white", textDecoration: "none" }}>
          <h2 style={{ margin: 0 }}>Montiis</h2>
        </Link>

        {/* MOBILE HAMBURGER */}
        {isMobile && (
          <button
            onClick={() => setOpen(!open)}
            style={{
              background: "transparent",
              border: "none",
              color: "white",
              fontSize: "22px",
              cursor: "pointer",
            }}
          >
            ☰
          </button>
        )}

        {/* DESKTOP MENU */}
        {!isMobile && (
          <div style={{ display: "flex", gap: "15px" }}>
            <Link href="/addJob" style={{ color: "white" }}>
              Dodaj posao
            </Link>
            <Link href="/jobs" style={{ color: "white" }}>
              Svi poslovi
            </Link>
          </div>
        )}
      </div>

      {/* MOBILE MENU */}
      {isMobile && open && (
        <div
          style={{
            marginTop: "15px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <Link href="/addJob" onClick={() => setOpen(false)}>
            Dodaj posao
          </Link>
          <Link href="/jobs" onClick={() => setOpen(false)}>
            Svi poslovi
          </Link>
        </div>
      )}
    </div>
  );
}