
const Footer = () => {
  return (
    <footer className="flex flex-col justify-between items-center bg-[#0F0D36] text-white px-6 py-12 gap-10 w-full">
      {/* Top Section: Logo + Links */}
      <div className="flex flex-col md:flex-row justify-between items-start w-full max-w-[1200px] gap-10">
        {/* Logo */}
        <img
          src="/src/assets/logo-footer.png"
          alt="Orion Stars Logo"
          className="w-[104px] h-auto object-contain"
        />

        {/* Navigation Links */}
        <div className="flex flex-col sm:flex-row gap-12">
          <div className="flex flex-col gap-3 text-[#e8e8e8]">
            <p className="text-sm">Home</p>
            <p className="text-sm">Games</p>
            <p className="text-sm">Contact Us</p>
          </div>
          <div className="flex flex-col gap-3 text-[#e8e8e8]">
            <p className="text-sm">Product</p>
            <p className="text-sm">Play</p>
            <p className="text-sm">Stores &amp; Distributors</p>
          </div>
        </div>
      </div>

      {/* Bottom Section: Copyright + Legal Links */}
      <div className="flex flex-col sm:flex-row justify-between items-center w-full max-w-[1200px] gap-4">
        <p className="text-sm text-white">Copyright 2026</p>
        <div className="flex gap-6 text-[#9e9e9e] text-sm">
          <p>Terms Of Service</p>
          <p>Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
