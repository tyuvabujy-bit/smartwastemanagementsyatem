// Mock authentication utilities
export const getToken = () => localStorage.getItem('authToken');

export const setToken = (token) => localStorage.setItem('authToken', token);

export const removeToken = () => localStorage.removeItem('authToken');

export const getCurrentUser = () => {
  const userStr = localStorage.getItem('currentUser');
  return userStr ? JSON.parse(userStr) : null;
};

export const setCurrentUser = (user) => localStorage.setItem('currentUser', JSON.stringify(user));

export const removeCurrentUser = () => localStorage.removeItem('currentUser');

export const isAuthenticated = () => !!getToken();

export const isAuthorized = (requiredRoles) => {
  const user = getCurrentUser();
  if (!user) return false;
  return requiredRoles.includes(user.role);
};
