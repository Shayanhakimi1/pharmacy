import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiUser,
  FiSearch,
  FiMenu,
  FiX,
  FiChevronDown,
  FiShoppingCart,
} from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useAdmin } from "../context/AdminContext";
// import { useUser } from "../context/UserContext";
import LoginModal from "./LoginModal";
import RegistrationModal from "./RegistrationModal";
import CartDropdown from "./CartDropdown";

const Header = () => {
  const navigate = useNavigate();
  const { getCartItemsCount } = useCart();
  const { isAdminAuthenticated, adminUser, adminLogout } = useAdmin();
  // Mock user state for testing (regular users)
  const isAuthenticated = false;
  const user = null;
  const logoutUser = () => {};
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegistrationModalOpen, setIsRegistrationModalOpen] = useState(false);
  const [loginMobileNumber, setLoginMobileNumber] = useState("");

  // Refs for hover delay timeouts
  const hoverTimeoutRef = useRef(null);
  const leaveTimeoutRef = useRef(null);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  // Admin handlers
  const handleAdminClick = () => {
    navigate("/admin/add-product");
  };

  const handleAdminLogout = () => {
    adminLogout();
    navigate("/");
  };

  // User handlers
  const handleUserLogout = () => {
    logoutUser();
  };

  // Modal handlers
  const handleSwitchToRegister = () => {
    setIsLoginModalOpen(false);
    setIsRegistrationModalOpen(true);
  };

  const handleSwitchToLogin = (mobile = "") => {
    setIsRegistrationModalOpen(false);
    setLoginMobileNumber(mobile);
    setIsLoginModalOpen(true);
  };

  // Hover handlers with delay
  const handleMouseEnter = (submenuId) => {
    // Clear any existing leave timeout
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current);
      leaveTimeoutRef.current = null;
    }

    // Set hover timeout for smooth transition
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveSubmenu(submenuId);
    }, 100); // Small delay for smooth entry
  };

  const handleMouseLeave = () => {
    // Clear hover timeout
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }

    // Set leave timeout to allow mouse movement to submenu
    leaveTimeoutRef.current = setTimeout(() => {
      setActiveSubmenu(null);
    }, 300); // 300ms delay before closing
  };

  const handleSubmenuMouseEnter = () => {
    // Clear leave timeout when mouse enters submenu
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current);
      leaveTimeoutRef.current = null;
    }
  };

  const handleSubmenuMouseLeave = () => {
    // Close submenu when mouse leaves submenu area
    leaveTimeoutRef.current = setTimeout(() => {
      setActiveSubmenu(null);
    }, 200); // Shorter delay when leaving submenu
  };

  // Navigation items with submenus
  const navigationItems = [
    {
      id: "cosmetics",
      title: "آرایشی بهداشتی",
      path: "/cosmetics",
      icon: "https://statics.darukade.com/Images/Icons/Menu20231010132811.svg",
      submenu: [
        "کرم و لوسیون",
        "شامپو و نرم کننده",
        "آرایش چشم",
        "آرایش لب",
        "عطر و ادکلن",
        "مراقبت از پوست",
      ],
    },
    {
      id: "supplements",
      title: "مکمل غذایی و کمک درمانی",
      path: "/supplements",
      icon: "https://statics.darukade.com/Images/Icons/Icon20230326164102.svg",
      submenu: [
        "ویتامین و مینرال",
        "مکمل کبد چرب",
        "پروبیوتیک",
        "مکمل مفاصل",
        "مکمل قلب و عروق",
        "مکمل سیستم ایمنی",
      ],
    },
    {
      id: "sports",
      title: "مکمل ورزشی",
      path: "/sports-supplements",
      icon: "https://statics.darukade.com/Images/Icons/Icon20230326164105.svg",
      submenu: [
        "پروتئین وی",
        "کراتین",
        "آمینو اسید",
        "گینر",
        "فت برنر",
        "پری ورک اوت",
      ],
    },
    {
      id: "mother-child",
      title: "مادر و کودک",
      path: "/mother-child",
      icon: "https://statics.darukade.com/Images/Icons/Icon20230326164103.svg",
      submenu: [
        "شیر خشک",
        "غذای کمکی",
        "پوشک",
        "مکمل بارداری",
        "لوازم بهداشتی کودک",
        "اسباب بازی",
      ],
    },
    {
      id: "medical",
      title: "تجهیزات پزشکی",
      path: "/medical-equipment",
      icon: "https://statics.darukade.com/Images/Icons/Icon20230326164104.svg",
      submenu: [
        "فشارسنج",
        "قندسنج",
        "ترمومتر",
        "ماسک و دستکش",
        "وسایل کمک توانبخشی",
        "لوازم پانسمان",
      ],
    },
    {
      id: "pharmacy",
      title: "داروخانه مرکزی جمالزاده",
      path: "/pharmacy",
      icon: "https://statics.darukade.com/Images/Icons/Icon20230326164106.svg",
      submenu: [
        "داروهای تجویزی",
        "داروهای بدون نسخه",
        "داروهای گیاهی",
        "مشاوره دارویی",
        "تحویل در محل",
        "خدمات ویژه",
      ],
    },
    {
      id: "magazine",
      title: "مجله داروکده",
      path: "/magazine",
      icon: "https://statics.darukade.com/Images/Icons/Menu2024115163847.svg",
      submenu: [
        "مقالات سلامت",
        "راهنمای دارویی",
        "تغذیه سالم",
        "ورزش و تناسب اندام",
        "سلامت روان",
        "پیشگیری از بیماری",
      ],
    },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      {/* Background overlay when submenu is open */}
      {activeSubmenu && (
        <div
          className="fixed inset-0 bg-black bg-opacity-20 backdrop-blur-sm z-40"
          onClick={() => setActiveSubmenu(null)}
        />
      )}

      {/* Main Navigation - Exact darukade.com layout */}
      <div className="bg-white py-3 px-4 relative z-50">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            {/* Right side - Logo */}
            <div className="flex items-center">
              <Link to="/">
                <img
                  src="https://statics.darukade.com/Images/Icons/Logo120248395150.png"
                  alt="داروکده"
                  className="h-10 w-auto"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "block";
                  }}
                />
              </Link>
            </div>

            {/* Center - Search Bar */}
            <div className="hidden md:flex flex-grow max-w-2xl mx-8">
              <form onSubmit={handleSearch} className="relative w-full">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجو در بیش از 100 هزار محصول دارویی و بهداشتی..."
                  className="w-full py-3 px-6 pr-14 border border-gray-300 rounded-full text-right focus:outline-none focus:border-green-500 bg-gray-50 text-sm"
                />
                <button
                  type="submit"
                  className="absolute right-5 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-green-500"
                >
                  <FiSearch className="text-lg" />
                </button>
              </form>
            </div>

            {/* Left side - User Actions */}
            <div className="flex items-center space-x-4 space-x-reverse">
              <CartDropdown />

              {/* User Login/Profile Button */}
              {isAuthenticated ? (
                <div className="hidden md:flex items-center space-x-3 space-x-reverse">
                  <span className="text-sm text-blue-600 font-medium">
                    سلام {user?.fullName}
                  </span>
                  <button
                    onClick={handleUserLogout}
                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    خروج
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="hidden md:flex items-center space-x-2 space-x-reverse px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <FiUser className="text-lg text-gray-600" />
                  <span className="font-medium text-sm text-gray-700">
                    ورود/ثبت‌نام
                  </span>
                </button>
              )}

              {/* Admin Section - Only show when authenticated */}
              {isAdminAuthenticated && (
                <div className="hidden md:flex items-center space-x-3 space-x-reverse">
                  <span className="text-sm text-green-600 font-medium">
                    {adminUser?.name}
                  </span>
                  <button
                    onClick={handleAdminClick}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    پنل مدیریت
                  </button>
                  <button
                    onClick={handleAdminLogout}
                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    خروج
                  </button>
                </div>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-50"
              >
                {isMenuOpen ? (
                  <FiX className="w-6 h-6" />
                ) : (
                  <FiMenu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Menu Bar with Dropdowns */}
      <nav className="hidden md:block bg-white border-t border-gray-100 relative z-50">
        <div className="container mx-auto" style={{ marginLeft: "190px" }}>
          <div className="flex justify-center items-center space-x-4 space-x-reverse py-2">
            {navigationItems.map((item) => (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => handleMouseEnter(item.id)}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  to={item.path}
                  className="flex items-center space-x-1 space-x-reverse px-2 py-1 hover:bg-gray-50 rounded transition-colors group"
                >
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="w-4 h-4"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                  <span className="text-xs text-gray-700 font-medium whitespace-nowrap">
                    {item.title}
                  </span>
                  <FiChevronDown className="w-3 h-3 text-gray-500 group-hover:text-gray-700 transition-colors" />
                </Link>

                {/* Dropdown Submenu */}
                {activeSubmenu === item.id && (
                  <div
                    className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-60 animate-in fade-in duration-200"
                    onMouseEnter={handleSubmenuMouseEnter}
                    onMouseLeave={handleSubmenuMouseLeave}
                  >
                    <div className="px-4 py-2 border-b border-gray-100">
                      <h3 className="font-semibold text-sm text-gray-800 text-right">
                        {item.title}
                      </h3>
                    </div>
                    <div className="py-1">
                      {item.submenu.map((subItem, index) => (
                        <Link
                          key={index}
                          to={`${item.path}/${subItem.replace(/\s+/g, "-")}`}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors text-right"
                        >
                          {subItem}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Search */}
      <div className="md:hidden mt-4 px-4">
        <div className="container mx-auto">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجو در محصولات..."
              className="w-full py-2 px-4 pr-12 border border-gray-300 rounded-full text-right focus:outline-none focus:border-green-500 bg-gray-50"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 transform -translate-y-1/2"
            >
              <FiSearch className="text-gray-400" />
            </button>
          </form>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="container mx-auto py-4 px-4">
            <div className="flex flex-col space-y-3 mb-4">
              <Link
                to="/cart"
                className="flex items-center justify-between p-3 rounded hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                <div className="flex items-center space-x-3 space-x-reverse">
                  <FiShoppingCart className="text-lg text-gray-600" />
                  <span className="text-gray-700">سبد خرید</span>
                </div>
                {getCartItemsCount() > 0 && (
                  <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {getCartItemsCount()}
                  </span>
                )}
              </Link>

              {/* User Login/Profile Button Mobile */}
              {isAuthenticated ? (
                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-blue-600 font-medium">
                      سلام {user?.fullName}
                    </span>
                    <button
                      onClick={() => {
                        handleUserLogout();
                        setIsMenuOpen(false);
                      }}
                      className="text-sm text-red-600 hover:text-red-800"
                    >
                      خروج
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="flex items-center space-x-3 space-x-reverse p-3 rounded hover:bg-gray-50"
                >
                  <FiUser className="text-lg text-gray-600" />
                  <span className="text-gray-700">ورود/ثبت‌نام</span>
                </button>
              )}

              {/* Admin Section Mobile - Only show when authenticated */}
              {isAdminAuthenticated && (
                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-green-600 font-medium">
                      {adminUser?.name}
                    </span>
                    <button
                      onClick={handleAdminLogout}
                      className="text-sm text-red-600 hover:text-red-800"
                    >
                      خروج
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      handleAdminClick();
                      setIsMenuOpen(false);
                    }}
                    className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg text-sm font-medium transition-colors"
                  >
                    پنل مدیریت
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  className="flex items-center space-x-2 space-x-reverse p-3 rounded hover:bg-gray-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="w-4 h-4"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                  <span className="text-sm text-gray-700">{item.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSwitchToRegister={handleSwitchToRegister}
        initialMobile={loginMobileNumber}
      />

      {/* Registration Modal */}
      <RegistrationModal
        isOpen={isRegistrationModalOpen}
        onClose={() => setIsRegistrationModalOpen(false)}
        onSwitchToLogin={handleSwitchToLogin}
      />
    </header>
  );
};

export default Header;
