const BASE_URL = 'https://clean-iraq-backend-2.onrender.com/api';

// Helper function for API calls
const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem('authToken');
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      ...config,
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `HTTP error! status: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

// Auth APIs
export const authAPI = {
  login: (credentials) => 
    apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  register: (userData) =>
    apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  getProfile: () => apiRequest('/auth/profile'),
};

// Categories APIs
export const categoriesAPI = {
  getAll: () => apiRequest('/categories'),
  
  getById: (id) => apiRequest(`/categories/${id}`),
  
  create: (categoryData) => {
    const formData = new FormData();
    
    Object.keys(categoryData).forEach(key => {
      if (key === 'image' && categoryData[key]) {
        formData.append('image', categoryData[key]);
      } else {
        formData.append(key, categoryData[key]);
      }
    });

    return fetch(`${BASE_URL}/categories`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
      },
      body: formData,
    }).then(response => response.json());
  },
  
  update: (id, categoryData) => {
    const formData = new FormData();
    
    Object.keys(categoryData).forEach(key => {
      if (key === 'image' && categoryData[key]) {
        formData.append('image', categoryData[key]);
      } else if (categoryData[key] !== undefined) {
        formData.append(key, categoryData[key]);
      }
    });

    return fetch(`${BASE_URL}/categories/${id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
      },
      body: formData,
    }).then(response => response.json());
  },
  
  delete: (id) =>
    apiRequest(`/categories/${id}`, {
      method: 'DELETE',
    }),
};

// Products APIs
export const productsAPI = {
  getAll: () => apiRequest('/products'),
  
  getById: (id) => apiRequest(`/products/${id}`),
  
  create: (productData) => {
    const formData = new FormData();
    
    Object.keys(productData).forEach(key => {
      if (key === 'image' && productData[key]) {
        formData.append('image', productData[key]);
      } else if (productData[key] !== undefined && productData[key] !== null) {
        formData.append(key, productData[key]);
      }
    });

    return fetch(`${BASE_URL}/products`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
      },
      body: formData,
    }).then(response => response.json());
  },
  
  update: (id, productData) => {
    const formData = new FormData();
    
    Object.keys(productData).forEach(key => {
      if (key === 'image' && productData[key]) {
        formData.append('image', productData[key]);
      } else if (productData[key] !== undefined && productData[key] !== null) {
        formData.append(key, productData[key]);
      }
    });

    return fetch(`${BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
      },
      body: formData,
    }).then(response => response.json());
  },
  
  delete: (id) =>
    apiRequest(`/products/${id}`, {
      method: 'DELETE',
    }),
};

// Orders APIs
export const ordersAPI = {
  getAll: () => apiRequest('/orders'),
  
  getById: (id) => apiRequest(`/orders/${id}`),
  
  create: (orderData) =>
    apiRequest('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    }),
  
  update: (id, orderData) =>
    apiRequest(`/orders/${id}`, {
      method: 'PUT',
      body: JSON.stringify(orderData),
    }),
  
  delete: (id) =>
    apiRequest(`/orders/${id}`, {
      method: 'DELETE',
    }),
};

// Dashboard Stats
export const dashboardAPI = {
  getStats: () => apiRequest('/dashboard/stats'),
};

export default apiRequest;