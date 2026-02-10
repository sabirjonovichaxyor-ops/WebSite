import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          phone: string | null;
          location: string | null;
          avatar_url: string | null;
          role: 'user' | 'moderator' | 'admin';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          phone?: string | null;
          location?: string | null;
          avatar_url?: string | null;
          role?: 'user' | 'moderator' | 'admin';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          phone?: string | null;
          location?: string | null;
          avatar_url?: string | null;
          role?: 'user' | 'moderator' | 'admin';
          created_at?: string;
          updated_at?: string;
        };
      };
      issues: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          description: string;
          category: 'street_lighting' | 'road' | 'water' | 'waste' | 'public_transport' | 'parks' | 'safety' | 'other';
          status: 'new' | 'in_progress' | 'resolved' | 'rejected';
          priority: 'low' | 'medium' | 'high' | 'urgent';
          location: string;
          latitude: number | null;
          longitude: number | null;
          votes_count: number;
          comments_count: number;
          views_count: number;
          created_at: string;
          updated_at: string;
          resolved_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          description: string;
          category: 'street_lighting' | 'road' | 'water' | 'waste' | 'public_transport' | 'parks' | 'safety' | 'other';
          status?: 'new' | 'in_progress' | 'resolved' | 'rejected';
          priority?: 'low' | 'medium' | 'high' | 'urgent';
          location: string;
          latitude?: number | null;
          longitude?: number | null;
          votes_count?: number;
          comments_count?: number;
          views_count?: number;
          created_at?: string;
          updated_at?: string;
          resolved_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          description?: string;
          category?: 'street_lighting' | 'road' | 'water' | 'waste' | 'public_transport' | 'parks' | 'safety' | 'other';
          status?: 'new' | 'in_progress' | 'resolved' | 'rejected';
          priority?: 'low' | 'medium' | 'high' | 'urgent';
          location?: string;
          latitude?: number | null;
          longitude?: number | null;
          votes_count?: number;
          comments_count?: number;
          views_count?: number;
          created_at?: string;
          updated_at?: string;
          resolved_at?: string | null;
        };
      };
      comments: {
        Row: {
          id: string;
          issue_id: string;
          user_id: string;
          content: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          issue_id: string;
          user_id: string;
          content: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          issue_id?: string;
          user_id?: string;
          content?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      votes: {
        Row: {
          id: string;
          issue_id: string;
          user_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          issue_id: string;
          user_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          issue_id?: string;
          user_id?: string;
          created_at?: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          issue_id: string | null;
          type: 'comment' | 'status_change' | 'vote' | 'mention';
          title: string;
          message: string;
          is_read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          issue_id?: string | null;
          type: 'comment' | 'status_change' | 'vote' | 'mention';
          title: string;
          message: string;
          is_read?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          issue_id?: string | null;
          type?: 'comment' | 'status_change' | 'vote' | 'mention';
          title?: string;
          message?: string;
          is_read?: boolean;
          created_at?: string;
        };
      };
    };
  };
};
