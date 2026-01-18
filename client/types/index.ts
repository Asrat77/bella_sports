export type UUID = string;

export interface Pagination {
    current_page: number;
    per_page: number;
    count: number;
    total_count: number;
    total_pages: number;
}

export interface PaginatedResponse<T> {
    data: T[];
    serializer_options?: {
        pagination: Pagination;
    };
}

// --- Enums ---

export enum KitCategoryType {
    FAN = 'FAN',
    CLUB = 'CLUB',
    RETRO = 'RETRO',
}

export enum KitTypeType {
    HOME = 'HOME',
    AWAY = 'AWAY',
    THIRD = '3RD',
}

export enum AgeGroup {
    ADULT = 'ADULT',
    KIDS = 'KIDS',
}

export enum BadgeType {
    NEW = 'NEW',
    BEST_SELLER = 'BEST_SELLER',
    SALE = 'SALE',
    LIMITED = 'LIMITED',
}

export enum DeliveryMethod {
    DELIVERY = 'delivery',
    PICKUP = 'pickup',
}

export enum PaymentMethod {
    COD = 'cod',
    CREDIT_CARD = 'credit_card', // Future
    MOBILE_MONEY = 'mobile_money', // Future
}

export enum PaymentStatus {
    PENDING = 'pending',
    PAID = 'paid',
    FAILED = 'failed',
    REFUNDED = 'refunded',
}

export enum OrderStatus {
    PENDING = 'pending',
    CONFIRMED = 'confirmed',
    PREPARING = 'preparing',
    READY = 'ready',
    OUT_FOR_DELIVERY = 'out_for_delivery',
    DELIVERED = 'delivered',
    CANCELLED = 'cancelled',
}

// --- Models ---

export interface Branch {
    id: UUID;
    name: string;
    address: string;
    phone: string;
    active: boolean;
    sort_order: number;
}

export interface StockLevel {
    size: string;
    quantity: number;
}

export interface Product {
    id: UUID;
    name: string;
    price: number; // Cents
    price_formatted: string;
    customization_price: number; // Cents
    customization_price_formatted: string;
    description: string;
    active: boolean;
    thumbnail_image_url: string;
    back_image_url: string;
    gallery_image_urls: string[];
    badges: BadgeType[];
    stock_levels: StockLevel[];

    club_id: UUID;
    club_name: string;
    season_id: UUID;
    season_name: string;
    kit_category_id: UUID;
    kit_category_name: string;
    kit_type_id?: UUID;
    kit_type_name?: string;
    product_category_id: UUID;
    product_category_name: string;
    age_group: AgeGroup;
}

export interface OrderItem {
    id: UUID;
    product_name: string;
    product_image_url: string;
    size: string;
    customization_name?: string;
    customization_number?: string;
    customization_price: number;
    customization_price_formatted: string;
    quantity: number;
    unit_price: number;
    unit_price_formatted: string;
    line_total: number;
    line_total_formatted: string;
}

export interface OrderStatusHistory {
    id: UUID;
    status: OrderStatus;
    created_at: string;
}

export interface Order {
    id: UUID; // This is the UUID
    tracking_code: string; // The display ID (e.g. ORD-ABC123)
    customer_name: string;
    customer_phone: string;
    email?: string;
    delivery_method: DeliveryMethod;
    delivery_fee: number;
    delivery_fee_formatted: string;
    subtotal: number;
    subtotal_formatted: string;
    total: number;
    total_formatted: string;
    payment_method: PaymentMethod;
    payment_status: PaymentStatus;
    status: OrderStatus;
    estimated_delivery: string;
    created_at: string;
    updated_at: string;

    branch?: Branch;
    order_status: OrderStatusHistory;
    order_items: OrderItem[];

    // Delivery details
    area?: string;
    landmark?: string;
    house_number?: string;
    delivery_notes?: string;
}

export interface StockTransfer {
    id: UUID;
    size: string;
    quantity: number;
    notes?: string;
    created_at: string;
    from_branch: { id: UUID; name: string };
    to_branch: { id: UUID; name: string };
    product: { id: UUID; name: string };
    created_by_admin: { id: UUID; name: string; email: string };
}

export interface Giveaway {
    id: UUID;
    size: string;
    quantity: number;
    recipient_name: string;
    recipient_contact: string;
    reason: string;
    status: string;
    admin_notes?: string;
    created_at: string;
    product: { id: UUID; name: string };
    created_by_admin: { id: UUID; name: string; email: string };
}

export interface InventoryRecord {
    id: UUID;
    size: string;
    quantity: number;
    created_at: string;
    updated_at: string;
    product: { id: UUID; name: string };
    branch: { id: UUID; name: string };
}

// --- Filter Options Response ---

export interface FilterOption {
    id: UUID;
    name: string;
    age_group?: string; // For product categories
    product_type?: string;
    valid_sizes?: string[];
}

export interface FilterOptionsResponse {
    clubs: FilterOption[];
    seasons: FilterOption[];
    kit_categories: FilterOption[];
    kit_types: FilterOption[];
    product_categories: FilterOption[];
}
