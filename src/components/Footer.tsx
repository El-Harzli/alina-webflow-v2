import { IoLogoInstagram, IoLogoFacebook, IoLogoLinkedin, IoMailOutline, IoCallOutline, IoLocationOutline } from "react-icons/io5";

function Footer() {
  return (
    <footer className="bg-accent-600 text-white py-16">
      <div className="wrapper">
        {/* Brand */}
        <div className="text-center mb-10">
          <h3 className="font-manrope text-[28px] font-bold mb-2">
            Tangier Estates
          </h3>
          <p className="text-[13px] text-white/80">
            Premium Real Estate in Tangier
          </p>
        </div>

        {/* Contact Info */}
        <div className="space-y-4 mb-10">
          <div className="flex items-center gap-3 justify-center">
            <IoLocationOutline className="w-5 h-5 text-gold-400" />
            <p className="text-[14px] text-white/90">Tangier, Morocco</p>
          </div>
          <div className="flex items-center gap-3 justify-center">
            <IoCallOutline className="w-5 h-5 text-gold-400" />
            <p className="text-[14px] text-white/90">+212 123 456 789</p>
          </div>
          <div className="flex items-center gap-3 justify-center">
            <IoMailOutline className="w-5 h-5 text-gold-400" />
            <p className="text-[14px] text-white/90">info@tangierestates.com</p>
          </div>
        </div>

        {/* Social Media */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
            <IoLogoInstagram className="w-6 h-6" />
          </button>
          <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
            <IoLogoFacebook className="w-6 h-6" />
          </button>
          <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
            <IoLogoLinkedin className="w-6 h-6" />
          </button>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-4 mb-10 text-center">
          <a href="#" className="text-[13px] text-white/80 hover:text-white">Properties</a>
          <a href="#" className="text-[13px] text-white/80 hover:text-white">About Us</a>
          <a href="#" className="text-[13px] text-white/80 hover:text-white">Services</a>
          <a href="#" className="text-[13px] text-white/80 hover:text-white">Contact</a>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-white/20 mb-6"></div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-[12px] text-white/70">
            © 2025 Tangier Estates. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
