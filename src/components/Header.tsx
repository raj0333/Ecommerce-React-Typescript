import React, { Component } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

interface HeaderProps {}

class Header extends Component<HeaderProps> {
  render() {
    return (
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid hsl(var(--border))",
        }}
        className="bg-background/80"
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              textDecoration: "none",
            }}
          >
            <div
              style={{
                width: "2.5rem",
                height: "2.5rem",
                borderRadius: "0.75rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              className="bg-primary"
            >
              <ShoppingBag
                style={{ width: "1.25rem", height: "1.25rem" }}
                className="text-primary-foreground"
              />
            </div>
            <span
              style={{
                fontSize: "1.25rem",
                fontWeight: 700,
                letterSpacing: "-0.025em",
              }}
              className="text-foreground"
            >
              ShopHub
            </span>
          </Link>
        </div>
      </header>
    );
  }
}

export default Header;
