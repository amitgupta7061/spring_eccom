// API client with fetch utilities and auth token handling

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

class ApiClient {
    private getToken(): string | null {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('token');
        }
        return null;
    }

    private async request<T>(
        endpoint: string,
        options: RequestInit = {}
    ): Promise<T> {
        const token = this.getToken();

        const headers: HeadersInit = {
            'Content-Type': 'application/json',
            ...options.headers,
        };

        if (token) {
            (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            ...options,
            headers,
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Request failed' }));
            throw new Error(error.message || 'Request failed');
        }

        return response.json();
    }

    // Auth endpoints
    async signup(data: { email: string; password: string; name: string }) {
        return this.request('/api/auth/signup', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    async verifyOtp(data: { email: string; otp: string }) {
        return this.request('/api/auth/verify-otp', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    async resendOtp(email: string) {
        return this.request(`/api/auth/resend-otp?email=${encodeURIComponent(email)}`, {
            method: 'POST',
        });
    }

    async login(data: { email: string; password: string }) {
        return this.request('/api/auth/login', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    // Product endpoints
    async getProducts() {
        return this.request('/api/products');
    }

    async getProductsPaginated(page = 0, size = 12, sortBy = 'createdAt') {
        return this.request(`/api/products/page?page=${page}&size=${size}&sortBy=${sortBy}`);
    }

    async getProduct(id: number) {
        return this.request(`/api/products/${id}`);
    }

    async getProductsByCategory(category: string) {
        return this.request(`/api/products/category/${category}`);
    }

    async getProductsByCategoryPaginated(category: string, page = 0, size = 12) {
        return this.request(`/api/products/category/${category}/page?page=${page}&size=${size}`);
    }

    async searchProducts(query: string, page = 0, size = 12) {
        return this.request(`/api/products/search?query=${encodeURIComponent(query)}&page=${page}&size=${size}`);
    }

    // Cart endpoints
    async getCart() {
        return this.request('/api/cart');
    }

    async addToCart(data: { productId: number; quantity: number }) {
        return this.request('/api/cart/items', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    async updateCartItem(itemId: number, quantity: number) {
        return this.request(`/api/cart/items/${itemId}?quantity=${quantity}`, {
            method: 'PUT',
        });
    }

    async removeFromCart(itemId: number) {
        return this.request(`/api/cart/items/${itemId}`, {
            method: 'DELETE',
        });
    }

    async clearCart() {
        return this.request('/api/cart', {
            method: 'DELETE',
        });
    }

    // Order endpoints
    async placeOrder(data: {
        shippingName: string;
        shippingPhone: string;
        shippingAddress: string;
        shippingCity: string;
        shippingState: string;
        shippingPincode: string;
        notes?: string;
    }) {
        return this.request('/api/orders', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    async getOrders() {
        return this.request('/api/orders');
    }

    async getOrdersPaginated(page = 0, size = 10) {
        return this.request(`/api/orders/page?page=${page}&size=${size}`);
    }

    async getOrder(id: number) {
        return this.request(`/api/orders/${id}`);
    }

    // User endpoints
    async getProfile() {
        return this.request('/api/user/profile');
    }

    async updateProfile(data: {
        name?: string;
        phone?: string;
        address?: string;
        city?: string;
        state?: string;
        pincode?: string;
    }) {
        return this.request('/api/user/profile', {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    async uploadProfilePicture(file: File) {
        const token = this.getToken();
        const formData = new FormData();
        formData.append('file', file);

        const response = await fetch(`${API_BASE_URL}/api/user/profile/picture`, {
            method: 'POST',
            headers: token ? { Authorization: `Bearer ${token}` } : {},
            body: formData,
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Upload failed' }));
            throw new Error(error.message || 'Upload failed');
        }

        return response.json();
    }
}

export const api = new ApiClient();
