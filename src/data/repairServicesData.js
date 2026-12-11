import {
  Cpu,
  Wrench,
  Microscope,
  MonitorCog,
  Gauge,
  ShieldCheck,
  Hammer,
  CircuitBoard,
} from "lucide-react";

const repairServicesData = {
  badge: "Professional PCB Repair Services",

  title: "Advanced PCB Repair with Modern Diagnostic Equipment",

  description:
    "We repair Hybrid Single Phase Inverter, Inverter AC, and fridge kit PCBs in Lahore using diagnostic equipment and component-level troubleshooting.",

  services: [
    "Hybrid Single Phase Inverter PCB Repair",
    "Inverter AC PCB Repair",
    "Fridge Kit PCB Repair",
    "Component Level PCB Repair",
    "Waveform Analysis",
    "Fault Diagnosis",
    "Thermal Fault Detection",
  ],

  equipment: [
    {
      title: "Digital Oscilloscope",
      icon: MonitorCog,
    },
    {
      title: "Digital Microscope",
      icon: Microscope,
    },
    {
      title: "Hot Air Rework Station",
      icon: Hammer,
    },
    {
      title: "Precision Soldering Station",
      icon: Wrench,
    },
    {
      title: "LCR & ESR Meter",
      icon: Gauge,
    },
    {
      title: "Programmable DC Power Supply",
      icon: Cpu,
    },
    {
      title: "Circuit Analysis",
      icon: CircuitBoard,
    },
    {
      title: "Reliable Repair",
      icon: ShieldCheck,
    },
  ],
};

export default repairServicesData;