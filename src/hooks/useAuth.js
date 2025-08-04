import { useAtom } from 'jotai';
import { userAtom, isAuthenticatedAtom, tokenAtom, isAdminAtom } from '../store/atoms';
import { userService } from '../services/userService';

export const useAuth = () => {
  const [user, setUser] = useAtom(userAtom);
  const [isAuthenticated] = useAtom(isAuthenticatedAtom);
  const [token, setToken] = useAtom(tokenAtom);
  const [isAdmin] = useAtom(isAdminAtom);

  const login = async (loginData) => {
    try {
      const response = await userService.login(loginData);
      if (response.success && response.data) {
        const { token, user } = response.data;
        setToken(token);
        setUser(user);
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        return { success: true };
      }
      return { success: false, message: response.message };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    }
  };

  const register = async (registerData) => {
    try {
      const response = await userService.register(registerData);
      if (response.success) {
        return { success: true, message: response.message };
      }
      return { success: false, message: response.message };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed' 
      };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const checkAdminStatus = async (userId) => {
    try {
      const response = await userService.checkAdmin(userId);
      return response.success ? response.data : false;
    } catch (error) {
      return false;
    }
  };

  return {
    user,
    isAuthenticated,
    isAdmin,
    token,
    login,
    register,
    logout,
    checkAdminStatus,
  };
};