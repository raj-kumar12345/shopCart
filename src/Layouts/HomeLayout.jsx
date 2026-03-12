import Navbar from "../components/Navbar";
import DiscountBanner from "../components/DiscountBanner";
import { Outlet } from "react-router";

const HomeLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      
      <div className="sticky top-0 z-10">
        <DiscountBanner />
        <Navbar />
      </div>

      <div className="flex-1">
        <Outlet />
      </div>

    </div>
  );
};

export default HomeLayout;
