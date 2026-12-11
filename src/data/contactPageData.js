import businessInfo from "./businessInfo";

const contactPageData = {
  hero: {
    badge: "Get In Touch",
    title: "Start Your Journey With Zainab PCB Repairing & Training",
    description:
      "Have a question about our inverter repair training, PCB repair, or fridge kit repair services? Contact us for course and appointment details.",
  },

  contactInfo: [
    {
      id: 1,
      type: "Phone",
      title: "Call Us",
      value: "0332-0967847",
      description: "Call us for course and repair enquiries.",
      href: "tel:03320967847",
    },
    {
      id: 2,
      type: "WhatsApp",
      title: "WhatsApp",
      value: "0332-0967847",
      description: "Send us a message on WhatsApp.",
      href: "https://wa.me/923320967847",
    },
    {
      id: 3,
      type: "Location",
      title: "Training Location",
      value: businessInfo.displayAddress,
      description:
        "Visit our Lahore training location. Please contact us before visiting.",
      href: businessInfo.mapUrl,
    },
    {
      id: 4,
      type: "Training",
      title: "Training Enquiries",
      value: "Course Admission",
      description:
        "Ask about Hybrid Inverter and Inverter AC PCB training.",
      href: "#contact-form",
    },
  ],

  courses: [
    "Hybrid Single Phase Inverter Repair Training",
    "Inverter AC PCB Repair Training",
  ],

  subjects: [
    "Course Admission",
    "Hybrid Inverter Repair",
    "Inverter AC PCB Repair",
    "Training Schedule",
    "General Enquiry",
  ],

  workingHours: [
    {
      day: "Monday - Saturday",
      time: "Contact for Schedule",
    },
    {
      day: "Sunday",
      time: "Contact Before Visit",
    },
  ],
};

export default contactPageData;