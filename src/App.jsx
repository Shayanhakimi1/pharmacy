import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "./context/CartContext";
import { AdminProvider } from "./context/AdminContext";
import { UserProvider } from "./context/UserContext";
import TopPromoBanner from "./components/TopPromoBanner";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Homepage from "./pages/Homepage";
import CosmeticsPage from "./pages/CosmeticsPage";
import SupplementsPage from "./pages/SupplementsPage";
import SportsSupplementsPage from "./pages/SportsSupplementsPage";
import MotherChildPage from "./pages/MotherChildPage";
import MedicalEquipmentPage from "./pages/MedicalEquipmentPage";
import PharmacyPage from "./pages/PharmacyPage";
import MagazinePage from "./pages/MagazinePage";
import CartPage from "./pages/CartPage";
import SearchPage from "./pages/SearchPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import AllProducts from "./pages/AllProducts";
import DiscountPage from "./pages/DiscountPage";
import AddProductPage from "./pages/AddProductPage";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";

function App() {
  return (
    <AdminProvider>
      <UserProvider>
        <CartProvider>
          <Router>
            <div className="min-h-screen bg-gray-50">
              <TopPromoBanner />
              <Header />
              <main>
                <Routes>
                  <Route path="/" element={<Homepage />} />
                  <Route path="/cosmetics" element={<CosmeticsPage />} />
                  <Route path="/supplements" element={<SupplementsPage />} />
                  <Route
                    path="/sports-supplements"
                    element={<SportsSupplementsPage />}
                  />
                  <Route path="/mother-child" element={<MotherChildPage />} />
                  <Route
                    path="/medical-equipment"
                    element={<MedicalEquipmentPage />}
                  />
                  <Route path="/pharmacy" element={<PharmacyPage />} />
                  <Route path="/magazine" element={<MagazinePage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/products" element={<AllProducts />} />
                  <Route path="/discounts" element={<DiscountPage />} />
                  <Route path="/product/:id" element={<ProductDetailPage />} />
                  <Route
                    path="/admin/add-product"
                    element={
                      <ProtectedRoute>
                        <AddProductPage />
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </main>
              <Footer />

              {/* Toast Notifications */}
              <Toaster
                position="top-center"
                reverseOrder={false}
                gutter={8}
                containerClassName=""
                containerStyle={{}}
                toastOptions={{
                  // Define default options
                  className: "",
                  duration: 4000,
                  style: {
                    background: "#363636",
                    color: "#fff",
                    fontFamily: "inherit",
                    direction: "rtl",
                    textAlign: "right",
                  },
                  // Default options for specific types
                  success: {
                    duration: 3000,
                    style: {
                      background: "#10b981",
                    },
                  },
                  error: {
                    duration: 4000,
                    style: {
                      background: "#ef4444",
                    },
                  },
                }}
              />
            </div>
          </Router>
        </CartProvider>
      </UserProvider>
    </AdminProvider>
  );
}

export default App;
