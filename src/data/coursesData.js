import HybridInverter from "../assets/images/courses/HybridSolarInverterRepairTraining.jpeg";
import acCourse from "../assets/images/courses/InverterACPCBRepairingTraining.jpeg";

const coursesData = [
  {
    id: 1,
    title: "Hybrid Solar Inverter Repair Training (Single Phase)",

    image: HybridInverter,
    imageAlt: "Hybrid inverter repair training at Zainab PCB in Lahore",

    duration: "2 Months",

    schedule: "Daily, 11:00 AM - 6:00 PM",

    level: "Beginner to Advanced",

    description:
      "Learn complete Hybrid Single Phase Inverter PCB Repair with practical hands-on training, real customer fault diagnosis, oscilloscope testing, and component-level PCB repairing.",

    features: [
      "70% Practical Training",
      "Live Customer PCB Repair",
      "Oscilloscope Training",
      "Certificate Included",
    ],

    button: "View Course",

    link: "/courses/hybrid",
  },

  {
    id: 2,

    title: "Inverter AC PCB Repair Training",

    image: acCourse,
    imageAlt: "Inverter AC PCB repair training at Zainab PCB in Lahore",

    duration: "2 Months",

    schedule: "Daily, 11:00 AM - 6:00 PM",

    level: "Beginner to Advanced",

    description:
      "Master Inverter AC PCB Repair using modern diagnostic equipment, real PCB fault finding, SMD component replacement, and professional repair techniques.",

    features: [
      "Small Batch Training",
      "Real PCB Repair",
      "Latest Equipment",
      "Lifetime Support",
    ],

    button: "View Course",

    link: "/courses/ac-pcb",
  },
];

export default coursesData;