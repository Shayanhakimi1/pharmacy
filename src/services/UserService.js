class UserService {
  constructor() {
    this.storageKey = "darukade-users";
    this.sessionKey = "darukade-user-session";
    this.users = this.loadUsers();
  }

  // Load users from localStorage
  loadUsers() {
    try {
      const savedUsers = localStorage.getItem(this.storageKey);
      if (savedUsers) {
        return JSON.parse(savedUsers);
      }
    } catch (error) {
      console.error("Error loading users from localStorage:", error);
    }
    return [];
  }

  // Save users to localStorage
  saveUsers(users = this.users) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(users, null, 2));
      this.users = users;
      return true;
    } catch (error) {
      console.error("Error saving users to localStorage:", error);
      return false;
    }
  }

  // Generate unique user ID
  generateUserId() {
    if (this.users.length === 0) return 1;
    const maxId = Math.max(...this.users.map(u => u.id));
    return maxId + 1;
  }

  // Validate Iranian mobile number
  validateMobileNumber(mobile) {
    const mobileRegex = /^09[0-9]{9}$/;
    return mobileRegex.test(mobile);
  }

  // Check if mobile number is already registered
  isMobileRegistered(mobile) {
    return this.users.some(user => user.mobile === mobile);
  }

  // Register new user
  registerUser(userData) {
    try {
      // Validate required fields
      if (!userData.fullName || !userData.mobile) {
        return {
          success: false,
          message: "نام کامل و شماره موبایل الزامی است"
        };
      }

      // Validate mobile format
      if (!this.validateMobileNumber(userData.mobile)) {
        return {
          success: false,
          message: "فرمت شماره موبایل صحیح نیست (09xxxxxxxxx)"
        };
      }

      // Check if mobile is already registered
      if (this.isMobileRegistered(userData.mobile)) {
        return {
          success: false,
          message: "این شماره موبایل قبلاً ثبت شده است"
        };
      }

      // Create new user
      const newUser = {
        id: this.generateUserId(),
        fullName: userData.fullName.trim(),
        mobile: userData.mobile.trim(),
        registeredAt: new Date().toISOString(),
        isVerified: true, // Auto-verify for now (future SMS integration)
        lastLogin: null
      };

      // Add to users array
      this.users.push(newUser);

      // Save to localStorage
      if (this.saveUsers()) {
        return {
          success: true,
          user: newUser,
          message: "ثبت‌نام با موفقیت انجام شد"
        };
      } else {
        // Remove from array if save failed
        this.users.pop();
        return {
          success: false,
          message: "خطا در ذخیره اطلاعات کاربر"
        };
      }
    } catch (error) {
      console.error("Error registering user:", error);
      return {
        success: false,
        message: "خطا در ثبت‌نام کاربر"
      };
    }
  }

  // Login user
  loginUser(mobile, password = null) {
    try {
      // Validate mobile format
      if (!this.validateMobileNumber(mobile)) {
        return {
          success: false,
          message: "فرمت شماره موبایل صحیح نیست"
        };
      }

      // Find user by mobile
      const user = this.users.find(u => u.mobile === mobile);
      
      if (!user) {
        return {
          success: false,
          message: "این شماره موبایل ثبت نشده است. لطفاً ابتدا ثبت‌نام کنید",
          needsRegistration: true
        };
      }

      if (!user.isVerified) {
        return {
          success: false,
          message: "حساب کاربری شما هنوز تأیید نشده است"
        };
      }

      // Update last login
      user.lastLogin = new Date().toISOString();
      this.saveUsers();

      // Create session
      this.createUserSession(user);

      return {
        success: true,
        user: user,
        message: `سلام ${user.fullName}، خوش آمدید!`
      };
    } catch (error) {
      console.error("Error logging in user:", error);
      return {
        success: false,
        message: "خطا در ورود کاربر"
      };
    }
  }

  // Create user session
  createUserSession(user) {
    const sessionData = {
      isAuthenticated: true,
      user: {
        id: user.id,
        fullName: user.fullName,
        mobile: user.mobile
      },
      timestamp: Date.now()
    };
    localStorage.setItem(this.sessionKey, JSON.stringify(sessionData));
  }

  // Get current user session
  getCurrentUserSession() {
    try {
      const savedSession = localStorage.getItem(this.sessionKey);
      if (savedSession) {
        const sessionData = JSON.parse(savedSession);
        
        // Check if session is expired (7 days)
        const currentTime = Date.now();
        const sessionTime = sessionData.timestamp;
        const sevenDays = 7 * 24 * 60 * 60 * 1000;
        
        if (currentTime - sessionTime > sevenDays) {
          this.logoutUser();
          return null;
        }
        
        return sessionData;
      }
    } catch (error) {
      console.error("Error loading user session:", error);
      this.logoutUser();
    }
    return null;
  }

  // Logout user
  logoutUser() {
    localStorage.removeItem(this.sessionKey);
  }

  // Get user by ID
  getUserById(id) {
    return this.users.find(user => user.id === parseInt(id));
  }

  // Get user by mobile
  getUserByMobile(mobile) {
    return this.users.find(user => user.mobile === mobile);
  }

  // Update user profile
  updateUser(id, userData) {
    try {
      const userIndex = this.users.findIndex(user => user.id === parseInt(id));
      if (userIndex === -1) {
        return {
          success: false,
          message: "کاربر یافت نشد"
        };
      }

      // Update user data
      this.users[userIndex] = {
        ...this.users[userIndex],
        ...userData,
        id: parseInt(id) // Ensure ID doesn't change
      };

      if (this.saveUsers()) {
        return {
          success: true,
          user: this.users[userIndex],
          message: "اطلاعات کاربر با موفقیت به‌روزرسانی شد"
        };
      } else {
        return {
          success: false,
          message: "خطا در ذخیره تغییرات"
        };
      }
    } catch (error) {
      console.error("Error updating user:", error);
      return {
        success: false,
        message: "خطا در به‌روزرسانی کاربر"
      };
    }
  }

  // Get all users (admin only)
  getAllUsers() {
    return [...this.users];
  }

  // Get users count
  getUsersCount() {
    return this.users.length;
  }

  // Search users
  searchUsers(query) {
    const searchTerm = query.toLowerCase().trim();
    return this.users.filter(user =>
      user.fullName.toLowerCase().includes(searchTerm) ||
      user.mobile.includes(searchTerm)
    );
  }

  // Generate SMS verification code (for future implementation)
  generateVerificationCode() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  // Send SMS verification (placeholder for future implementation)
  sendSMSVerification(mobile) {
    const code = this.generateVerificationCode();
    
    // TODO: Integrate with SMS service
    console.log(`SMS Verification Code for ${mobile}: ${code}`);
    
    // For now, return success immediately
    return {
      success: true,
      message: "کد تأیید ارسال شد",
      code: code // Remove this in production
    };
  }

  // Verify SMS code (placeholder for future implementation)
  verifySMSCode(mobile, code) {
    // TODO: Implement actual verification logic
    // For now, accept any 6-digit code
    if (code && code.length === 6) {
      const user = this.getUserByMobile(mobile);
      if (user) {
        user.isVerified = true;
        this.saveUsers();
        return {
          success: true,
          message: "شماره موبایل با موفقیت تأیید شد"
        };
      }
    }
    
    return {
      success: false,
      message: "کد تأیید نامعتبر است"
    };
  }

  // Export users data (for backup)
  exportUsers() {
    return {
      timestamp: new Date().toISOString(),
      count: this.users.length,
      users: this.users
    };
  }

  // Import users data (for restore)
  importUsers(data) {
    try {
      if (!data.users || !Array.isArray(data.users)) {
        return {
          success: false,
          message: "فرمت داده‌ها نامعتبر است"
        };
      }

      if (this.saveUsers(data.users)) {
        return {
          success: true,
          message: `${data.users.length} کاربر با موفقیت وارد شد`
        };
      } else {
        return {
          success: false,
          message: "خطا در ذخیره داده‌ها"
        };
      }
    } catch (error) {
      console.error("Error importing users:", error);
      return {
        success: false,
        message: "خطا در وارد کردن داده‌ها"
      };
    }
  }
}

// Create singleton instance
const userService = new UserService();

export default userService;
