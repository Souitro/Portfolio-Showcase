// Authentication utilities
const AuthUtils = {
  // Mock authentication - in production, use real API
  login: async (email, password, role) => {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock successful login
      return {
        success: true,
        user: {
          id: Math.random().toString(36),
          email,
          name: email.split('@')[0],
          role,
          avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=6366f1&color=fff`
        }
      };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed' };
    }
  },

  logout: () => {
    try {
      localStorage.removeItem('portfolioUser');
      localStorage.removeItem('portfolioToken');
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      return { success: false, error: 'Logout failed' };
    }
  },

  getCurrentUser: () => {
    try {
      const userData = localStorage.getItem('portfolioUser');
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Get current user error:', error);
      return null;
    }
  },

  isAuthenticated: () => {
    try {
      const user = AuthUtils.getCurrentUser();
      return user !== null;
    } catch (error) {
      console.error('Check authentication error:', error);
      return false;
    }
  },

  hasRole: (requiredRole) => {
    try {
      const user = AuthUtils.getCurrentUser();
      return user && user.role === requiredRole;
    } catch (error) {
      console.error('Check role error:', error);
      return false;
    }
  }
};

// Export for use in other components
window.AuthUtils = AuthUtils;