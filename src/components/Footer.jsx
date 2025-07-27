import React from "react";
import {
  FiInstagram,
  FiTwitter,
  FiLinkedin,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="pt-12 pb-6 bg-gray-50">
      <div className="flex justify-center px-4">
        <div
          className="w-full max-w-5xl lg:max-w-6xl mx-auto px-6 md:px-8 py-6 md:py-8 rounded-xl md:rounded-2xl shadow-lg"
          style={{ backgroundColor: "#D5F7DC" }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {/* About */}
            <div>
              <h3
                className="text-xl font-bold mb-4"
                style={{ color: "#2D5016" }}
              >
                داروکده
              </h3>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: "#374151" }}
              >
                داروکده، فروشگاه آنلاین دارو و محصولات سلامت با مشاوره تخصصی
                تلفنی. ما به شما کمک می‌کنیم تا با آگاهی کامل، بهترین محصولات را
                برای سلامتی خود انتخاب کنید.
              </p>
              <div className="flex space-x-4 space-x-reverse">
                <a
                  href="#"
                  className="transition-colors"
                  style={{ color: "#4A5D23" }}
                  onMouseEnter={(e) => (e.target.style.color = "#2D5016")}
                  onMouseLeave={(e) => (e.target.style.color = "#4A5D23")}
                >
                  <FiInstagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="transition-colors"
                  style={{ color: "#4A5D23" }}
                  onMouseEnter={(e) => (e.target.style.color = "#2D5016")}
                  onMouseLeave={(e) => (e.target.style.color = "#4A5D23")}
                >
                  <FiTwitter className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="transition-colors"
                  style={{ color: "#4A5D23" }}
                  onMouseEnter={(e) => (e.target.style.color = "#2D5016")}
                  onMouseLeave={(e) => (e.target.style.color = "#4A5D23")}
                >
                  <FiLinkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3
                className="text-xl font-bold mb-4"
                style={{ color: "#2D5016" }}
              >
                دسترسی سریع
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="transition-colors"
                    style={{ color: "#374151" }}
                    onMouseEnter={(e) => (e.target.style.color = "#2D5016")}
                    onMouseLeave={(e) => (e.target.style.color = "#374151")}
                  >
                    صفحه اصلی
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="transition-colors"
                    style={{ color: "#374151" }}
                    onMouseEnter={(e) => (e.target.style.color = "#2D5016")}
                    onMouseLeave={(e) => (e.target.style.color = "#374151")}
                  >
                    محصولات
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="transition-colors"
                    style={{ color: "#374151" }}
                    onMouseEnter={(e) => (e.target.style.color = "#2D5016")}
                    onMouseLeave={(e) => (e.target.style.color = "#374151")}
                  >
                    درباره ما
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="transition-colors"
                    style={{ color: "#374151" }}
                    onMouseEnter={(e) => (e.target.style.color = "#2D5016")}
                    onMouseLeave={(e) => (e.target.style.color = "#374151")}
                  >
                    تماس با ما
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="transition-colors"
                    style={{ color: "#374151" }}
                    onMouseEnter={(e) => (e.target.style.color = "#2D5016")}
                    onMouseLeave={(e) => (e.target.style.color = "#374151")}
                  >
                    سوالات متداول
                  </a>
                </li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h3
                className="text-xl font-bold mb-4"
                style={{ color: "#2D5016" }}
              >
                دسته‌بندی محصولات
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="transition-colors"
                    style={{ color: "#374151" }}
                    onMouseEnter={(e) => (e.target.style.color = "#2D5016")}
                    onMouseLeave={(e) => (e.target.style.color = "#374151")}
                  >
                    آرایشی بهداشتی
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="transition-colors"
                    style={{ color: "#374151" }}
                    onMouseEnter={(e) => (e.target.style.color = "#2D5016")}
                    onMouseLeave={(e) => (e.target.style.color = "#374151")}
                  >
                    مکمل غذایی
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="transition-colors"
                    style={{ color: "#374151" }}
                    onMouseEnter={(e) => (e.target.style.color = "#2D5016")}
                    onMouseLeave={(e) => (e.target.style.color = "#374151")}
                  >
                    مادر و کودک
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="transition-colors"
                    style={{ color: "#374151" }}
                    onMouseEnter={(e) => (e.target.style.color = "#2D5016")}
                    onMouseLeave={(e) => (e.target.style.color = "#374151")}
                  >
                    تجهیزات پزشکی
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="transition-colors"
                    style={{ color: "#374151" }}
                    onMouseEnter={(e) => (e.target.style.color = "#2D5016")}
                    onMouseLeave={(e) => (e.target.style.color = "#374151")}
                  >
                    مجله داروکده
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3
                className="text-xl font-bold mb-4"
                style={{ color: "#2D5016" }}
              >
                تماس با ما
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3 space-x-reverse">
                  <FiPhone className="w-5 h-5" style={{ color: "#4A5D23" }} />
                  <span style={{ color: "#374151" }}>021-52862000</span>
                </li>
                <li className="flex items-center space-x-3 space-x-reverse">
                  <FiMail className="w-5 h-5" style={{ color: "#4A5D23" }} />
                  <span style={{ color: "#374151" }}>info@darukade.com</span>
                </li>
                <li className="flex items-center space-x-3 space-x-reverse">
                  <FiMapPin className="w-5 h-5" style={{ color: "#4A5D23" }} />
                  <span style={{ color: "#374151" }}>تهران، خیابان ولیعصر</span>
                </li>
              </ul>
            </div>
          </div>

          <div
            className="mt-8 md:mt-10 pt-4 md:pt-6"
            style={{ borderTop: "1px solid #4A5D23" }}
          >
            <p className="text-center text-sm" style={{ color: "#374151" }}>
              تمامی حقوق این وب‌سایت متعلق به داروکده می‌باشد. &copy;{" "}
              {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
