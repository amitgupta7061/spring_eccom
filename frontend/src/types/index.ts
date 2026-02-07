// TypeScript types matching backend DTOs

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export type ProductCategory =
    | 'CLOTHING'
    | 'ELECTRONICS'
    | 'HOME_DECOR'
    | 'BOOKS'
    | 'SPORTS'
    | 'BEAUTY'
    | 'TOYS'
    | 'GROCERY'
    | 'JEWELRY'
    | 'FOOTWEAR'
    | 'OTHER';

export type OrderStatus =
    | 'PENDING'
    | 'CONFIRMED'
    | 'PROCESSING'
    | 'SHIPPED'
    | 'DELIVERED'
    | 'CANCELLED';

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    category: ProductCategory;
    brand: string;
    imageUrl: string;
    size?: string;
    color?: string;
    material?: string;
    weight?: string;
    dimensions?: string;
    warranty?: string;
    specifications?: string;
    isActive: boolean;
    createdAt: string;
}

export interface CartItem {
    id: number;
    productId: number;
    productName: string;
    productImage: string;
    price: number;
    quantity: number;
}

export interface Cart {
    id: number;
    items: CartItem[];
    totalItems: number;
    totalAmount: number;
}

export interface OrderItem {
    id: number;
    productId: number;
    productName: string;
    productImage: string;
    price: number;
    quantity: number;
}

export interface Order {
    id: number;
    items: OrderItem[];
    totalAmount: number;
    status: OrderStatus;
    shippingName: string;
    shippingPhone: string;
    shippingAddress: string;
    shippingCity: string;
    shippingState: string;
    shippingPincode: string;
    notes?: string;
    createdAt: string;
    updatedAt: string;
}

export interface User {
    id: number;
    email: string;
    name: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    pincode?: string;
    profilePicture?: string;
}

export interface AuthResponse {
    token: string;
    user: User;
}

export interface SignupRequest {
    email: string;
    password: string;
    name: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface CartItemRequest {
    productId: number;
    quantity: number;
}

export interface OrderRequest {
    shippingName: string;
    shippingPhone: string;
    shippingAddress: string;
    shippingCity: string;
    shippingState: string;
    shippingPincode: string;
    notes?: string;
}

export interface Page<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
    first: boolean;
    last: boolean;
}
