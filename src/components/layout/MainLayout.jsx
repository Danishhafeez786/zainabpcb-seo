import { Outlet } from "react-router-dom";
import Navbar from "./navbar/Navbar";
import Footer from "./Footer";
import SeoHead from "../SeoHead";
import ScrollToTop from "./ScrollToTop";
import FloatingActions from "./FloatingActions";

const MainLayout = () => {
  return (
    <>
      <ScrollToTop />
      <SeoHead />
      <Navbar />

      <main className="pt-20 min-h-screen">
        <Outlet />
      </main>

      <Footer />
      <FloatingActions />
    </>
  );
};

export default MainLayout;