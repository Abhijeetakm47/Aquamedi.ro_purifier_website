export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          phone: string | null;
          role: 'customer' | 'admin';
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          phone?: string | null;
          role?: 'customer' | 'admin';
          avatar_url?: string | null;
        };
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>;
      };
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          icon: string | null;
          image_url: string | null;
          sort_order: number;
          created_at: string;
        };
      };
      products: {
        Row: {
          id: string;
          category_id: string | null;
          name: string;
          slug: string;
          description: string | null;
          short_description: string | null;
          price: number;
          compare_at_price: number | null;
          image_url: string | null;
          images: string[];
          sku: string | null;
          stock: number;
          is_featured: boolean;
          is_active: boolean;
          specifications: Json;
          created_at: string;
          updated_at: string;
          categories?: Database['public']['Tables']['categories']['Row'] | null;
        };
      };
      addresses: {
        Row: {
          id: string;
          user_id: string;
          label: string;
          full_name: string;
          phone: string;
          address_line1: string;
          address_line2: string | null;
          city: string;
          state: string;
          pincode: string;
          is_default: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['addresses']['Row'], 'id' | 'created_at'> & {
          id?: string;
        };
      };
      orders: {
        Row: {
          id: string;
          user_id: string;
          address_id: string | null;
          razorpay_order_id: string | null;
          razorpay_payment_id: string | null;
          status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
          subtotal: number;
          shipping: number;
          total: number;
          notes: string | null;
          created_at: string;
          updated_at: string;
          profiles?: Database['public']['Tables']['profiles']['Row'] | null;
          addresses?: Database['public']['Tables']['addresses']['Row'] | null;
          order_items?: Database['public']['Tables']['order_items']['Row'][];
        };
        Insert: {
          user_id: string;
          address_id?: string | null;
          razorpay_order_id?: string | null;
          status?: string;
          subtotal: number;
          shipping?: number;
          total: number;
          notes?: string | null;
        };
        Update: Partial<Database['public']['Tables']['orders']['Insert']> & {
          razorpay_payment_id?: string | null;
          status?: string;
        };
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string | null;
          product_name: string;
          product_image: string | null;
          quantity: number;
          unit_price: number;
          total_price: number;
          created_at: string;
        };
        Insert: {
          order_id: string;
          product_id?: string | null;
          product_name: string;
          product_image?: string | null;
          quantity: number;
          unit_price: number;
          total_price: number;
        };
      };
      enquiries: {
        Row: {
          id: string;
          name: string;
          email: string;
          phone: string | null;
          company: string | null;
          message: string;
          product_id: string | null;
          status: string;
          created_at: string;
        };
      };
    };
  };
}

export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Product = Database['public']['Tables']['products']['Row'];
export type Category = Database['public']['Tables']['categories']['Row'];
export type Order = Database['public']['Tables']['orders']['Row'];
export type OrderItem = Database['public']['Tables']['order_items']['Row'];
export type Address = Database['public']['Tables']['addresses']['Row'];
