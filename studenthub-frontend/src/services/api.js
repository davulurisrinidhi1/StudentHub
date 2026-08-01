import axios from 'axios';

const API_BASE_URL = '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach JWT Token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Unwrap ApiResponse wrapper + Handle 401 globally
apiClient.interceptors.response.use(
  (response) => {
    // Every successful API response is wrapped in ApiResponse<T>:
    // { success: true, status: 200, message: "...", data: <actual payload>, timestamp: "..." }
    // We unwrap the `data` field here so consumers receive the actual payload directly.
    if (response.data && typeof response.data === 'object' && 'data' in response.data && 'success' in response.data) {
      return { ...response, data: response.data.data };
    }
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Redirect to login if user is not already on login page
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// API Endpoints
export const authService = {
  login: async (email, password) => {
    // After interceptor, response.data is the AuthResponse payload: { token, email, firstName, lastName, role }
    const response = await apiClient.post('/auth/login', { email, password });
    const authData = response.data;
    if (authData && authData.token) {
      localStorage.setItem('token', authData.token);
      localStorage.setItem('user', JSON.stringify({
        email: authData.email,
        firstName: authData.firstName,
        lastName: authData.lastName,
        role: authData.role
      }));
    }
    return authData;
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  }
};

export const studentService = {
  // Returns unwrapped Page<StudentDTO>: { content, totalElements, totalPages, ... }
  getStudents: async (params) => {
    const response = await apiClient.get('/students', { params });
    return response.data;
  },
  // Returns unwrapped StudentDTO
  getStudentById: async (id) => {
    const response = await apiClient.get(`/students/${id}`);
    return response.data;
  },
  // Returns unwrapped StudentDTO
  createStudent: async (studentData) => {
    const response = await apiClient.post('/students', studentData);
    return response.data;
  },
  // Returns unwrapped StudentDTO
  updateStudent: async (id, studentData) => {
    const response = await apiClient.put(`/students/${id}`, studentData);
    return response.data;
  },
  // Returns null (void)
  deleteStudent: async (id) => {
    const response = await apiClient.delete(`/students/${id}`);
    return response.data;
  },
  // Returns unwrapped DashboardStatsDTO
  getDashboardStats: async () => {
    const response = await apiClient.get('/students/stats');
    return response.data;
  },
  exportExcel: async () => {
    const response = await apiClient.get('/students/export/excel', {
      responseType: 'blob'
    });
    return response.data;
  },
  exportPdf: async () => {
    const response = await apiClient.get('/students/export/pdf', {
      responseType: 'blob'
    });
    return response.data;
  }
};

export default apiClient;
