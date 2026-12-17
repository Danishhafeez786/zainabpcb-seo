import businessInfo from "../../data/businessInfo";

const Footer = () => {
  return (
    <footer className="bg-slate-900 px-4 py-8 text-center text-white">
      <p>© 2026 Zainab PCB Repairing &amp; Training</p>
      <nav
        aria-label="External profiles"
        className="mt-4 flex flex-wrap justify-center gap-6 text-sm text-slate-300"
      >
        <a
          href={businessInfo.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white"
        >
          Facebook
        </a>
        <a
          href={businessInfo.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white"
        >
          YouTube
        </a>
        <a
          href={businessInfo.googleBusinessProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white"
        >
          Google Business Profile
        </a>
      </nav>
    </footer>
  );
};

export default Footer;