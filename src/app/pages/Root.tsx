import { Outlet, useLocation } from "react-router";
import { Navbar } from "../components/Navbar";

export function Root() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div
      style={{
        fontFamily: "'Space Grotesk', 'Inter', sans-serif",
        background: "#ffffff",
        color: "#333333",
        minHeight: "100vh",
      }}
    >
      <Navbar transparent={isHome} />
      <Outlet />
    </div>
  );
}
