import { Outlet } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        <Outlet />
      </AnimatePresence>
    </div>
  );
};

export default MainLayout;
