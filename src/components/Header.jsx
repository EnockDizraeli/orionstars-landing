import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Split menu for left and right of logo
  const leftMenu = ["HOME", "GAMES", "PRODUCT"];
  const rightMenu = ["PLAY", "STORES & DISTRIBUTION", "CONTACT US"];

  return (
    <header className="w-full bg-[#0d0c34] px-6 py-4 flex flex-col md:flex-row items-center justify-between relative">
      {/* Desktop Menu */}
      <div className="hidden md:flex flex-1 justify-between items-center max-w-[1200px] mx-auto">
        {/* Left Menu */}
        <div className="flex space-x-6 text-white font-medium">
          {leftMenu.map((item, idx) => (
            <button
              key={idx}
              className="hover:text-[#4842fa] transition-colors"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Logo Centered */}
        <div className="flex justify-center">
          <img
            src="/src/assets/logo-center.png"
            alt="Logo"
            className="w-[225.9px] h-auto object-contain"
          />
        </div>

        {/* Right Menu */}
        <div className="flex space-x-6 text-white font-medium">
          {rightMenu.map((item, idx) => (
            <button
              key={idx}
              className="hover:text-[#4842fa] transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden w-full flex items-center justify-between">


        <img
          src="/src/assets/logo-center.png"
          alt="Logo"
          className="w-[100px] h-auto object-contain"
        />

                <button
          onClick={() => setMobileMenuOpen(true)}
          className="text-white focus:outline-none"
        >
        <div className="w-8 h-8" /> {/* empty space for symmetry */}

          <img
            src="/src/assets/menu-mobile.png"
            alt="Menu"
            className="w-12 h-12 justify-center object-contain"
          />
        </button>

      </div>

      {/* Mobile Menu Dialog */}
      <Dialog
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        className="fixed inset-0 z-50"
      >
        <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
        <DialogPanel className="fixed top-0 right-0 w-64 h-full bg-[#0d0c34] p-6 flex flex-col space-y-6">
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="self-end text-white text-xl font-bold"
          >
            ×
          </button>
          {[...leftMenu, ...rightMenu].map((item, idx) => (
            <button
              key={idx}
              className="text-white text-lg font-medium hover:text-[#4842fa] transition-colors text-left"
            >
              {item}
            </button>
          ))}
        </DialogPanel>
      </Dialog>
    </header>
  );
}
