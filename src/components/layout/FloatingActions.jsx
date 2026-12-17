import { useEffect, useState } from "react";
import { ChevronUp, MessageCircle } from "lucide-react";
import businessInfo from "../../data/businessInfo";

const FloatingActions = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-4 z-40 flex flex-col items-end gap-3 sm:right-6">
      <a
        href={`https://wa.me/${businessInfo.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex h-12 items-center gap-2 rounded-full bg-green-500 px-4 font-semibold text-white shadow-lg transition hover:bg-green-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-300"
      >
        <MessageCircle size={20} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-700 text-white shadow-lg transition hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
      >
        <ChevronUp size={24} aria-hidden="true" />
      </button>
    </div>
  );
};

export default FloatingActions;
