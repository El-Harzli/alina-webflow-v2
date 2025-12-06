import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

function MobileNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const menuItems = [
    { label: "Home", href: "#" },
    { label: "Properties", href: "#" },
    { label: "About", href: "#" },
    { label: "Contact", href: "#" },
  ];

  return (
    <>
      {/* Header */}
      <header className="h-[10dvh] bg-white border-b border-gold-400/20 shadow-sm z-10">
        <div className="wrapper h-full flex items-center">
          <nav className="w-full flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-accent-500 rounded-lg flex items-center justify-center">
                <span className="font-manrope text-[16px] font-bold text-white">
                  B
                </span>
              </div>
              <span className="font-manrope text-[18px] font-bold text-accent-500 tracking-tight">
                B.S.I
              </span>
            </div>

            {/* Menu Button */}
            <button
              onClick={toggleMenu}
              className="w-10 h-10 rounded-lg bg-white border border-gold-400/30 flex items-center justify-center text-accent-500 hover:bg-primary-500 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Full-Screen Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-white z-50 flex flex-col"
          >
            {/* Header in Menu */}
            <div className="h-[10dvh] border-b border-gold-400/20">
              <div className="wrapper h-full flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 bg-accent-500 rounded-lg flex items-center justify-center">
                    <span className="font-manrope text-[16px] font-bold text-white">
                      B
                    </span>
                  </div>
                  <span className="font-manrope text-[18px] font-bold text-accent-500 tracking-tight">
                    B.S.I
                  </span>
                </div>
                <button
                  onClick={toggleMenu}
                  className="w-10 h-10 rounded-lg bg-white border border-gold-400/30 flex items-center justify-center text-accent-500"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Menu Items */}
            <div className="flex-1 flex flex-col items-center justify-center gap-6 p-8">
              {menuItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={toggleMenu}
                  className="font-manrope text-[28px] font-semibold text-main hover:text-accent-500 transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
            </div>

            {/* Footer Tagline */}
            <div className="p-8 text-center border-t border-gold-400/20">
              <p className="text-[13px] text-secondary">
                Luxury Real Estate in Tangier
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default MobileNav;
