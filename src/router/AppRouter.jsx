import { Route, Routes } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";

import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import Gallery from "../pages/Gallery";
import Feedback from "../pages/Feedback";
import Contact from "../pages/Contact";
import Courses from "../pages/Courses";
import HybridCourse from "../pages/courses/HybridCourse";
import ACPcbCourse from "../pages/courses/ACPcbCourse";
import RepairServiceLandingPage from "../pages/RepairServiceLandingPage";
import { repairLandingPages } from "../data/repairLandingPages";
import HybridInverterPcbFaultSigns from "../pages/blog/HybridInverterPcbFaultSigns";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<MainLayout />}>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="services" element={<Services />} />
      <Route
        path="hybrid-inverter-pcb-repair"
        element={
          <RepairServiceLandingPage
            service={repairLandingPages.hybridInverter}
          />
        }
      />
      <Route
        path="inverter-ac-pcb-repair"
        element={
          <RepairServiceLandingPage service={repairLandingPages.inverterAc} />
        }
      />
      <Route
        path="blog/hybrid-inverter-pcb-fault-signs"
        element={<HybridInverterPcbFaultSigns />}
      />
      <Route path="gallery" element={<Gallery />} />
      <Route path="feedback" element={<Feedback />} />
      <Route path="contact" element={<Contact />} />
      <Route path="courses" element={<Courses />} />
      <Route path="courses/hybrid" element={<HybridCourse />} />
      <Route path="courses/ac-pcb" element={<ACPcbCourse />} />
    </Route>
  </Routes>
);

export default AppRoutes;