import Trainer from "./../assets/images/hero/trainer.png";
import Workshop from "./../assets/images/hero/workshop.jpg";
import businessInfo from "./businessInfo";

const heroData = {
  badge: "Practical PCB Repair Training in Lahore",

  title: {
    line1: "Become a Professional",
    line2: "Hybrid Inverter",
    line3: "& Inverter AC PCB",
    line4: "Repair Technician",
  },

  description:
    "Learn Hybrid Single Phase Inverter Repair and Inverter AC PCB Repair through practical hands-on training using real customer PCBs, advanced diagnostic equipment, and industry-standard repair techniques. Build the confidence to start your own repair business or grow your technical career.",

  buttons: {
    primary: {
      text: "Enroll Now",
      link: "/contact",
    },
    secondary: {
      text: "Call Now",
      link: "tel:03320967847",
    },
  },

  features: [
    {
      title: "70% Practical Training",
      icon: "practical",
    },
    {
      title: "Live PCB Repair",
      icon: "repair",
    },
    {
      title: "Certificate Included",
      icon: "certificate",
    },
    {
      title: "Lifetime Technical Support",
      icon: "support",
    },
    {
      title: "Component Level PCB Repair",
      icon: "pcb",
    },
    {
      title: "Business Setup Guidance",
      icon: "business",
    },
  ],

  statistics: [
    {
      value: "100+",
      label: "Students Trained",
    },
    {
      value: "1000+",
      label: "PCB Repairs",
    },
    {
      value: "70%",
      label: "Practical Learning",
    },
    {
      value: "24/7",
      label: "Technical Support",
    },
  ],

  highlights: [
    "Hybrid Single Phase Inverter Repair",
    "Inverter AC PCB Repair",
    "Fridge Kit PCB Repair",
    "Oscilloscope Training",
    "Real Customer Fault Diagnosis",
    "Professional Repair Lab",
  ],

  image: {
    trainer: Trainer,
    workshop: Workshop,
    alt: "PCB repair training workshop at Zainab PCB in Lahore",
  },

  experience: {
    title: "Professional Practical Training",
    subtitle: "Training led by Jawad with real customer PCBs",
  },

  contact: {
    phone: businessInfo.phone,
    whatsapp: businessInfo.whatsapp,
    location: businessInfo.locationSummary,
  },
};

export default heroData;