import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:3002";
const LANDING_URL =
  process.env.REACT_APP_FRONTEND_URL || "http://localhost:3001";

const NAV_ITEMS = [
  { label: "Dashboard", path: "/", index: 0 },
  { label: "Orders", path: "/orders", index: 1 },
  { label: "Holdings", path: "/holdings", index: 2 },
  { label: "Positions", path: "/positions", index: 3 },
  { label: "Funds", path: "/funds", index: 4 },
  { label: "Apps", path: "/apps", index: 5 },
];

const Menu = ({
  currentUser = "USERID",
  avatarUrl = "/profile-avatar.png",
}) => {
  const location = useLocation();

  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    const pathname = location.pathname;
    const matchedItem = NAV_ITEMS.find((item) =>
      item.path === "/" ? pathname === "/" : pathname.startsWith(item.path)
    );
    if (matchedItem) {
      setSelectedMenu(matchedItem.index);
    }
  }, [location.pathname]);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
    setIsProfileDropdownOpen(false);
  };

  const handleProfileClick = () => {
    setIsProfileDropdownOpen((prev) => !prev);
  };

  const handleSignOut = async (e) => {
    e.stopPropagation();
    setSigningOut(true);
    try {
      await axios.post(`${API_BASE}/logout`, {}, { withCredentials: true });
    } catch (err) {
      console.error("Sign out error:", err);
    } finally {
      document.cookie =
        "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      setSigningOut(false);
      setIsProfileDropdownOpen(false);
      window.location.href = LANDING_URL;
    }
  };

  const displayUser =
    typeof currentUser === "object" && currentUser !== null
      ? currentUser.username || currentUser.name || currentUser.email || "USERID"
      : currentUser || "USERID";

  const initials =
    String(displayUser)
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "ZU";

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container" style={{ position: "relative" }}>
      <img src="/logo.png" alt="TradeNest logo" style={{ width: "50px" }} />
      <div className="menus">
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.path}>
              <Link
                style={{ textDecoration: "none" }}
                to={item.path}
                onClick={() => handleMenuClick(item.index)}
              >
                <p
                  className={
                    selectedMenu === item.index ? activeMenuClass : menuClass
                  }
                >
                  {item.label}
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <hr />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            position: "relative",
            flexShrink: 0,
            paddingRight: "8px",
          }}
        >
          <div
            className="profile"
            onClick={handleProfileClick}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            {!imgFailed && avatarUrl ? (
              <img
                src={avatarUrl}
                alt={displayUser}
                onError={() => setImgFailed(true)}
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "1px solid #d1d5db",
                  flexShrink: 0,
                }}
              />
            ) : (
              <div
                className="avatar"
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {initials}
              </div>
            )}

            <p
              className="username"
              style={{
                margin: 0,
                whiteSpace: "nowrap",
              }}
            >
              {displayUser}
            </p>
          </div>

          {isProfileDropdownOpen && (
            <div
              style={{
                position: "absolute",
                top: "calc(100% + 8px)",
                right: 0,
                minWidth: "180px",
                backgroundColor: "#ffffff",
                border: "1px solid #e5e7eb",
                borderRadius: "6px",
                boxShadow: "0 8px 20px rgba(15, 23, 42, 0.1)",
                padding: "10px 12px",
                zIndex: 50,
              }}
            >
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#111827",
                  marginBottom: "8px",
                }}
              >
                {displayUser}
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                style={{
                  width: "100%",
                  padding: "6px 10px",
                  fontSize: "12px",
                  fontWeight: 500,
                  borderRadius: "4px",
                  border: "none",
                  backgroundColor: "#ef4444",
                  color: "#ffffff",
                  cursor: "pointer",
                }}
              >
                {signingOut ? "Signing out..." : "Sign Out"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;