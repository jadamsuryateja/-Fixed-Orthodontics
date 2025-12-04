import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, GraduationCap, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const courseItems = [
    { to: "/courses/fellowship/fixed-orthodontics", label: "Fellowship in Fixed Orthodontics" },
    { to: "/courses/mastery/fixed-orthodontics", label: "Mastership in Fixed Orthodontics" },
    { to: "/courses/student", label: "Student Orthodontics" },
  ];

  const onlineItems = [
    { to: "/courses/online/fixed-orthodontics", label: "Online Fixed Orthodontics Course" },
  ];

  const handleMouseEnter = (name) => setActiveDropdown(name);
  const handleMouseLeave = () => setActiveDropdown(null);

  // Dynamic classes based on scroll state
  const navClasses = isScrolled
    ? "bg-white/95 backdrop-blur-lg shadow-sm border-b border-[#d4af37]/20"
    : "bg-transparent border-transparent";

  const textClasses = isScrolled
    ? "text-slate-600 hover:text-[#0f172a]"
    : "text-white uppercase tracking-widest hover:text-[#d4af37] shadow-sm";



  return (
    <nav className={`fixed top-0 z-50 w-full transition-all duration-300 ${navClasses}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <button
            type="button"
            className="flex items-center gap-3 text-left group"
            onClick={() => navigate("/")}
          >
            <div className="h-12 w-12 flex items-center justify-center group-hover:scale-105 transition-all duration-300">
              <img src="/Logo.png" alt="Logo" className="h-10 w-10 object-contain rounded-xl" />
            </div>
            <div>
              <p className="text-lg font-bold uppercase tracking-widest text-transparent bg-clip-text bg-[linear-gradient(to_right,#d4af37,#f3e5ab,#d4af37,#f3e5ab,#d4af37)] bg-size-[200%_auto] animate-shine">
                Fixed Orthodontics
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">

            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${textClasses}`}
            >
              Home
            </Link>

            {/* Courses Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => handleMouseEnter('courses')}
              onMouseLeave={handleMouseLeave}
            >
              <button className={`flex items-center gap-1 text-sm font-medium transition-colors py-2 ${textClasses}`}>
                Courses
                <ChevronDown className="h-4 w-4" />
              </button>

              {activeDropdown === 'courses' && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 animate-fade-in">
                  {courseItems.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-[#d4af37] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Online Courses Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => handleMouseEnter('online')}
              onMouseLeave={handleMouseLeave}
            >
              <button className={`flex items-center gap-1 text-sm font-medium transition-colors py-2 ${textClasses}`}>
                Online Courses
                <ChevronDown className="h-4 w-4" />
              </button>

              {activeDropdown === 'online' && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 animate-fade-in">
                  {onlineItems.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-[#d4af37] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/contact"
              className={`text-sm font-medium transition-colors ${textClasses}`}
            >
              Contact
            </Link>


          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full left-0 shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-6 space-y-4">

            {/* Mobile Courses */}
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="block text-sm font-medium text-slate-600 hover:text-[#0f172a]"
            >
              Home
            </Link>

            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Courses</h3>
              <div className="space-y-2 pl-2 border-l-2 border-slate-100">
                {courseItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2 text-sm font-medium text-slate-600 hover:text-[#0f172a]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile Online Courses */}
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Online Courses</h3>
              <div className="space-y-2 pl-2 border-l-2 border-slate-100">
                {onlineItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2 text-sm font-medium text-slate-600 hover:text-[#0f172a]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="block text-base font-medium text-slate-600 hover:text-[#0f172a]"
            >
              Contact
            </Link>


          </div>
        </div>
      )}
    </nav>
  );
}
