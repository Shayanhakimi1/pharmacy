import initialProducts from "../data/products.json";

class ProductsService {
  constructor() {
    this.storageKey = "darukade-products";
    this.products = this.loadProducts();
  }

  // Load products from localStorage or use initial products
  loadProducts() {
    try {
      const savedProducts = localStorage.getItem(this.storageKey);
      if (savedProducts) {
        const parsed = JSON.parse(savedProducts);
        // Check if saved products have the new discount fields
        const hasNewFields = parsed.some(
          (product) =>
            product.hasOwnProperty("hasDiscount") &&
            product.hasOwnProperty("discountPercentage")
        );

        // If old format, clear localStorage and use new data
        if (!hasNewFields) {
          console.log("Old product format detected, updating to new format...");
          localStorage.removeItem(this.storageKey);
        } else {
          // Ensure all products have sequential IDs
          return this.ensureSequentialIds(parsed);
        }
      }
    } catch (error) {
      console.error("Error loading products from localStorage:", error);
      localStorage.removeItem(this.storageKey);
    }

    // Use initial products and ensure they have sequential IDs
    const productsWithIds = this.ensureSequentialIds(initialProducts);
    this.saveProducts(productsWithIds);
    return productsWithIds;
  }

  // Ensure all products have sequential IDs starting from 1
  ensureSequentialIds(products) {
    return products.map((product, index) => ({
      ...product,
      id: index + 1,
    }));
  }

  // Save products to localStorage
  saveProducts(products = this.products) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(products, null, 2));
      this.products = products;
      return true;
    } catch (error) {
      console.error("Error saving products to localStorage:", error);
      return false;
    }
  }

  // Get all products
  getAllProducts() {
    return [...this.products];
  }

  // Get product by ID
  getProductById(id) {
    return this.products.find((product) => product.id === parseInt(id));
  }

  // Get products by category
  getProductsByCategory(category) {
    return this.products.filter((product) => product.category === category);
  }

  // Get next available ID
  getNextId() {
    if (this.products.length === 0) return 1;
    const maxId = Math.max(...this.products.map((p) => p.id));
    return maxId + 1;
  }

  // Add new product
  addProduct(productData) {
    try {
      // Validate required fields
      const requiredFields = ["name", "category", "price", "description"];
      for (const field of requiredFields) {
        if (!productData[field]) {
          throw new Error(`فیلد ${field} الزامی است`);
        }
      }

      // Check for duplicate product (same name and category)
      const isDuplicate = this.products.some(
        (product) =>
          product.name.toLowerCase().trim() ===
            productData.name.toLowerCase().trim() &&
          product.category === productData.category
      );

      if (isDuplicate) {
        throw new Error("محصولی با این نام و دسته‌بندی قبلاً ثبت شده است");
      }

      // Create new product with sequential ID
      const newProduct = {
        id: this.getNextId(),
        name: productData.name.trim(),
        category: productData.category,
        price: parseFloat(productData.price),
        originalPrice: productData.originalPrice
          ? parseFloat(productData.originalPrice)
          : null,
        image: productData.image || "/src/assets/p8.jpg",
        description: productData.description.trim(),
        brand: productData.brand?.trim() || "نامشخص",
        inStock: productData.inStock !== false, // Default to true
        rating: productData.rating || 4.5,
        reviews: productData.reviews || 0,
      };

      // Add to products array
      this.products.push(newProduct);

      // Save to localStorage
      if (this.saveProducts()) {
        return {
          success: true,
          product: newProduct,
          message: "محصول با موفقیت اضافه شد",
        };
      } else {
        // Remove from array if save failed
        this.products.pop();
        throw new Error("خطا در ذخیره محصول");
      }
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  }

  // Update product
  updateProduct(id, productData) {
    try {
      const index = this.products.findIndex(
        (product) => product.id === parseInt(id)
      );
      if (index === -1) {
        throw new Error("محصول یافت نشد");
      }

      // Update product
      this.products[index] = {
        ...this.products[index],
        ...productData,
        id: parseInt(id), // Ensure ID doesn't change
      };

      // Save to localStorage
      if (this.saveProducts()) {
        return {
          success: true,
          product: this.products[index],
          message: "محصول با موفقیت به‌روزرسانی شد",
        };
      } else {
        throw new Error("خطا در ذخیره تغییرات");
      }
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  }

  // Delete product
  deleteProduct(id) {
    try {
      const index = this.products.findIndex(
        (product) => product.id === parseInt(id)
      );
      if (index === -1) {
        throw new Error("محصول یافت نشد");
      }

      const deletedProduct = this.products.splice(index, 1)[0];

      // Save to localStorage
      if (this.saveProducts()) {
        return {
          success: true,
          product: deletedProduct,
          message: "محصول با موفقیت حذف شد",
        };
      } else {
        // Restore product if save failed
        this.products.splice(index, 0, deletedProduct);
        throw new Error("خطا در حذف محصول");
      }
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  }

  // Search products
  searchProducts(query) {
    const searchTerm = query.toLowerCase().trim();
    return this.products.filter(
      (product) =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm)
    );
  }

  // Get products count
  getProductsCount() {
    return this.products.length;
  }

  // Get categories with product counts
  getCategoriesWithCounts() {
    const categories = {};
    this.products.forEach((product) => {
      categories[product.category] = (categories[product.category] || 0) + 1;
    });
    return categories;
  }

  // Reset to initial products (for development/testing)
  resetToInitialProducts() {
    localStorage.removeItem(this.storageKey);
    const productsWithIds = this.ensureSequentialIds(initialProducts);
    this.saveProducts(productsWithIds);
    this.products = productsWithIds;
    return productsWithIds;
  }

  // Force reload from JSON file (clear localStorage)
  forceReloadFromJSON() {
    localStorage.removeItem(this.storageKey);
    this.products = this.loadProducts();
    return this.products;
  }

  // Export products data (for backup)
  exportProducts() {
    return {
      timestamp: new Date().toISOString(),
      count: this.products.length,
      products: this.products,
    };
  }

  // Import products data (for restore)
  importProducts(data) {
    try {
      if (!data.products || !Array.isArray(data.products)) {
        throw new Error("فرمت داده‌ها نامعتبر است");
      }

      const productsWithIds = this.ensureSequentialIds(data.products);
      if (this.saveProducts(productsWithIds)) {
        return {
          success: true,
          message: `${productsWithIds.length} محصول با موفقیت وارد شد`,
        };
      } else {
        throw new Error("خطا در ذخیره داده‌ها");
      }
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  }
}

// Create singleton instance
const productsService = new ProductsService();

export default productsService;
