export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      anonymous_aliases: {
        Row: {
          changes_used: number | null
          created_at: string | null
          event_id: string
          id: string
          nickname: string
          participant_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          changes_used?: number | null
          created_at?: string | null
          event_id: string
          id?: string
          nickname: string
          participant_id: string
          updated_at?: string | null
        }
        Update: {
          changes_used?: number | null
          created_at?: string | null
          event_id?: string
          id?: string
          nickname?: string
          participant_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "anonymous_aliases_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "anonymous_aliases_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "participants"
            referencedColumns: ["id"]
          },
        ]
      }
      assignments: {
        Row: {
          event_id: string | null
          first_reveal_pending: boolean
          generated_on: string | null
          giver_id: string | null
          id: string
          receiver_id: string | null
        }
        ComputedFields: never
        Insert: {
          event_id?: string | null
          first_reveal_pending?: boolean
          generated_on?: string | null
          giver_id?: string | null
          id?: string
          receiver_id?: string | null
        }
        Update: {
          event_id?: string | null
          first_reveal_pending?: boolean
          generated_on?: string | null
          giver_id?: string | null
          id?: string
          receiver_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "assignments_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_giver_id_fkey"
            columns: ["giver_id"]
            isOneToOne: false
            referencedRelation: "participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_receiver_id_fkey"
            columns: ["receiver_id"]
            isOneToOne: false
            referencedRelation: "participants"
            referencedColumns: ["id"]
          },
        ]
      }
      blocked_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          reason?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          reason?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          alias_snapshot: string
          assignment_id: string | null
          author_participant_id: string
          channel: string
          color_snapshot: string | null
          content: string
          created_at: string | null
          event_id: string
          id: string
          private_chat_id: string | null
          recipient_participant_id: string | null
        }
        ComputedFields: never
        Insert: {
          alias_snapshot: string
          assignment_id?: string | null
          author_participant_id: string
          channel: string
          color_snapshot?: string | null
          content: string
          created_at?: string | null
          event_id: string
          id?: string
          private_chat_id?: string | null
          recipient_participant_id?: string | null
        }
        Update: {
          alias_snapshot?: string
          assignment_id?: string | null
          author_participant_id?: string
          channel?: string
          color_snapshot?: string | null
          content?: string
          created_at?: string | null
          event_id?: string
          id?: string
          private_chat_id?: string | null
          recipient_participant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_author_participant_id_fkey"
            columns: ["author_participant_id"]
            isOneToOne: false
            referencedRelation: "participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_private_chat_id_fkey"
            columns: ["private_chat_id"]
            isOneToOne: false
            referencedRelation: "private_chats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_recipient_participant_id_fkey"
            columns: ["recipient_participant_id"]
            isOneToOne: false
            referencedRelation: "participants"
            referencedColumns: ["id"]
          },
        ]
      }
      event_members: {
        Row: {
          anonymous_email: string | null
          anonymous_name: string | null
          created_at: string | null
          display_name: string | null
          event_id: string | null
          id: string
          join_token: string | null
          participant_id: string | null
          role: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          anonymous_email?: string | null
          anonymous_name?: string | null
          created_at?: string | null
          display_name?: string | null
          event_id?: string | null
          id?: string
          join_token?: string | null
          participant_id?: string | null
          role?: string | null
          status?: string | null
        }
        Update: {
          anonymous_email?: string | null
          anonymous_name?: string | null
          created_at?: string | null
          display_name?: string | null
          event_id?: string | null
          id?: string
          join_token?: string | null
          participant_id?: string | null
          role?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_members_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_members_join_token_fkey"
            columns: ["join_token"]
            isOneToOne: false
            referencedRelation: "join_tokens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_members_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "participants"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          admin_profile_id: string | null
          amazon_marketplace: string | null
          auto_draw_enabled: boolean | null
          budget: number | null
          cover_image_url: string | null
          created_at: string | null
          date: string | null
          draw_date: string | null
          draw_status: string | null
          id: string
          join_code: string | null
          name: string
          previous_event_id: string | null
        }
        ComputedFields: never
        Insert: {
          admin_profile_id?: string | null
          amazon_marketplace?: string | null
          auto_draw_enabled?: boolean | null
          budget?: number | null
          cover_image_url?: string | null
          created_at?: string | null
          date?: string | null
          draw_date?: string | null
          draw_status?: string | null
          id?: string
          join_code?: string | null
          name: string
          previous_event_id?: string | null
        }
        Update: {
          admin_profile_id?: string | null
          amazon_marketplace?: string | null
          auto_draw_enabled?: boolean | null
          budget?: number | null
          cover_image_url?: string | null
          created_at?: string | null
          date?: string | null
          draw_date?: string | null
          draw_status?: string | null
          id?: string
          join_code?: string | null
          name?: string
          previous_event_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "events_admin_profile_id_fkey"
            columns: ["admin_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_previous_event_id_fkey"
            columns: ["previous_event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      exclusions: {
        Row: {
          active: boolean | null
          blocked_id: string | null
          created_at: string | null
          event_id: string | null
          giver_id: string | null
          id: string
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          blocked_id?: string | null
          created_at?: string | null
          event_id?: string | null
          giver_id?: string | null
          id?: string
          reason?: string | null
        }
        Update: {
          active?: boolean | null
          blocked_id?: string | null
          created_at?: string | null
          event_id?: string | null
          giver_id?: string | null
          id?: string
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "exclusions_blocked_id_fkey"
            columns: ["blocked_id"]
            isOneToOne: false
            referencedRelation: "participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exclusions_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exclusions_giver_id_fkey"
            columns: ["giver_id"]
            isOneToOne: false
            referencedRelation: "participants"
            referencedColumns: ["id"]
          },
        ]
      }
      join_tokens: {
        Row: {
          created_at: string
          event_id: string
          expires_at: string
          id: string
          participant_id: string | null
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          expires_at: string
          id?: string
          participant_id?: string | null
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          event_id?: string
          expires_at?: string
          id?: string
          participant_id?: string | null
          token?: string
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "join_tokens_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "join_tokens_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "participants"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_settings: {
        Row: {
          created_at: string
          email_assignment: boolean
          email_chat_digest: boolean
          in_app: boolean
          profile_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_assignment?: boolean
          email_chat_digest?: boolean
          in_app?: boolean
          profile_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email_assignment?: boolean
          email_chat_digest?: boolean
          in_app?: boolean
          profile_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string
          created_at: string
          event_id: string | null
          id: string
          private_chat_id: string | null
          profile_id: string
          read_at: string | null
          recipient_participant_id: string | null
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          event_id?: string | null
          id?: string
          private_chat_id?: string | null
          profile_id: string
          read_at?: string | null
          recipient_participant_id?: string | null
          title: string
          type: string
        }
        Update: {
          body?: string
          created_at?: string
          event_id?: string | null
          id?: string
          private_chat_id?: string | null
          profile_id?: string
          read_at?: string | null
          recipient_participant_id?: string | null
          title?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_private_chat_id_fkey"
            columns: ["private_chat_id"]
            isOneToOne: false
            referencedRelation: "private_chats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_recipient_participant_id_fkey"
            columns: ["recipient_participant_id"]
            isOneToOne: false
            referencedRelation: "participants"
            referencedColumns: ["id"]
          },
        ]
      }
      participants: {
        Row: {
          created_at: string | null
          id: string
          profile_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          profile_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          profile_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "participants_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      private_chats: {
        Row: {
          anonymous_alias: string
          anonymous_participant_id: string
          created_at: string | null
          event_id: string
          exposed_name: string
          exposed_participant_id: string
          id: string
          last_message_at: string | null
        }
        ComputedFields: never
        Insert: {
          anonymous_alias: string
          anonymous_participant_id: string
          created_at?: string | null
          event_id: string
          exposed_name: string
          exposed_participant_id: string
          id?: string
          last_message_at?: string | null
        }
        Update: {
          anonymous_alias?: string
          anonymous_participant_id?: string
          created_at?: string | null
          event_id?: string
          exposed_name?: string
          exposed_participant_id?: string
          id?: string
          last_message_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "private_chats_anonymous_participant_id_fkey"
            columns: ["anonymous_participant_id"]
            isOneToOne: false
            referencedRelation: "participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "private_chats_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "private_chats_exposed_participant_id_fkey"
            columns: ["exposed_participant_id"]
            isOneToOne: false
            referencedRelation: "participants"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_private: {
        Row: {
          address: string | null
          city: string | null
          country: string | null
          created_at: string
          family_group: string | null
          phone: string | null
          postal_code: string | null
          profile_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          family_group?: string | null
          phone?: string | null
          postal_code?: string | null
          profile_id: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          family_group?: string | null
          phone?: string | null
          postal_code?: string | null
          profile_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profile_private_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          display_name: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          display_name?: string | null
          id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          display_name?: string | null
          id?: string
        }
        Relationships: []
      }
      push_tokens: {
        Row: {
          created_at: string | null
          id: string
          platform: string
          profile_id: string
          token: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          platform: string
          profile_id: string
          token: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          platform?: string
          profile_id?: string
          token?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      wishlist_items: {
        Row: {
          affiliate_url: string | null
          asin: string | null
          created_at: string | null
          event_id: string | null
          id: string
          image_url: string | null
          is_purchased: boolean | null
          notes: string | null
          owner_id: string | null
          price_snapshot: string | null
          priority: number | null
          purchased_by: string | null
          raw_url: string | null
          title: string | null
          wishlist_id: string | null
        }
        ComputedFields: never
        Insert: {
          affiliate_url?: string | null
          asin?: string | null
          created_at?: string | null
          event_id?: string | null
          id?: string
          image_url?: string | null
          is_purchased?: boolean | null
          notes?: string | null
          owner_id?: string | null
          price_snapshot?: string | null
          priority?: number | null
          purchased_by?: string | null
          raw_url?: string | null
          title?: string | null
          wishlist_id?: string | null
        }
        Update: {
          affiliate_url?: string | null
          asin?: string | null
          created_at?: string | null
          event_id?: string | null
          id?: string
          image_url?: string | null
          is_purchased?: boolean | null
          notes?: string | null
          owner_id?: string | null
          price_snapshot?: string | null
          priority?: number | null
          purchased_by?: string | null
          raw_url?: string | null
          title?: string | null
          wishlist_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "wishlist_items_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wishlist_items_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wishlist_items_purchased_by_fkey"
            columns: ["purchased_by"]
            isOneToOne: false
            referencedRelation: "participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wishlist_items_wishlist_id_fkey"
            columns: ["wishlist_id"]
            isOneToOne: false
            referencedRelation: "wishlists"
            referencedColumns: ["id"]
          },
        ]
      }
      wishlists: {
        Row: {
          cover_image_url: string | null
          created_at: string | null
          event_id: string | null
          id: string
          notes: string | null
          owner_id: string | null
          title: string | null
        }
        ComputedFields: never
        Insert: {
          cover_image_url?: string | null
          created_at?: string | null
          event_id?: string | null
          id?: string
          notes?: string | null
          owner_id?: string | null
          title?: string | null
        }
        Update: {
          cover_image_url?: string | null
          created_at?: string | null
          event_id?: string | null
          id?: string
          notes?: string | null
          owner_id?: string | null
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "wishlists_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wishlists_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "participants"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      create_or_get_join_token: {
        Args: {
          _event_id: string
          _participant_id: string
          _ttl_minutes?: number
        }
        Returns: {
          token: string
          url: string
        }[]
      }
      fix_event_membership_duplicates: {
        Args: { _event_id: string; _profile_id: string }
        Returns: Json
      }
      generate_join_code: { Args: Record<PropertyKey, never>; Returns: string }
      generate_join_token: { Args: Record<PropertyKey, never>; Returns: string }
      get_event_member_display_info: {
        Args: { member_profile_id: string }
        Returns: {
          avatar_url: string
          display_name: string
          id: string
        }[]
      }
      get_event_member_emails: {
        Args: { _event_id: string }
        Returns: {
          anonymous_email: string
          member_id: string
        }[]
      }
      get_my_private_chats: {
        Args: { _event_id: string; _last_read?: Json }
        Returns: {
          chat_id: string
          created_at: string
          display_name: string
          last_message_at: string
          my_role: string
          other_participant_id: string
          unread_count: number
        }[]
      }
      get_or_create_private_chat: {
        Args: { _event_id: string; _recipient_participant_id: string }
        Returns: string
      }
      get_own_profile: {
        Args: Record<PropertyKey, never>
        Returns: {
          address: string
          avatar_url: string
          city: string
          country: string
          display_name: string
          family_group: string
          id: string
          phone: string
          postal_code: string
        }[]
      }
      get_private_chat_unread_counts: {
        Args: {
          _event_id: string
          _last_read_timestamps: Json
          _participant_id: string
        }
        Returns: {
          chat_id: string
          unread_count: number
        }[]
      }
      get_user_email: { Args: Record<PropertyKey, never>; Returns: string }
      is_event_admin: { Args: { eid: string; uid: string }; Returns: boolean }
      is_event_co_member: {
        Args: { _participant_id: string; _user_id: string }
        Returns: boolean
      }
      is_event_member: { Args: { eid: string; uid: string }; Returns: boolean }
      is_event_participant: {
        Args: { _event_id: string; _user_id: string }
        Returns: boolean
      }
      is_message_participant: {
        Args: { _author_id: string; _recipient_id: string; _user_id: string }
        Returns: boolean
      }
      is_private_chat_party: {
        Args: { _chat_id: string; _user_id: string }
        Returns: boolean
      }
      is_profile_co_member: {
        Args: { _profile_id: string; _user_id: string }
        Returns: boolean
      }
      list_event_members: {
        Args: { _event_id: string }
        Returns: {
          anonymous_name: string
          event_display_name: string
          participant_id: string
        }[]
      }
      merge_duplicate_participants: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      remove_unjoined_participant: {
        Args: { _event_id: string; _participant_id: string }
        Returns: Json
      }
      reset_event_draw: { Args: { _event_id: string }; Returns: undefined }
      transfer_event_admin: {
        Args: { _event_id: string; _new_admin_participant_id: string }
        Returns: Json
      }
      update_profile_display_name: {
        Args: { _name: string; _profile_id: string }
        Returns: undefined
      }
      verify_scheduler_secret: { Args: { _secret: string }; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
