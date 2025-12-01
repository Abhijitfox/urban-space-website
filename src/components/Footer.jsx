const Footer = () => {
  return (
    <footer className="w-full bg-[#06162d] text-white py-16">
      <div className="max-w-[1350px] mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-14">

        {/* ABOUT */}
        <div className="space-y-6">
          <h3 className="text-sm font-semibold text-gray-300">ABOUT US</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            We are a leading construction and infrastructure development company
            delivering sustainable projects, smart engineering, and landmark structures.
          </p>
        </div>

        {/* SERVICES */}
        <div className="space-y-6">
          <h3 className="text-sm font-semibold text-gray-300">SERVICES</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>Construction & Engineering</li>
            <li>Urban Infrastructure</li>
            <li>Smart City Development</li>
            <li>Industrial Projects</li>
          </ul>
        </div>

        {/* QUICK LINKS */}
        <div className="space-y-6">
          <h3 className="text-sm font-semibold text-gray-300">QUICK LINKS</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>About Company</li>
            <li>Our Projects</li>
            <li>Client Testimonials</li>
            <li>Careers</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* RIGHT PANEL WITH MAP */}
        <div className="flex flex-col justify-start items-start space-y-6">
          <h3 className="text-lg font-semibold text-gray-200 text-start  leading-snug max-w-[260px]">
            Building the Future with Strength & Innovation
          </h3>

          <img
            src="/footer/footer.png"
            alt="World Map"
            className="opacity-80 w-[280px] object-contain"
          />
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="max-w-[1350px] mx-auto px-6 mt-1 border-t border-gray-600/30 pt-2">
        <p className="text-xs text-gray-400 leading-relaxed">
          © 2025 URBANSPACE DEVELOPERS | ALL RIGHTS RESERVED <br /><br />
          Delivering world-class construction, engineering excellence, and sustainable growth
          in every project across the globe.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
