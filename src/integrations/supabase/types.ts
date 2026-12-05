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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      acao_notas: {
        Row: {
          category: string
          client_id: string
          content: string
          created_at: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          client_id: string
          content?: string
          created_at?: string
          id?: string
          updated_at?: string
        }
        Update: {
          category?: string
          client_id?: string
          content?: string
          created_at?: string
          id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "acao_notas_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      acompanhamento_entradas: {
        Row: {
          client_id: string
          created_at: string
          estado_atual: string | null
          id: string
          is_closing_snapshot: boolean
          meta_id: string | null
          month_closing_id: string | null
          prazo: string | null
          progresso_pct: number | null
          snapshotted_at: string
          source_id: string
          source_label: string
          source_table: string
          valor_atual: number | null
          valor_meta: number | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          estado_atual?: string | null
          id?: string
          is_closing_snapshot?: boolean
          meta_id?: string | null
          month_closing_id?: string | null
          prazo?: string | null
          progresso_pct?: number | null
          snapshotted_at?: string
          source_id: string
          source_label: string
          source_table: string
          valor_atual?: number | null
          valor_meta?: number | null
        }
        Update: {
          client_id?: string
          created_at?: string
          estado_atual?: string | null
          id?: string
          is_closing_snapshot?: boolean
          meta_id?: string | null
          month_closing_id?: string | null
          prazo?: string | null
          progresso_pct?: number | null
          snapshotted_at?: string
          source_id?: string
          source_label?: string
          source_table?: string
          valor_atual?: number | null
          valor_meta?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "acompanhamento_entradas_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acompanhamento_entradas_meta_id_fkey"
            columns: ["meta_id"]
            isOneToOne: false
            referencedRelation: "parecer_metas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acompanhamento_entradas_month_closing_id_fkey"
            columns: ["month_closing_id"]
            isOneToOne: false
            referencedRelation: "monthly_closings"
            referencedColumns: ["id"]
          },
        ]
      }
      action_items: {
        Row: {
          action_plan_id: string
          area: Database["public"]["Enums"]["action_area"]
          created_at: string
          deadline: string | null
          description: string
          financial_impact: number | null
          goal_id: string | null
          id: string
          month_ref: string | null
          objective: string | null
          parent_id: string | null
          realized_impact: number | null
          responsible: string | null
          status: Database["public"]["Enums"]["action_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_plan_id: string
          area: Database["public"]["Enums"]["action_area"]
          created_at?: string
          deadline?: string | null
          description: string
          financial_impact?: number | null
          goal_id?: string | null
          id?: string
          month_ref?: string | null
          objective?: string | null
          parent_id?: string | null
          realized_impact?: number | null
          responsible?: string | null
          status?: Database["public"]["Enums"]["action_status"]
          updated_at?: string
        }
        Update: {
          action_plan_id?: string
          area?: Database["public"]["Enums"]["action_area"]
          created_at?: string
          deadline?: string | null
          description?: string
          financial_impact?: number | null
          goal_id?: string | null
          id?: string
          month_ref?: string | null
          objective?: string | null
          parent_id?: string | null
          realized_impact?: number | null
          responsible?: string | null
          status?: Database["public"]["Enums"]["action_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "action_items_action_plan_id_fkey"
            columns: ["action_plan_id"]
            isOneToOne: false
            referencedRelation: "action_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "action_items_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "action_items_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "action_items"
            referencedColumns: ["id"]
          },
        ]
      }
      action_plans: {
        Row: {
          ai_generated_plans: Json | null
          applied_at: string | null
          applied_variant: string | null
          client_id: string
          created_at: string
          custom_instructions: string | null
          goal_id: string | null
          id: string
          objective: string | null
          source_parecer_id: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_generated_plans?: Json | null
          applied_at?: string | null
          applied_variant?: string | null
          client_id: string
          created_at?: string
          custom_instructions?: string | null
          goal_id?: string | null
          id?: string
          objective?: string | null
          source_parecer_id?: string | null
          title?: string
          updated_at?: string
        }
        Update: {
          ai_generated_plans?: Json | null
          applied_at?: string | null
          applied_variant?: string | null
          client_id?: string
          created_at?: string
          custom_instructions?: string | null
          goal_id?: string | null
          id?: string
          objective?: string | null
          source_parecer_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "action_plans_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "action_plans_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "action_plans_source_parecer_id_fkey"
            columns: ["source_parecer_id"]
            isOneToOne: false
            referencedRelation: "consultant_notes"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_invitations: {
        Row: {
          accepted_at: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string
          role: Database["public"]["Enums"]["app_role"]
          status: string
          token: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          invited_by: string
          role: Database["public"]["Enums"]["app_role"]
          status?: string
          token: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string
          role?: Database["public"]["Enums"]["app_role"]
          status?: string
          token?: string
        }
        Relationships: []
      }
      app_global_config: {
        Row: {
          allowed_email_domains: string[] | null
          failed_login_threshold: number
          failed_login_window_minutes: number
          id: number
          integrations: NonNullable<Json>
          ip_allowlist_enforced: boolean
          maintenance_message: string | null
          maintenance_mode: boolean
          max_clients_per_admin: number
          max_storage_mb_per_client: number
          readonly_message: string | null
          readonly_mode: boolean
          require_password_for_destructive: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          allowed_email_domains?: string[] | null
          failed_login_threshold?: number
          failed_login_window_minutes?: number
          id?: number
          integrations?: NonNullable<Json>
          ip_allowlist_enforced?: boolean
          maintenance_message?: string | null
          maintenance_mode?: boolean
          max_clients_per_admin?: number
          max_storage_mb_per_client?: number
          readonly_message?: string | null
          readonly_mode?: boolean
          require_password_for_destructive?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          allowed_email_domains?: string[] | null
          failed_login_threshold?: number
          failed_login_window_minutes?: number
          id?: number
          integrations?: NonNullable<Json>
          ip_allowlist_enforced?: boolean
          maintenance_message?: string | null
          maintenance_mode?: boolean
          max_clients_per_admin?: number
          max_storage_mb_per_client?: number
          readonly_message?: string | null
          readonly_mode?: boolean
          require_password_for_destructive?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          brand_color: string
          company_name: string
          id: number
          logo_url: string | null
          support_email: string | null
          updated_at: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          brand_color?: string
          company_name?: string
          id?: number
          logo_url?: string | null
          support_email?: string | null
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          brand_color?: string
          company_name?: string
          id?: number
          logo_url?: string | null
          support_email?: string | null
          updated_at?: string
          website_url?: string | null
        }
        Relationships: []
      }
      assets: {
        Row: {
          client_id: string
          created_at: string
          description: string | null
          estimated_value: number
          id: string
          month_ref: string | null
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          description?: string | null
          estimated_value?: number
          id?: string
          month_ref?: string | null
          type: string
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          description?: string | null
          estimated_value?: number
          id?: string
          month_ref?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assets_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_log: {
        Row: {
          action: string
          actor_email: string | null
          actor_user_id: string | null
          changes: Json | null
          created_at: string
          id: string
          ip_address: string | null
          metadata: Json | null
          resource_id: string | null
          resource_type: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_user_id?: string | null
          changes?: Json | null
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          resource_id?: string | null
          resource_type: string
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_user_id?: string | null
          changes?: Json | null
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          resource_id?: string | null
          resource_type?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      banned_users: {
        Row: {
          banned_by: string
          banned_until: string | null
          created_at: string
          email: string
          id: string
          reason: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          banned_by: string
          banned_until?: string | null
          created_at?: string
          email: string
          id?: string
          reason: string
          user_id: string
        }
        Update: {
          banned_by?: string
          banned_until?: string | null
          created_at?: string
          email?: string
          id?: string
          reason?: string
          user_id?: string
        }
        Relationships: []
      }
      broadcast_messages: {
        Row: {
          active: boolean
          created_at: string
          created_by: string
          expires_at: string | null
          id: string
          link_label: string | null
          link_url: string | null
          message: string
          severity: string
          target_roles: string[] | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          created_by: string
          expires_at?: string | null
          id?: string
          link_label?: string | null
          link_url?: string | null
          message: string
          severity?: string
          target_roles?: string[] | null
        }
        Update: {
          active?: boolean
          created_at?: string
          created_by?: string
          expires_at?: string | null
          id?: string
          link_label?: string | null
          link_url?: string | null
          message?: string
          severity?: string
          target_roles?: string[] | null
        }
        Relationships: []
      }
      client_connections: {
        Row: {
          client_id: string
          connector_name: string | null
          created_at: string
          external_user_id: string | null
          id: string
          item_id: string
          provider: string
          status: string | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          connector_name?: string | null
          created_at?: string
          external_user_id?: string | null
          id?: string
          item_id: string
          provider?: string
          status?: string | null
        }
        Update: {
          client_id?: string
          connector_name?: string | null
          created_at?: string
          external_user_id?: string | null
          id?: string
          item_id?: string
          provider?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_connections_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          assigned_consultant: string | null
          behavioral_profile: Json | null
          city: string | null
          client_can_log_acompanhamento: boolean
          client_code: number
          company: string | null
          cpf: string | null
          created_at: string
          date_of_birth: string | null
          dependents_ages: string | null
          dependents_count: number | null
          id: string
          marital_status: Database["public"]["Enums"]["marital_status"] | null
          profession: string | null
          property_regime: Database["public"]["Enums"]["property_regime"] | null
          slug: string
          state: string | null
          status: Database["public"]["Enums"]["client_status"]
          updated_at: string
          user_id: string
          years_in_profession: number | null
        }
        ComputedFields: never
        Insert: {
          assigned_consultant?: string | null
          behavioral_profile?: Json | null
          city?: string | null
          client_can_log_acompanhamento?: boolean
          client_code?: number
          company?: string | null
          cpf?: string | null
          created_at?: string
          date_of_birth?: string | null
          dependents_ages?: string | null
          dependents_count?: number | null
          id?: string
          marital_status?: Database["public"]["Enums"]["marital_status"] | null
          profession?: string | null
          property_regime?:
            | Database["public"]["Enums"]["property_regime"]
            | null
          slug: string
          state?: string | null
          status?: Database["public"]["Enums"]["client_status"]
          updated_at?: string
          user_id: string
          years_in_profession?: number | null
        }
        Update: {
          assigned_consultant?: string | null
          behavioral_profile?: Json | null
          city?: string | null
          client_can_log_acompanhamento?: boolean
          client_code?: number
          company?: string | null
          cpf?: string | null
          created_at?: string
          date_of_birth?: string | null
          dependents_ages?: string | null
          dependents_count?: number | null
          id?: string
          marital_status?: Database["public"]["Enums"]["marital_status"] | null
          profession?: string | null
          property_regime?:
            | Database["public"]["Enums"]["property_regime"]
            | null
          slug?: string
          state?: string | null
          status?: Database["public"]["Enums"]["client_status"]
          updated_at?: string
          user_id?: string
          years_in_profession?: number | null
        }
        Relationships: []
      }
      comparator_leads: {
        Row: {
          created_at: string
          email: string
          id: string
          melhor_liquido_aa: number | null
          melhor_tipo: string | null
          name: string | null
          num_opcoes: number | null
          prazo_meses: number | null
          status: string
          valor: number | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          melhor_liquido_aa?: number | null
          melhor_tipo?: string | null
          name?: string | null
          num_opcoes?: number | null
          prazo_meses?: number | null
          status?: string
          valor?: number | null
          whatsapp?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          melhor_liquido_aa?: number | null
          melhor_tipo?: string | null
          name?: string | null
          num_opcoes?: number | null
          prazo_meses?: number | null
          status?: string
          valor?: number | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      consultant_notes: {
        Row: {
          client_id: string
          content: string
          created_at: string
          id: string
          snapshots: NonNullable<Json>
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          content?: string
          created_at?: string
          id?: string
          snapshots?: NonNullable<Json>
          title?: string
          updated_at?: string
        }
        Update: {
          client_id?: string
          content?: string
          created_at?: string
          id?: string
          snapshots?: NonNullable<Json>
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "consultant_notes_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_progress_snapshots: {
        Row: {
          client_id: string
          completed_actions: number | null
          completed_impact: number | null
          created_at: string
          id: string
          monthly_debt_payments: number | null
          net_worth: number | null
          savings_rate: number | null
          snapshot_date: string
          total_actions: number | null
          total_assets: number | null
          total_debts: number | null
          total_expenses: number | null
          total_income: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          completed_actions?: number | null
          completed_impact?: number | null
          created_at?: string
          id?: string
          monthly_debt_payments?: number | null
          net_worth?: number | null
          savings_rate?: number | null
          snapshot_date?: string
          total_actions?: number | null
          total_assets?: number | null
          total_debts?: number | null
          total_expenses?: number | null
          total_income?: number | null
          updated_at?: string
        }
        Update: {
          client_id?: string
          completed_actions?: number | null
          completed_impact?: number | null
          created_at?: string
          id?: string
          monthly_debt_payments?: number | null
          net_worth?: number | null
          savings_rate?: number | null
          snapshot_date?: string
          total_actions?: number | null
          total_assets?: number | null
          total_debts?: number | null
          total_expenses?: number | null
          total_income?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_progress_snapshots_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      data_confirmations: {
        Row: {
          client_id: string
          confirmed_at: string
          id: string
          month_ref: string
          notes: string | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          confirmed_at?: string
          id?: string
          month_ref: string
          notes?: string | null
        }
        Update: {
          client_id?: string
          confirmed_at?: string
          id?: string
          month_ref?: string
          notes?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "data_confirmations_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      debt_leads: {
        Row: {
          created_at: string
          email: string
          extra_mensal: number | null
          id: string
          juros_avalanche: number | null
          juros_snowball: number | null
          meses_avalanche: number | null
          meses_snowball: number | null
          name: string | null
          num_dividas: number | null
          status: string
          total_divida: number | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          extra_mensal?: number | null
          id?: string
          juros_avalanche?: number | null
          juros_snowball?: number | null
          meses_avalanche?: number | null
          meses_snowball?: number | null
          name?: string | null
          num_dividas?: number | null
          status?: string
          total_divida?: number | null
          whatsapp?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          extra_mensal?: number | null
          id?: string
          juros_avalanche?: number | null
          juros_snowball?: number | null
          meses_avalanche?: number | null
          meses_snowball?: number | null
          name?: string | null
          num_dividas?: number | null
          status?: string
          total_divida?: number | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      debts: {
        Row: {
          client_id: string
          created_at: string
          creditor: string | null
          id: string
          interest_rate: number | null
          month_ref: string | null
          monthly_payment: number | null
          remaining_months: number | null
          total_amount: number
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          creditor?: string | null
          id?: string
          interest_rate?: number | null
          month_ref?: string | null
          monthly_payment?: number | null
          remaining_months?: number | null
          total_amount?: number
          type: string
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          creditor?: string | null
          id?: string
          interest_rate?: number | null
          month_ref?: string | null
          monthly_payment?: number | null
          remaining_months?: number | null
          total_amount?: number
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "debts_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      diagnosis: {
        Row: {
          ai_analyzed_at: string | null
          ai_insights: Json | null
          ai_summary: string | null
          client_id: string
          created_at: string
          debt_ratio: number | null
          id: string
          month_ref: string | null
          notes: string | null
          risk_classification:
            | Database["public"]["Enums"]["risk_classification"]
            | null
          savings_capacity: number | null
          total_assets: number | null
          total_debts: number | null
          total_expenses: number | null
          total_income: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_analyzed_at?: string | null
          ai_insights?: Json | null
          ai_summary?: string | null
          client_id: string
          created_at?: string
          debt_ratio?: number | null
          id?: string
          month_ref?: string | null
          notes?: string | null
          risk_classification?:
            | Database["public"]["Enums"]["risk_classification"]
            | null
          savings_capacity?: number | null
          total_assets?: number | null
          total_debts?: number | null
          total_expenses?: number | null
          total_income?: number | null
          updated_at?: string
        }
        Update: {
          ai_analyzed_at?: string | null
          ai_insights?: Json | null
          ai_summary?: string | null
          client_id?: string
          created_at?: string
          debt_ratio?: number | null
          id?: string
          month_ref?: string | null
          notes?: string | null
          risk_classification?:
            | Database["public"]["Enums"]["risk_classification"]
            | null
          savings_capacity?: number | null
          total_assets?: number | null
          total_debts?: number | null
          total_expenses?: number | null
          total_income?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "diagnosis_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      expenses: {
        Row: {
          amount: number
          category: string
          client_id: string
          created_at: string
          description: string | null
          due_day: number | null
          id: string
          is_fixed: boolean | null
          month_ref: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category: string
          client_id: string
          created_at?: string
          description?: string | null
          due_day?: number | null
          id?: string
          is_fixed?: boolean | null
          month_ref?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          category?: string
          client_id?: string
          created_at?: string
          description?: string | null
          due_day?: number | null
          id?: string
          is_fixed?: boolean | null
          month_ref?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "expenses_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      feature_flags: {
        Row: {
          created_at: string
          description: string | null
          enabled: boolean
          id: string
          key: string
          name: string
          rollout_pct: number
          target_roles: string[] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          enabled?: boolean
          id?: string
          key: string
          name: string
          rollout_pct?: number
          target_roles?: string[] | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          enabled?: boolean
          id?: string
          key?: string
          name?: string
          rollout_pct?: number
          target_roles?: string[] | null
          updated_at?: string
        }
        Relationships: []
      }
      fin_alertas: {
        Row: {
          atualizado_em: string
          contas_dias_antes: number
          contas_ligado: boolean
          criado_em: string
          fatura_dias_antes: number
          fatura_ligado: boolean
          orcamento_ligado: boolean
          orcamento_limite: number
          resumo_dia_semana: number
          resumo_ligado: boolean
          ultimo_contas: string | null
          ultimo_fatura: string | null
          ultimo_orcamento: string | null
          ultimo_resumo: string | null
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          contas_dias_antes?: number
          contas_ligado?: boolean
          criado_em?: string
          fatura_dias_antes?: number
          fatura_ligado?: boolean
          orcamento_ligado?: boolean
          orcamento_limite?: number
          resumo_dia_semana?: number
          resumo_ligado?: boolean
          ultimo_contas?: string | null
          ultimo_fatura?: string | null
          ultimo_orcamento?: string | null
          ultimo_resumo?: string | null
          usuario_id: string
        }
        Update: {
          atualizado_em?: string
          contas_dias_antes?: number
          contas_ligado?: boolean
          criado_em?: string
          fatura_dias_antes?: number
          fatura_ligado?: boolean
          orcamento_ligado?: boolean
          orcamento_limite?: number
          resumo_dia_semana?: number
          resumo_ligado?: boolean
          ultimo_contas?: string | null
          ultimo_fatura?: string | null
          ultimo_orcamento?: string | null
          ultimo_resumo?: string | null
          usuario_id?: string
        }
        Relationships: []
      }
      fin_aportes: {
        Row: {
          criado_em: string
          data: string
          id: string
          lancamento_id: string | null
          meta_id: string
          observacao: string | null
          tipo: string
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          data: string
          id?: string
          lancamento_id?: string | null
          meta_id: string
          observacao?: string | null
          tipo?: string
          user_id?: string
          valor: number
        }
        Update: {
          criado_em?: string
          data?: string
          id?: string
          lancamento_id?: string | null
          meta_id?: string
          observacao?: string | null
          tipo?: string
          user_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "fin_aportes_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "fin_lancamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_aportes_meta_id_fkey"
            columns: ["meta_id"]
            isOneToOne: false
            referencedRelation: "fin_metas"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_cartoes: {
        Row: {
          arquivado: boolean
          conta_pagamento_id: string | null
          cor: string
          criado_em: string
          dia_fechamento: number
          dia_vencimento: number
          id: string
          limite: number | null
          nome: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          arquivado?: boolean
          conta_pagamento_id?: string | null
          cor?: string
          criado_em?: string
          dia_fechamento?: number
          dia_vencimento?: number
          id?: string
          limite?: number | null
          nome: string
          user_id?: string
        }
        Update: {
          arquivado?: boolean
          conta_pagamento_id?: string | null
          cor?: string
          criado_em?: string
          dia_fechamento?: number
          dia_vencimento?: number
          id?: string
          limite?: number | null
          nome?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fin_cartoes_conta_pagamento_id_fkey"
            columns: ["conta_pagamento_id"]
            isOneToOne: false
            referencedRelation: "fin_contas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_cartoes_conta_pagamento_id_fkey"
            columns: ["conta_pagamento_id"]
            isOneToOne: false
            referencedRelation: "fin_saldos"
            referencedColumns: ["conta_id"]
          },
        ]
      }
      fin_categorias: {
        Row: {
          arquivada: boolean
          cor: string
          criado_em: string
          grupo: string | null
          id: string
          nome: string
          ordem: number
          pai_id: string | null
          tipo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          arquivada?: boolean
          cor?: string
          criado_em?: string
          grupo?: string | null
          id?: string
          nome: string
          ordem?: number
          pai_id?: string | null
          tipo: string
          user_id?: string
        }
        Update: {
          arquivada?: boolean
          cor?: string
          criado_em?: string
          grupo?: string | null
          id?: string
          nome?: string
          ordem?: number
          pai_id?: string | null
          tipo?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fin_categorias_pai_id_fkey"
            columns: ["pai_id"]
            isOneToOne: false
            referencedRelation: "fin_categorias"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_contas: {
        Row: {
          arquivada: boolean
          cor: string
          criado_em: string
          id: string
          nome: string
          saldo_inicial: number
          tipo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          arquivada?: boolean
          cor?: string
          criado_em?: string
          id?: string
          nome: string
          saldo_inicial?: number
          tipo?: string
          user_id?: string
        }
        Update: {
          arquivada?: boolean
          cor?: string
          criado_em?: string
          id?: string
          nome?: string
          saldo_inicial?: number
          tipo?: string
          user_id?: string
        }
        Relationships: []
      }
      fin_divida_pagamentos: {
        Row: {
          amortizacao: number | null
          criado_em: string
          data: string
          divida_id: string
          id: string
          juros: number | null
          lancamento_id: string | null
          observacao: string | null
          saldo_apos: number | null
          tipo: string
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          amortizacao?: number | null
          criado_em?: string
          data: string
          divida_id: string
          id?: string
          juros?: number | null
          lancamento_id?: string | null
          observacao?: string | null
          saldo_apos?: number | null
          tipo?: string
          user_id?: string
          valor: number
        }
        Update: {
          amortizacao?: number | null
          criado_em?: string
          data?: string
          divida_id?: string
          id?: string
          juros?: number | null
          lancamento_id?: string | null
          observacao?: string | null
          saldo_apos?: number | null
          tipo?: string
          user_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "fin_divida_pagamentos_divida_id_fkey"
            columns: ["divida_id"]
            isOneToOne: false
            referencedRelation: "fin_dividas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_divida_pagamentos_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "fin_lancamentos"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_dividas: {
        Row: {
          cartao_id: string | null
          cor: string
          credor: string
          criado_em: string
          dia_vencimento: number
          id: string
          ja_no_fluxo: boolean
          observacao: string | null
          parcela: number
          parcelas_pagas: number
          parcelas_total: number | null
          saldo_atual: number
          sistema: string
          status: string
          taxa_mensal: number
          tipo: string
          user_id: string
          valor_original: number
        }
        ComputedFields: never
        Insert: {
          cartao_id?: string | null
          cor?: string
          credor: string
          criado_em?: string
          dia_vencimento?: number
          id?: string
          ja_no_fluxo?: boolean
          observacao?: string | null
          parcela: number
          parcelas_pagas?: number
          parcelas_total?: number | null
          saldo_atual: number
          sistema?: string
          status?: string
          taxa_mensal?: number
          tipo?: string
          user_id?: string
          valor_original: number
        }
        Update: {
          cartao_id?: string | null
          cor?: string
          credor?: string
          criado_em?: string
          dia_vencimento?: number
          id?: string
          ja_no_fluxo?: boolean
          observacao?: string | null
          parcela?: number
          parcelas_pagas?: number
          parcelas_total?: number | null
          saldo_atual?: number
          sistema?: string
          status?: string
          taxa_mensal?: number
          tipo?: string
          user_id?: string
          valor_original?: number
        }
        Relationships: [
          {
            foreignKeyName: "fin_dividas_cartao_id_fkey"
            columns: ["cartao_id"]
            isOneToOne: false
            referencedRelation: "fin_cartoes"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_import_itens: {
        Row: {
          chave: string
          criado_em: string
          id: string
          importacao_id: string | null
          lancamento_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chave: string
          criado_em?: string
          id?: string
          importacao_id?: string | null
          lancamento_id?: string | null
          user_id?: string
        }
        Update: {
          chave?: string
          criado_em?: string
          id?: string
          importacao_id?: string | null
          lancamento_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fin_import_itens_importacao_id_fkey"
            columns: ["importacao_id"]
            isOneToOne: false
            referencedRelation: "fin_importacoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_import_itens_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "fin_lancamentos"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_importacoes: {
        Row: {
          arquivo: string
          banco: string | null
          cartao_id: string | null
          conta_id: string | null
          criado_em: string
          id: string
          ignoradas: number
          importadas: number
          lidas: number
          periodo_ate: string | null
          periodo_de: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          arquivo: string
          banco?: string | null
          cartao_id?: string | null
          conta_id?: string | null
          criado_em?: string
          id?: string
          ignoradas?: number
          importadas?: number
          lidas?: number
          periodo_ate?: string | null
          periodo_de?: string | null
          user_id?: string
        }
        Update: {
          arquivo?: string
          banco?: string | null
          cartao_id?: string | null
          conta_id?: string | null
          criado_em?: string
          id?: string
          ignoradas?: number
          importadas?: number
          lidas?: number
          periodo_ate?: string | null
          periodo_de?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fin_importacoes_cartao_id_fkey"
            columns: ["cartao_id"]
            isOneToOne: false
            referencedRelation: "fin_cartoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_importacoes_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "fin_contas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_importacoes_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "fin_saldos"
            referencedColumns: ["conta_id"]
          },
        ]
      }
      fin_investimentos: {
        Row: {
          arquivado: boolean
          classe: string
          conta_id: string | null
          criado_em: string
          data_aplicacao: string
          data_atualizacao: string
          id: string
          indexador: string | null
          instituicao: string
          liquidez: string
          nome: string
          observacao: string | null
          taxa: number | null
          user_id: string
          valor_aplicado: number
          valor_atual: number
          vencimento: string | null
        }
        ComputedFields: never
        Insert: {
          arquivado?: boolean
          classe: string
          conta_id?: string | null
          criado_em?: string
          data_aplicacao: string
          data_atualizacao?: string
          id?: string
          indexador?: string | null
          instituicao: string
          liquidez?: string
          nome: string
          observacao?: string | null
          taxa?: number | null
          user_id?: string
          valor_aplicado?: number
          valor_atual?: number
          vencimento?: string | null
        }
        Update: {
          arquivado?: boolean
          classe?: string
          conta_id?: string | null
          criado_em?: string
          data_aplicacao?: string
          data_atualizacao?: string
          id?: string
          indexador?: string | null
          instituicao?: string
          liquidez?: string
          nome?: string
          observacao?: string | null
          taxa?: number | null
          user_id?: string
          valor_aplicado?: number
          valor_atual?: number
          vencimento?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fin_investimentos_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "fin_contas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_investimentos_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "fin_saldos"
            referencedColumns: ["conta_id"]
          },
        ]
      }
      fin_lancamentos: {
        Row: {
          apagado_em: string | null
          cartao_id: string | null
          categoria_id: string | null
          conta_id: string | null
          criado_em: string
          data: string
          descricao: string
          id: string
          observacao: string | null
          pago: boolean
          parcela_num: number | null
          parcela_total: number | null
          recorrencia_id: string | null
          subcategoria_id: string | null
          tipo: string
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          apagado_em?: string | null
          cartao_id?: string | null
          categoria_id?: string | null
          conta_id?: string | null
          criado_em?: string
          data: string
          descricao: string
          id?: string
          observacao?: string | null
          pago?: boolean
          parcela_num?: number | null
          parcela_total?: number | null
          recorrencia_id?: string | null
          subcategoria_id?: string | null
          tipo: string
          user_id?: string
          valor: number
        }
        Update: {
          apagado_em?: string | null
          cartao_id?: string | null
          categoria_id?: string | null
          conta_id?: string | null
          criado_em?: string
          data?: string
          descricao?: string
          id?: string
          observacao?: string | null
          pago?: boolean
          parcela_num?: number | null
          parcela_total?: number | null
          recorrencia_id?: string | null
          subcategoria_id?: string | null
          tipo?: string
          user_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "fin_lancamentos_cartao_id_fkey"
            columns: ["cartao_id"]
            isOneToOne: false
            referencedRelation: "fin_cartoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_lancamentos_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "fin_categorias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_lancamentos_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "fin_contas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_lancamentos_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "fin_saldos"
            referencedColumns: ["conta_id"]
          },
          {
            foreignKeyName: "fin_lancamentos_recorrencia_fk"
            columns: ["recorrencia_id"]
            isOneToOne: false
            referencedRelation: "fin_recorrencias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_lancamentos_subcategoria_id_fkey"
            columns: ["subcategoria_id"]
            isOneToOne: false
            referencedRelation: "fin_categorias"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_metas: {
        Row: {
          conta_id: string | null
          cor: string
          criado_em: string
          icone: string | null
          id: string
          investimento_id: string | null
          nome: string
          observacao: string | null
          prazo: string | null
          prioridade: string
          status: string
          user_id: string
          valor_alvo: number
          valor_inicial: number
        }
        ComputedFields: never
        Insert: {
          conta_id?: string | null
          cor?: string
          criado_em?: string
          icone?: string | null
          id?: string
          investimento_id?: string | null
          nome: string
          observacao?: string | null
          prazo?: string | null
          prioridade?: string
          status?: string
          user_id?: string
          valor_alvo: number
          valor_inicial?: number
        }
        Update: {
          conta_id?: string | null
          cor?: string
          criado_em?: string
          icone?: string | null
          id?: string
          investimento_id?: string | null
          nome?: string
          observacao?: string | null
          prazo?: string | null
          prioridade?: string
          status?: string
          user_id?: string
          valor_alvo?: number
          valor_inicial?: number
        }
        Relationships: [
          {
            foreignKeyName: "fin_metas_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "fin_contas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_metas_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "fin_saldos"
            referencedColumns: ["conta_id"]
          },
          {
            foreignKeyName: "fin_metas_investimento_fk"
            columns: ["investimento_id"]
            isOneToOne: false
            referencedRelation: "fin_investimentos"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_orcamentos: {
        Row: {
          categoria_id: string
          criado_em: string
          id: string
          mes_ref: string | null
          modo: string
          subcategoria_id: string | null
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          categoria_id: string
          criado_em?: string
          id?: string
          mes_ref?: string | null
          modo?: string
          subcategoria_id?: string | null
          user_id?: string
          valor: number
        }
        Update: {
          categoria_id?: string
          criado_em?: string
          id?: string
          mes_ref?: string | null
          modo?: string
          subcategoria_id?: string | null
          user_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "fin_orcamentos_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "fin_categorias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_orcamentos_subcategoria_id_fkey"
            columns: ["subcategoria_id"]
            isOneToOne: false
            referencedRelation: "fin_categorias"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_ponte_envios: {
        Row: {
          acao: string
          criado_em: string
          desfeito_em: string | null
          id: string
          linha_id: string
          lote_id: string
          mes_ref: string
          tabela: string
          user_id: string
          valor_anterior: Json | null
          valor_novo: Json | null
        }
        ComputedFields: never
        Insert: {
          acao: string
          criado_em?: string
          desfeito_em?: string | null
          id?: string
          linha_id: string
          lote_id: string
          mes_ref: string
          tabela: string
          user_id?: string
          valor_anterior?: Json | null
          valor_novo?: Json | null
        }
        Update: {
          acao?: string
          criado_em?: string
          desfeito_em?: string | null
          id?: string
          linha_id?: string
          lote_id?: string
          mes_ref?: string
          tabela?: string
          user_id?: string
          valor_anterior?: Json | null
          valor_novo?: Json | null
        }
        Relationships: []
      }
      fin_recorrencias: {
        Row: {
          ativa: boolean
          cartao_id: string | null
          categoria_id: string | null
          conta_id: string | null
          criado_em: string
          descricao: string
          dia: number
          fim: string | null
          frequencia: string
          id: string
          inicio: string
          subcategoria_id: string | null
          tipo: string
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          ativa?: boolean
          cartao_id?: string | null
          categoria_id?: string | null
          conta_id?: string | null
          criado_em?: string
          descricao: string
          dia: number
          fim?: string | null
          frequencia?: string
          id?: string
          inicio: string
          subcategoria_id?: string | null
          tipo: string
          user_id?: string
          valor: number
        }
        Update: {
          ativa?: boolean
          cartao_id?: string | null
          categoria_id?: string | null
          conta_id?: string | null
          criado_em?: string
          descricao?: string
          dia?: number
          fim?: string | null
          frequencia?: string
          id?: string
          inicio?: string
          subcategoria_id?: string | null
          tipo?: string
          user_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "fin_recorrencias_cartao_id_fkey"
            columns: ["cartao_id"]
            isOneToOne: false
            referencedRelation: "fin_cartoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_recorrencias_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "fin_categorias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_recorrencias_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "fin_contas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_recorrencias_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "fin_saldos"
            referencedColumns: ["conta_id"]
          },
          {
            foreignKeyName: "fin_recorrencias_subcategoria_id_fkey"
            columns: ["subcategoria_id"]
            isOneToOne: false
            referencedRelation: "fin_categorias"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_whatsapp_contas: {
        Row: {
          ativo: boolean
          cartao_padrao_id: string | null
          codigo: string | null
          codigo_expira_em: string | null
          confirmado_em: string | null
          conta_padrao_id: string | null
          criado_em: string
          id: string
          ncash_conta_padrao_id: string | null
          telefone: string | null
          ultima_em: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          cartao_padrao_id?: string | null
          codigo?: string | null
          codigo_expira_em?: string | null
          confirmado_em?: string | null
          conta_padrao_id?: string | null
          criado_em?: string
          id?: string
          ncash_conta_padrao_id?: string | null
          telefone?: string | null
          ultima_em?: string | null
          user_id?: string
        }
        Update: {
          ativo?: boolean
          cartao_padrao_id?: string | null
          codigo?: string | null
          codigo_expira_em?: string | null
          confirmado_em?: string | null
          conta_padrao_id?: string | null
          criado_em?: string
          id?: string
          ncash_conta_padrao_id?: string | null
          telefone?: string | null
          ultima_em?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fin_whatsapp_contas_cartao_padrao_id_fkey"
            columns: ["cartao_padrao_id"]
            isOneToOne: false
            referencedRelation: "fin_cartoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_whatsapp_contas_conta_padrao_id_fkey"
            columns: ["conta_padrao_id"]
            isOneToOne: false
            referencedRelation: "fin_contas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_whatsapp_contas_conta_padrao_id_fkey"
            columns: ["conta_padrao_id"]
            isOneToOne: false
            referencedRelation: "fin_saldos"
            referencedColumns: ["conta_id"]
          },
          {
            foreignKeyName: "fin_whatsapp_contas_ncash_conta_padrao_id_fkey"
            columns: ["ncash_conta_padrao_id"]
            isOneToOne: false
            referencedRelation: "ncash_contas"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_whatsapp_mensagens: {
        Row: {
          criado_em: string
          direcao: string
          erro: string | null
          id: string
          interpretacao: Json | null
          lancamento_id: string | null
          ncash_transacao_id: string | null
          provedor: string
          provedor_msg_id: string | null
          telefone: string
          texto: string | null
          tipo: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          direcao: string
          erro?: string | null
          id?: string
          interpretacao?: Json | null
          lancamento_id?: string | null
          ncash_transacao_id?: string | null
          provedor?: string
          provedor_msg_id?: string | null
          telefone: string
          texto?: string | null
          tipo?: string
          user_id?: string | null
        }
        Update: {
          criado_em?: string
          direcao?: string
          erro?: string | null
          id?: string
          interpretacao?: Json | null
          lancamento_id?: string | null
          ncash_transacao_id?: string | null
          provedor?: string
          provedor_msg_id?: string | null
          telefone?: string
          texto?: string | null
          tipo?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fin_whatsapp_mensagens_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "fin_lancamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_whatsapp_mensagens_ncash_transacao_id_fkey"
            columns: ["ncash_transacao_id"]
            isOneToOne: false
            referencedRelation: "ncash_transacoes"
            referencedColumns: ["id"]
          },
        ]
      }
      founders: {
        Row: {
          active: boolean
          bio: string
          certs: string
          created_at: string
          display_order: number
          highlights: NonNullable<Json>
          id: string
          image_url: string | null
          linkedin_url: string | null
          name: string
          role: string
          short_bio: string
          short_name: string
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          bio?: string
          certs?: string
          created_at?: string
          display_order?: number
          highlights?: NonNullable<Json>
          id?: string
          image_url?: string | null
          linkedin_url?: string | null
          name: string
          role?: string
          short_bio?: string
          short_name: string
          slug: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          bio?: string
          certs?: string
          created_at?: string
          display_order?: number
          highlights?: NonNullable<Json>
          id?: string
          image_url?: string | null
          linkedin_url?: string | null
          name?: string
          role?: string
          short_bio?: string
          short_name?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      goals: {
        Row: {
          amount_applied: number | null
          client_id: string
          completed_at: string | null
          created_at: string
          deadline: string | null
          description: string
          id: string
          month_ref: string | null
          priority: string | null
          target_amount: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_applied?: number | null
          client_id: string
          completed_at?: string | null
          created_at?: string
          deadline?: string | null
          description: string
          id?: string
          month_ref?: string | null
          priority?: string | null
          target_amount?: number | null
          updated_at?: string
        }
        Update: {
          amount_applied?: number | null
          client_id?: string
          completed_at?: string | null
          created_at?: string
          deadline?: string | null
          description?: string
          id?: string
          month_ref?: string | null
          priority?: string | null
          target_amount?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "goals_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      health_score_leads: {
        Row: {
          created_at: string
          dividas: number | null
          email: string
          gastos: number | null
          grade: string | null
          id: string
          investe: number | null
          name: string | null
          renda: number | null
          reserva: number | null
          score: number | null
          status: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dividas?: number | null
          email: string
          gastos?: number | null
          grade?: string | null
          id?: string
          investe?: number | null
          name?: string | null
          renda?: number | null
          reserva?: number | null
          score?: number | null
          status?: string
          whatsapp?: string | null
        }
        Update: {
          created_at?: string
          dividas?: number | null
          email?: string
          gastos?: number | null
          grade?: string | null
          id?: string
          investe?: number | null
          name?: string | null
          renda?: number | null
          reserva?: number | null
          score?: number | null
          status?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      hub_avaliacoes: {
        Row: {
          comentario: string | null
          criado_em: string
          eh_teste: boolean
          email: string | null
          ferramenta: string | null
          id: string
          nome: string | null
          nota: number
          rota: string
        }
        ComputedFields: never
        Insert: {
          comentario?: string | null
          criado_em?: string
          eh_teste?: boolean
          email?: string | null
          ferramenta?: string | null
          id?: string
          nome?: string | null
          nota: number
          rota: string
        }
        Update: {
          comentario?: string | null
          criado_em?: string
          eh_teste?: boolean
          email?: string | null
          ferramenta?: string | null
          id?: string
          nome?: string | null
          nota?: number
          rota?: string
        }
        Relationships: []
      }
      hub_contas_no_suporte: {
        Row: {
          movida_em: string
          movida_por: string | null
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          movida_em?: string
          movida_por?: string | null
          usuario_id: string
        }
        Update: {
          movida_em?: string
          movida_por?: string | null
          usuario_id?: string
        }
        Relationships: []
      }
      hub_contatos: {
        Row: {
          assunto: string
          criado_em: string
          eh_teste: boolean
          email: string
          id: string
          mensagem: string
          nome: string
          pagina: string | null
          respondida_em: string | null
          situacao: string
          telefone: string | null
        }
        ComputedFields: never
        Insert: {
          assunto: string
          criado_em?: string
          eh_teste?: boolean
          email: string
          id?: string
          mensagem: string
          nome: string
          pagina?: string | null
          respondida_em?: string | null
          situacao?: string
          telefone?: string | null
        }
        Update: {
          assunto?: string
          criado_em?: string
          eh_teste?: boolean
          email?: string
          id?: string
          mensagem?: string
          nome?: string
          pagina?: string | null
          respondida_em?: string | null
          situacao?: string
          telefone?: string | null
        }
        Relationships: []
      }
      hub_eventos: {
        Row: {
          acao: string
          criado_em: string
          id: string
          modulo: string
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          acao?: string
          criado_em?: string
          id?: string
          modulo: string
          usuario_id?: string | null
        }
        Update: {
          acao?: string
          criado_em?: string
          id?: string
          modulo?: string
          usuario_id?: string | null
        }
        Relationships: []
      }
      hub_leads: {
        Row: {
          anotacao: string | null
          criado_em: string
          eh_teste: boolean
          email: string
          id: string
          nome: string | null
          origem: string | null
          payload: Json | null
          situacao: string
          telefone: string | null
          tipo: string | null
          tratado_em: string | null
          tratado_por: string | null
        }
        ComputedFields: never
        Insert: {
          anotacao?: string | null
          criado_em?: string
          eh_teste?: boolean
          email: string
          id?: string
          nome?: string | null
          origem?: string | null
          payload?: Json | null
          situacao?: string
          telefone?: string | null
          tipo?: string | null
          tratado_em?: string | null
          tratado_por?: string | null
        }
        Update: {
          anotacao?: string | null
          criado_em?: string
          eh_teste?: boolean
          email?: string
          id?: string
          nome?: string | null
          origem?: string | null
          payload?: Json | null
          situacao?: string
          telefone?: string | null
          tipo?: string | null
          tratado_em?: string | null
          tratado_por?: string | null
        }
        Relationships: []
      }
      hub_liberacoes: {
        Row: {
          acao: string
          alvo_id: string
          ate: string | null
          criado_em: string
          feito_por: string | null
          id: string
          motivo: string | null
        }
        ComputedFields: never
        Insert: {
          acao: string
          alvo_id: string
          ate?: string | null
          criado_em?: string
          feito_por?: string | null
          id?: string
          motivo?: string | null
        }
        Update: {
          acao?: string
          alvo_id?: string
          ate?: string | null
          criado_em?: string
          feito_por?: string | null
          id?: string
          motivo?: string | null
        }
        Relationships: []
      }
      hub_mensagens: {
        Row: {
          assunto: string | null
          canal: string
          corpo: string
          criado_em: string
          enviado_por: string | null
          erro: string | null
          id: string
          lead_id: string | null
          para_email: string
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          assunto?: string | null
          canal?: string
          corpo: string
          criado_em?: string
          enviado_por?: string | null
          erro?: string | null
          id?: string
          lead_id?: string | null
          para_email: string
          usuario_id?: string | null
        }
        Update: {
          assunto?: string | null
          canal?: string
          corpo?: string
          criado_em?: string
          enviado_por?: string | null
          erro?: string | null
          id?: string
          lead_id?: string | null
          para_email?: string
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hub_mensagens_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "hub_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      hub_notificacoes: {
        Row: {
          criado_em: string
          href: string | null
          id: string
          lida_em: string | null
          texto: string | null
          tipo: string
          titulo: string
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          href?: string | null
          id?: string
          lida_em?: string | null
          texto?: string | null
          tipo?: string
          titulo: string
          usuario_id?: string | null
        }
        Update: {
          criado_em?: string
          href?: string | null
          id?: string
          lida_em?: string | null
          texto?: string | null
          tipo?: string
          titulo?: string
          usuario_id?: string | null
        }
        Relationships: []
      }
      hub_profiles: {
        Row: {
          aceita_email: boolean
          apelido: string | null
          atualizado_em: string
          avatar_url: string | null
          cidade: string | null
          criado_em: string
          id: string
          nascimento: string | null
          nome: string | null
          objetivo: string | null
          plano: string
          plano_expira_em: string | null
          profissao: string | null
          role: string
          telefone: string | null
          uf: string | null
        }
        ComputedFields: never
        Insert: {
          aceita_email?: boolean
          apelido?: string | null
          atualizado_em?: string
          avatar_url?: string | null
          cidade?: string | null
          criado_em?: string
          id: string
          nascimento?: string | null
          nome?: string | null
          objetivo?: string | null
          plano?: string
          plano_expira_em?: string | null
          profissao?: string | null
          role?: string
          telefone?: string | null
          uf?: string | null
        }
        Update: {
          aceita_email?: boolean
          apelido?: string | null
          atualizado_em?: string
          avatar_url?: string | null
          cidade?: string | null
          criado_em?: string
          id?: string
          nascimento?: string | null
          nome?: string | null
          objetivo?: string | null
          plano?: string
          plano_expira_em?: string | null
          profissao?: string | null
          role?: string
          telefone?: string | null
          uf?: string | null
        }
        Relationships: []
      }
      implementation_sessions: {
        Row: {
          category: string
          client_id: string
          created_at: string
          id: string
          notes: string | null
          session_date: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          client_id: string
          created_at?: string
          id?: string
          notes?: string | null
          session_date?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          client_id?: string
          created_at?: string
          id?: string
          notes?: string | null
          session_date?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "implementation_sessions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      income: {
        Row: {
          amount: number
          client_id: string
          created_at: string
          description: string
          frequency: Database["public"]["Enums"]["income_frequency"]
          id: string
          is_primary: boolean | null
          month_ref: string | null
          stability: Database["public"]["Enums"]["income_stability"] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          client_id: string
          created_at?: string
          description: string
          frequency?: Database["public"]["Enums"]["income_frequency"]
          id?: string
          is_primary?: boolean | null
          month_ref?: string | null
          stability?: Database["public"]["Enums"]["income_stability"] | null
          updated_at?: string
        }
        Update: {
          amount?: number
          client_id?: string
          created_at?: string
          description?: string
          frequency?: Database["public"]["Enums"]["income_frequency"]
          id?: string
          is_primary?: boolean | null
          month_ref?: string | null
          stability?: Database["public"]["Enums"]["income_stability"] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "income_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      insurance: {
        Row: {
          client_id: string
          coverage_amount: number | null
          created_at: string
          id: string
          month_ref: string | null
          monthly_premium: number | null
          provider: string | null
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          coverage_amount?: number | null
          created_at?: string
          id?: string
          month_ref?: string | null
          monthly_premium?: number | null
          provider?: string | null
          type: string
          updated_at?: string
        }
        Update: {
          client_id?: string
          coverage_amount?: number | null
          created_at?: string
          id?: string
          month_ref?: string | null
          monthly_premium?: number | null
          provider?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "insurance_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      investment_recommendations: {
        Row: {
          allocation_pct: number
          client_id: string
          created_at: string
          expected_return: string | null
          id: string
          invested_amount: number | null
          liquidity: string | null
          min_investment: number | null
          priority: number
          product_name: string
          product_type: string
          rationale: string | null
          risk_level: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allocation_pct?: number
          client_id: string
          created_at?: string
          expected_return?: string | null
          id?: string
          invested_amount?: number | null
          liquidity?: string | null
          min_investment?: number | null
          priority?: number
          product_name: string
          product_type?: string
          rationale?: string | null
          risk_level?: string
          status?: string
          updated_at?: string
        }
        Update: {
          allocation_pct?: number
          client_id?: string
          created_at?: string
          expected_return?: string | null
          id?: string
          invested_amount?: number | null
          liquidity?: string | null
          min_investment?: number | null
          priority?: number
          product_name?: string
          product_type?: string
          rationale?: string | null
          risk_level?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "investment_recommendations_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      ip_allowlist: {
        Row: {
          created_at: string
          created_by: string
          id: string
          ip_address: string
          label: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          ip_address: string
          label?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          ip_address?: string
          label?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      life_lead_goals: {
        Row: {
          created_at: string
          current_value: number | null
          deadline_years: number | null
          goal_type: string
          id: string
          lead_id: string
          notes: string | null
          priority: string | null
          target_value: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_value?: number | null
          deadline_years?: number | null
          goal_type: string
          id?: string
          lead_id: string
          notes?: string | null
          priority?: string | null
          target_value?: number | null
        }
        Update: {
          created_at?: string
          current_value?: number | null
          deadline_years?: number | null
          goal_type?: string
          id?: string
          lead_id?: string
          notes?: string | null
          priority?: string | null
          target_value?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "life_lead_goals_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "life_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      life_lead_updates: {
        Row: {
          created_at: string
          created_by: string | null
          current_value: number | null
          goal_id: string | null
          id: string
          lead_id: string
          note: string
          progress_pct: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          current_value?: number | null
          goal_id?: string | null
          id?: string
          lead_id: string
          note: string
          progress_pct?: number | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          current_value?: number | null
          goal_id?: string | null
          id?: string
          lead_id?: string
          note?: string
          progress_pct?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "life_lead_updates_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "life_lead_goals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "life_lead_updates_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "life_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      life_leads: {
        Row: {
          birth_date: string | null
          created_at: string
          dependents: string | null
          email: string | null
          final_notes: string | null
          financial_feelings: string | null
          has_debts: string | null
          id: string
          invested_amount_range: string | null
          investment_types: string[] | null
          loss_reaction: string | null
          loss_tolerance_pct: number | null
          main_motivation: string[] | null
          marital_status: string | null
          monthly_income_range: string | null
          monthly_savings_range: string | null
          name: string
          past_attempts: string | null
          profession: string | null
          source: string | null
          status: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          birth_date?: string | null
          created_at?: string
          dependents?: string | null
          email?: string | null
          final_notes?: string | null
          financial_feelings?: string | null
          has_debts?: string | null
          id?: string
          invested_amount_range?: string | null
          investment_types?: string[] | null
          loss_reaction?: string | null
          loss_tolerance_pct?: number | null
          main_motivation?: string[] | null
          marital_status?: string | null
          monthly_income_range?: string | null
          monthly_savings_range?: string | null
          name: string
          past_attempts?: string | null
          profession?: string | null
          source?: string | null
          status?: string
          whatsapp?: string | null
        }
        Update: {
          birth_date?: string | null
          created_at?: string
          dependents?: string | null
          email?: string | null
          final_notes?: string | null
          financial_feelings?: string | null
          has_debts?: string | null
          id?: string
          invested_amount_range?: string | null
          investment_types?: string[] | null
          loss_reaction?: string | null
          loss_tolerance_pct?: number | null
          main_motivation?: string[] | null
          marital_status?: string | null
          monthly_income_range?: string | null
          monthly_savings_range?: string | null
          name?: string
          past_attempts?: string | null
          profession?: string | null
          source?: string | null
          status?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      lifeplan_leads: {
        Row: {
          capital_de_vida: number | null
          created_at: string
          email: string
          id: string
          idade_aposentadoria: number | null
          idade_atual: number | null
          name: string | null
          patrimonio_atual: number | null
          patrimonio_projetado: number | null
          pct_atingido: number | null
          renda_mensal: number | null
          status: string
          viavel: boolean | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          capital_de_vida?: number | null
          created_at?: string
          email: string
          id?: string
          idade_aposentadoria?: number | null
          idade_atual?: number | null
          name?: string | null
          patrimonio_atual?: number | null
          patrimonio_projetado?: number | null
          pct_atingido?: number | null
          renda_mensal?: number | null
          status?: string
          viavel?: boolean | null
          whatsapp?: string | null
        }
        Update: {
          capital_de_vida?: number | null
          created_at?: string
          email?: string
          id?: string
          idade_aposentadoria?: number | null
          idade_atual?: number | null
          name?: string | null
          patrimonio_atual?: number | null
          patrimonio_projetado?: number | null
          pct_atingido?: number | null
          renda_mensal?: number | null
          status?: string
          viavel?: boolean | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      monitoring_snapshots: {
        Row: {
          client_id: string
          created_at: string
          emergency_reserve_months: number | null
          id: string
          notes: string | null
          plan_completion_pct: number | null
          savings_rate: number | null
          snapshot_date: string
          total_assets: number | null
          total_debts: number | null
          total_expenses: number | null
          total_income: number | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          emergency_reserve_months?: number | null
          id?: string
          notes?: string | null
          plan_completion_pct?: number | null
          savings_rate?: number | null
          snapshot_date?: string
          total_assets?: number | null
          total_debts?: number | null
          total_expenses?: number | null
          total_income?: number | null
        }
        Update: {
          client_id?: string
          created_at?: string
          emergency_reserve_months?: number | null
          id?: string
          notes?: string | null
          plan_completion_pct?: number | null
          savings_rate?: number | null
          snapshot_date?: string
          total_assets?: number | null
          total_debts?: number | null
          total_expenses?: number | null
          total_income?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "monitoring_snapshots_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      monthly_closings: {
        Row: {
          action_plan_snapshot: NonNullable<Json>
          assets_snapshot: NonNullable<Json>
          client_id: string
          closed_at: string
          closed_by: string
          created_at: string
          debts_snapshot: NonNullable<Json>
          emergency_reserve_months: number | null
          expenses_snapshot: NonNullable<Json>
          goals_snapshot: NonNullable<Json>
          id: string
          income_snapshot: NonNullable<Json>
          insurance_snapshot: NonNullable<Json>
          month_ref: string
          monthly_debt_payments: number | null
          net_worth: number | null
          notes: string | null
          plan_completion_pct: number | null
          reopened_at: string | null
          reopened_by: string | null
          savings_rate: number | null
          status: string
          total_assets: number | null
          total_debts: number | null
          total_expenses: number | null
          total_income: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_plan_snapshot?: NonNullable<Json>
          assets_snapshot?: NonNullable<Json>
          client_id: string
          closed_at?: string
          closed_by: string
          created_at?: string
          debts_snapshot?: NonNullable<Json>
          emergency_reserve_months?: number | null
          expenses_snapshot?: NonNullable<Json>
          goals_snapshot?: NonNullable<Json>
          id?: string
          income_snapshot?: NonNullable<Json>
          insurance_snapshot?: NonNullable<Json>
          month_ref: string
          monthly_debt_payments?: number | null
          net_worth?: number | null
          notes?: string | null
          plan_completion_pct?: number | null
          reopened_at?: string | null
          reopened_by?: string | null
          savings_rate?: number | null
          status?: string
          total_assets?: number | null
          total_debts?: number | null
          total_expenses?: number | null
          total_income?: number | null
          updated_at?: string
        }
        Update: {
          action_plan_snapshot?: NonNullable<Json>
          assets_snapshot?: NonNullable<Json>
          client_id?: string
          closed_at?: string
          closed_by?: string
          created_at?: string
          debts_snapshot?: NonNullable<Json>
          emergency_reserve_months?: number | null
          expenses_snapshot?: NonNullable<Json>
          goals_snapshot?: NonNullable<Json>
          id?: string
          income_snapshot?: NonNullable<Json>
          insurance_snapshot?: NonNullable<Json>
          month_ref?: string
          monthly_debt_payments?: number | null
          net_worth?: number | null
          notes?: string | null
          plan_completion_pct?: number | null
          reopened_at?: string | null
          reopened_by?: string | null
          savings_rate?: number | null
          status?: string
          total_assets?: number | null
          total_debts?: number | null
          total_expenses?: number | null
          total_income?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      ncash_admin_log: {
        Row: {
          acao: string
          antes: Json | null
          autor_email: string | null
          autor_id: string | null
          depois: Json | null
          dias: number | null
          email: string
          feito_em: string
          id: number
          motivo: string | null
        }
        ComputedFields: never
        Insert: {
          acao: string
          antes?: Json | null
          autor_email?: string | null
          autor_id?: string | null
          depois?: Json | null
          dias?: number | null
          email: string
          feito_em?: string
          id?: number
          motivo?: string | null
        }
        Update: {
          acao?: string
          antes?: Json | null
          autor_email?: string | null
          autor_id?: string | null
          depois?: Json | null
          dias?: number | null
          email?: string
          feito_em?: string
          id?: number
          motivo?: string | null
        }
        Relationships: []
      }
      ncash_alertas_dispensados: {
        Row: {
          chave: string
          dispensado_em: string
          dispensado_por: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chave: string
          dispensado_em?: string
          dispensado_por?: string | null
          user_id: string
        }
        Update: {
          chave?: string
          dispensado_em?: string
          dispensado_por?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ncash_assinantes: {
        Row: {
          assinatura: string | null
          atualizado_em: string
          comprou_em: string | null
          email: string
          expira_em: string | null
          nome: string | null
          plano: string | null
          status: string
          ultima_transacao: string | null
        }
        ComputedFields: never
        Insert: {
          assinatura?: string | null
          atualizado_em?: string
          comprou_em?: string | null
          email: string
          expira_em?: string | null
          nome?: string | null
          plano?: string | null
          status?: string
          ultima_transacao?: string | null
        }
        Update: {
          assinatura?: string | null
          atualizado_em?: string
          comprou_em?: string | null
          email?: string
          expira_em?: string | null
          nome?: string | null
          plano?: string | null
          status?: string
          ultima_transacao?: string | null
        }
        Relationships: []
      }
      ncash_categorias_custom: {
        Row: {
          arquivada: boolean
          chave: string
          criado_em: string
          rotulo: string
          tipo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          arquivada?: boolean
          chave: string
          criado_em?: string
          rotulo: string
          tipo: string
          user_id?: string
        }
        Update: {
          arquivada?: boolean
          chave?: string
          criado_em?: string
          rotulo?: string
          tipo?: string
          user_id?: string
        }
        Relationships: []
      }
      ncash_contas: {
        Row: {
          ativa: boolean
          criado_em: string
          externo_id: string | null
          fecha_dia: number | null
          id: string
          instituicao: string | null
          item_id: string | null
          limite: number | null
          nome: string
          origem: string
          saldo: number | null
          saldo_em: string | null
          tipo: string
          user_id: string
          vence_dia: number | null
        }
        ComputedFields: never
        Insert: {
          ativa?: boolean
          criado_em?: string
          externo_id?: string | null
          fecha_dia?: number | null
          id?: string
          instituicao?: string | null
          item_id?: string | null
          limite?: number | null
          nome: string
          origem?: string
          saldo?: number | null
          saldo_em?: string | null
          tipo?: string
          user_id?: string
          vence_dia?: number | null
        }
        Update: {
          ativa?: boolean
          criado_em?: string
          externo_id?: string | null
          fecha_dia?: number | null
          id?: string
          instituicao?: string | null
          item_id?: string | null
          limite?: number | null
          nome?: string
          origem?: string
          saldo?: number | null
          saldo_em?: string | null
          tipo?: string
          user_id?: string
          vence_dia?: number | null
        }
        Relationships: []
      }
      ncash_contas_pagar: {
        Row: {
          ativa: boolean
          categoria: string
          conta_id: string | null
          criado_em: string
          descricao: string
          id: string
          recorrencia: string
          user_id: string
          valor: number
          vence_dia: number | null
          vence_em: string | null
        }
        ComputedFields: never
        Insert: {
          ativa?: boolean
          categoria?: string
          conta_id?: string | null
          criado_em?: string
          descricao: string
          id?: string
          recorrencia?: string
          user_id?: string
          valor: number
          vence_dia?: number | null
          vence_em?: string | null
        }
        Update: {
          ativa?: boolean
          categoria?: string
          conta_id?: string | null
          criado_em?: string
          descricao?: string
          id?: string
          recorrencia?: string
          user_id?: string
          valor?: number
          vence_dia?: number | null
          vence_em?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ncash_contas_pagar_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "ncash_contas"
            referencedColumns: ["id"]
          },
        ]
      }
      ncash_contas_pagas: {
        Row: {
          competencia: string
          conta_pagar_id: string
          criado_em: string
          id: string
          pago_em: string
          transacao_id: string | null
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          competencia: string
          conta_pagar_id: string
          criado_em?: string
          id?: string
          pago_em: string
          transacao_id?: string | null
          user_id?: string
          valor: number
        }
        Update: {
          competencia?: string
          conta_pagar_id?: string
          criado_em?: string
          id?: string
          pago_em?: string
          transacao_id?: string | null
          user_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "ncash_contas_pagas_conta_pagar_id_fkey"
            columns: ["conta_pagar_id"]
            isOneToOne: false
            referencedRelation: "ncash_contas_pagar"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ncash_contas_pagas_transacao_id_fkey"
            columns: ["transacao_id"]
            isOneToOne: false
            referencedRelation: "ncash_transacoes"
            referencedColumns: ["id"]
          },
        ]
      }
      ncash_hotmart_eventos: {
        Row: {
          email: string | null
          evento: string
          id: number
          payload: NonNullable<Json>
          recebido_em: string
          transacao: string | null
        }
        ComputedFields: never
        Insert: {
          email?: string | null
          evento: string
          id?: number
          payload: NonNullable<Json>
          recebido_em?: string
          transacao?: string | null
        }
        Update: {
          email?: string | null
          evento?: string
          id?: number
          payload?: NonNullable<Json>
          recebido_em?: string
          transacao?: string | null
        }
        Relationships: []
      }
      ncash_ia_uso: {
        Row: {
          atualizado_em: string
          contagem: number
          dia: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          contagem?: number
          dia: string
          user_id: string
        }
        Update: {
          atualizado_em?: string
          contagem?: number
          dia?: string
          user_id?: string
        }
        Relationships: []
      }
      ncash_importacoes: {
        Row: {
          arquivo: string
          conta_id: string | null
          criado_em: string
          criado_por: string | null
          desfeita_em: string | null
          formato: string
          id: string
          quantas: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          arquivo: string
          conta_id?: string | null
          criado_em?: string
          criado_por?: string | null
          desfeita_em?: string | null
          formato: string
          id?: string
          quantas?: number
          user_id?: string
        }
        Update: {
          arquivo?: string
          conta_id?: string | null
          criado_em?: string
          criado_por?: string | null
          desfeita_em?: string | null
          formato?: string
          id?: string
          quantas?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ncash_importacoes_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "ncash_contas"
            referencedColumns: ["id"]
          },
        ]
      }
      ncash_investimentos: {
        Row: {
          classe: string
          criado_em: string
          data: string
          id: string
          instituicao: string | null
          nome: string
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          classe?: string
          criado_em?: string
          data?: string
          id?: string
          instituicao?: string | null
          nome: string
          user_id?: string
          valor: number
        }
        Update: {
          classe?: string
          criado_em?: string
          data?: string
          id?: string
          instituicao?: string | null
          nome?: string
          user_id?: string
          valor?: number
        }
        Relationships: []
      }
      ncash_lembretes_email: {
        Row: {
          criado_em: string
          dia: string
          itens: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          dia: string
          itens?: number
          user_id: string
        }
        Update: {
          criado_em?: string
          dia?: string
          itens?: number
          user_id?: string
        }
        Relationships: []
      }
      ncash_lembretes_enviados: {
        Row: {
          contas: number
          criado_em: string
          dia: string
          provedor_msg_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contas?: number
          criado_em?: string
          dia: string
          provedor_msg_id?: string | null
          user_id: string
        }
        Update: {
          contas?: number
          criado_em?: string
          dia?: string
          provedor_msg_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ncash_membros: {
        Row: {
          aceito_em: string | null
          convidado_em: string
          dono_id: string
          email: string
          membro_id: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          aceito_em?: string | null
          convidado_em?: string
          dono_id: string
          email: string
          membro_id?: string | null
          status?: string
        }
        Update: {
          aceito_em?: string | null
          convidado_em?: string
          dono_id?: string
          email?: string
          membro_id?: string | null
          status?: string
        }
        Relationships: []
      }
      ncash_metas: {
        Row: {
          atualizado_em: string
          categoria: string | null
          concluida: boolean
          criado_em: string
          guardado: number
          icone: string
          id: string
          nome: string
          prazo: string | null
          user_id: string
          valor_alvo: number
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          categoria?: string | null
          concluida?: boolean
          criado_em?: string
          guardado?: number
          icone?: string
          id?: string
          nome: string
          prazo?: string | null
          user_id: string
          valor_alvo: number
        }
        Update: {
          atualizado_em?: string
          categoria?: string | null
          concluida?: boolean
          criado_em?: string
          guardado?: number
          icone?: string
          id?: string
          nome?: string
          prazo?: string | null
          user_id?: string
          valor_alvo?: number
        }
        Relationships: []
      }
      ncash_of_pedidos: {
        Row: {
          banco: string | null
          connector_id: string | null
          criado_em: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          banco?: string | null
          connector_id?: string | null
          criado_em?: string
          user_id: string
        }
        Update: {
          banco?: string | null
          connector_id?: string | null
          criado_em?: string
          user_id?: string
        }
        Relationships: []
      }
      ncash_of_sessoes: {
        Row: {
          banco: string | null
          concluido_em: string | null
          connector_id: string | null
          criado_em: string
          cs: string
          item_id: string | null
          ref: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          banco?: string | null
          concluido_em?: string | null
          connector_id?: string | null
          criado_em?: string
          cs: string
          item_id?: string | null
          ref: string
          status?: string
          user_id: string
        }
        Update: {
          banco?: string | null
          concluido_em?: string | null
          connector_id?: string | null
          criado_em?: string
          cs?: string
          item_id?: string | null
          ref?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      ncash_orcamentos: {
        Row: {
          categoria: string
          limite: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          categoria: string
          limite: number
          user_id?: string
        }
        Update: {
          categoria?: string
          limite?: number
          user_id?: string
        }
        Relationships: []
      }
      ncash_receber: {
        Row: {
          arquivado: boolean
          categoria: string
          criado_em: string
          descricao: string
          id: string
          origem: string
          pessoa: string
          telefone: string | null
          user_id: string
          valor: number
          vence_em: string | null
        }
        ComputedFields: never
        Insert: {
          arquivado?: boolean
          categoria?: string
          criado_em?: string
          descricao?: string
          id?: string
          origem?: string
          pessoa: string
          telefone?: string | null
          user_id?: string
          valor: number
          vence_em?: string | null
        }
        Update: {
          arquivado?: boolean
          categoria?: string
          criado_em?: string
          descricao?: string
          id?: string
          origem?: string
          pessoa?: string
          telefone?: string | null
          user_id?: string
          valor?: number
          vence_em?: string | null
        }
        Relationships: []
      }
      ncash_receber_baixas: {
        Row: {
          criado_em: string
          id: string
          receber_id: string
          recebido_em: string
          transacao_id: string | null
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          id?: string
          receber_id: string
          recebido_em: string
          transacao_id?: string | null
          user_id?: string
          valor: number
        }
        Update: {
          criado_em?: string
          id?: string
          receber_id?: string
          recebido_em?: string
          transacao_id?: string | null
          user_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "ncash_receber_baixas_receber_id_fkey"
            columns: ["receber_id"]
            isOneToOne: false
            referencedRelation: "ncash_receber"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ncash_receber_baixas_transacao_id_fkey"
            columns: ["transacao_id"]
            isOneToOne: false
            referencedRelation: "ncash_transacoes"
            referencedColumns: ["id"]
          },
        ]
      }
      ncash_telegram: {
        Row: {
          chat_id: string | null
          codigo: string | null
          codigo_expira_em: string | null
          confirmado_em: string | null
          criado_em: string
          lembretes: boolean
          ncash_conta_padrao_id: string | null
          nome_telegram: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chat_id?: string | null
          codigo?: string | null
          codigo_expira_em?: string | null
          confirmado_em?: string | null
          criado_em?: string
          lembretes?: boolean
          ncash_conta_padrao_id?: string | null
          nome_telegram?: string | null
          user_id: string
        }
        Update: {
          chat_id?: string | null
          codigo?: string | null
          codigo_expira_em?: string | null
          confirmado_em?: string | null
          criado_em?: string
          lembretes?: boolean
          ncash_conta_padrao_id?: string | null
          nome_telegram?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ncash_telegram_ncash_conta_padrao_id_fkey"
            columns: ["ncash_conta_padrao_id"]
            isOneToOne: false
            referencedRelation: "ncash_contas"
            referencedColumns: ["id"]
          },
        ]
      }
      ncash_transacoes: {
        Row: {
          categoria: string
          compra_id: string | null
          conta_id: string | null
          criado_em: string
          data: string
          descricao: string
          externo_id: string | null
          id: string
          importacao_id: string | null
          observacao: string | null
          origem: string
          parcela: number | null
          parcelas: number | null
          tipo: string
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          categoria?: string
          compra_id?: string | null
          conta_id?: string | null
          criado_em?: string
          data: string
          descricao: string
          externo_id?: string | null
          id?: string
          importacao_id?: string | null
          observacao?: string | null
          origem?: string
          parcela?: number | null
          parcelas?: number | null
          tipo: string
          user_id?: string
          valor: number
        }
        Update: {
          categoria?: string
          compra_id?: string | null
          conta_id?: string | null
          criado_em?: string
          data?: string
          descricao?: string
          externo_id?: string | null
          id?: string
          importacao_id?: string | null
          observacao?: string | null
          origem?: string
          parcela?: number | null
          parcelas?: number | null
          tipo?: string
          user_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "ncash_transacoes_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "ncash_contas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ncash_transacoes_importacao_id_fkey"
            columns: ["importacao_id"]
            isOneToOne: false
            referencedRelation: "ncash_importacoes"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_lead_replies: {
        Row: {
          created_at: string
          email_status: string
          error_message: string | null
          id: string
          lead_id: string
          message: string
          replied_by_email: string | null
          replied_by_user_id: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_status?: string
          error_message?: string | null
          id?: string
          lead_id: string
          message: string
          replied_by_email?: string | null
          replied_by_user_id: string
          subject: string
        }
        Update: {
          created_at?: string
          email_status?: string
          error_message?: string | null
          id?: string
          lead_id?: string
          message?: string
          replied_by_email?: string | null
          replied_by_user_id?: string
          subject?: string
        }
        Relationships: [
          {
            foreignKeyName: "newsletter_lead_replies_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "newsletter_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_leads: {
        Row: {
          created_at: string
          email: string
          id: string
          ip_address: string | null
          last_replied_at: string | null
          name: string | null
          notes: string | null
          reply_count: number
          source: string
          status: string
          updated_at: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          ip_address?: string | null
          last_replied_at?: string | null
          name?: string | null
          notes?: string | null
          reply_count?: number
          source?: string
          status?: string
          updated_at?: string
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          ip_address?: string | null
          last_replied_at?: string | null
          name?: string | null
          notes?: string | null
          reply_count?: number
          source?: string
          status?: string
          updated_at?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          link: string | null
          payload: Json | null
          read_at: string | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          payload?: Json | null
          read_at?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          payload?: Json | null
          read_at?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      org_aportes: {
        Row: {
          criado_em: string
          data: string
          id: string
          lancamento_id: string | null
          meta_id: string
          observacao: string | null
          tipo: string
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          data: string
          id?: string
          lancamento_id?: string | null
          meta_id: string
          observacao?: string | null
          tipo?: string
          user_id?: string
          valor: number
        }
        Update: {
          criado_em?: string
          data?: string
          id?: string
          lancamento_id?: string | null
          meta_id?: string
          observacao?: string | null
          tipo?: string
          user_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "org_aportes_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "org_lancamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "org_aportes_meta_id_fkey"
            columns: ["meta_id"]
            isOneToOne: false
            referencedRelation: "org_metas"
            referencedColumns: ["id"]
          },
        ]
      }
      org_cartoes: {
        Row: {
          arquivado: boolean
          conta_pagamento_id: string | null
          cor: string
          criado_em: string
          dia_fechamento: number
          dia_vencimento: number
          id: string
          limite: number | null
          nome: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          arquivado?: boolean
          conta_pagamento_id?: string | null
          cor?: string
          criado_em?: string
          dia_fechamento?: number
          dia_vencimento?: number
          id?: string
          limite?: number | null
          nome: string
          user_id: string
        }
        Update: {
          arquivado?: boolean
          conta_pagamento_id?: string | null
          cor?: string
          criado_em?: string
          dia_fechamento?: number
          dia_vencimento?: number
          id?: string
          limite?: number | null
          nome?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_cartoes_conta_pagamento_id_fkey"
            columns: ["conta_pagamento_id"]
            isOneToOne: false
            referencedRelation: "org_contas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "org_cartoes_conta_pagamento_id_fkey"
            columns: ["conta_pagamento_id"]
            isOneToOne: false
            referencedRelation: "org_saldos"
            referencedColumns: ["conta_id"]
          },
        ]
      }
      org_categorias: {
        Row: {
          arquivada: boolean
          cor: string
          criado_em: string
          grupo: string | null
          id: string
          nome: string
          tipo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          arquivada?: boolean
          cor?: string
          criado_em?: string
          grupo?: string | null
          id?: string
          nome: string
          tipo: string
          user_id: string
        }
        Update: {
          arquivada?: boolean
          cor?: string
          criado_em?: string
          grupo?: string | null
          id?: string
          nome?: string
          tipo?: string
          user_id?: string
        }
        Relationships: []
      }
      org_contas: {
        Row: {
          arquivada: boolean
          cor: string
          criado_em: string
          id: string
          nome: string
          saldo_inicial: number
          tipo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          arquivada?: boolean
          cor?: string
          criado_em?: string
          id?: string
          nome: string
          saldo_inicial?: number
          tipo?: string
          user_id: string
        }
        Update: {
          arquivada?: boolean
          cor?: string
          criado_em?: string
          id?: string
          nome?: string
          saldo_inicial?: number
          tipo?: string
          user_id?: string
        }
        Relationships: []
      }
      org_investimentos: {
        Row: {
          arquivado: boolean
          classe: string
          conta_id: string | null
          criado_em: string
          data_aplicacao: string
          data_atualizacao: string
          id: string
          indexador: string | null
          instituicao: string
          liquidez: string
          nome: string
          observacao: string | null
          taxa: number | null
          user_id: string
          valor_aplicado: number
          valor_atual: number
          vencimento: string | null
        }
        ComputedFields: never
        Insert: {
          arquivado?: boolean
          classe: string
          conta_id?: string | null
          criado_em?: string
          data_aplicacao: string
          data_atualizacao?: string
          id?: string
          indexador?: string | null
          instituicao: string
          liquidez?: string
          nome: string
          observacao?: string | null
          taxa?: number | null
          user_id?: string
          valor_aplicado?: number
          valor_atual?: number
          vencimento?: string | null
        }
        Update: {
          arquivado?: boolean
          classe?: string
          conta_id?: string | null
          criado_em?: string
          data_aplicacao?: string
          data_atualizacao?: string
          id?: string
          indexador?: string | null
          instituicao?: string
          liquidez?: string
          nome?: string
          observacao?: string | null
          taxa?: number | null
          user_id?: string
          valor_aplicado?: number
          valor_atual?: number
          vencimento?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "org_investimentos_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "org_contas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "org_investimentos_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "org_saldos"
            referencedColumns: ["conta_id"]
          },
        ]
      }
      org_lancamentos: {
        Row: {
          cartao_id: string | null
          categoria_id: string | null
          conta_id: string | null
          criado_em: string
          data: string
          descricao: string
          id: string
          observacao: string | null
          pago: boolean
          parcela_num: number | null
          parcela_total: number | null
          recorrencia_id: string | null
          tipo: string
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          cartao_id?: string | null
          categoria_id?: string | null
          conta_id?: string | null
          criado_em?: string
          data: string
          descricao: string
          id?: string
          observacao?: string | null
          pago?: boolean
          parcela_num?: number | null
          parcela_total?: number | null
          recorrencia_id?: string | null
          tipo: string
          user_id: string
          valor: number
        }
        Update: {
          cartao_id?: string | null
          categoria_id?: string | null
          conta_id?: string | null
          criado_em?: string
          data?: string
          descricao?: string
          id?: string
          observacao?: string | null
          pago?: boolean
          parcela_num?: number | null
          parcela_total?: number | null
          recorrencia_id?: string | null
          tipo?: string
          user_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "org_lancamentos_cartao_id_fkey"
            columns: ["cartao_id"]
            isOneToOne: false
            referencedRelation: "org_cartoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "org_lancamentos_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "org_categorias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "org_lancamentos_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "org_contas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "org_lancamentos_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "org_saldos"
            referencedColumns: ["conta_id"]
          },
          {
            foreignKeyName: "org_lancamentos_recorrencia_fk"
            columns: ["recorrencia_id"]
            isOneToOne: false
            referencedRelation: "org_recorrencias"
            referencedColumns: ["id"]
          },
        ]
      }
      org_metas: {
        Row: {
          conta_id: string | null
          cor: string
          criado_em: string
          icone: string | null
          id: string
          investimento_id: string | null
          nome: string
          observacao: string | null
          prazo: string | null
          prioridade: string
          status: string
          user_id: string
          valor_alvo: number
          valor_inicial: number
        }
        ComputedFields: never
        Insert: {
          conta_id?: string | null
          cor?: string
          criado_em?: string
          icone?: string | null
          id?: string
          investimento_id?: string | null
          nome: string
          observacao?: string | null
          prazo?: string | null
          prioridade?: string
          status?: string
          user_id?: string
          valor_alvo: number
          valor_inicial?: number
        }
        Update: {
          conta_id?: string | null
          cor?: string
          criado_em?: string
          icone?: string | null
          id?: string
          investimento_id?: string | null
          nome?: string
          observacao?: string | null
          prazo?: string | null
          prioridade?: string
          status?: string
          user_id?: string
          valor_alvo?: number
          valor_inicial?: number
        }
        Relationships: [
          {
            foreignKeyName: "org_metas_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "org_contas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "org_metas_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "org_saldos"
            referencedColumns: ["conta_id"]
          },
        ]
      }
      org_orcamentos: {
        Row: {
          categoria_id: string
          criado_em: string
          id: string
          mes_ref: string
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          categoria_id: string
          criado_em?: string
          id?: string
          mes_ref: string
          user_id: string
          valor: number
        }
        Update: {
          categoria_id?: string
          criado_em?: string
          id?: string
          mes_ref?: string
          user_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "org_orcamentos_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "org_categorias"
            referencedColumns: ["id"]
          },
        ]
      }
      org_recorrencias: {
        Row: {
          ativa: boolean
          cartao_id: string | null
          categoria_id: string | null
          conta_id: string | null
          criado_em: string
          descricao: string
          dia: number
          fim: string | null
          frequencia: string
          id: string
          inicio: string
          tipo: string
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          ativa?: boolean
          cartao_id?: string | null
          categoria_id?: string | null
          conta_id?: string | null
          criado_em?: string
          descricao: string
          dia: number
          fim?: string | null
          frequencia?: string
          id?: string
          inicio: string
          tipo: string
          user_id: string
          valor: number
        }
        Update: {
          ativa?: boolean
          cartao_id?: string | null
          categoria_id?: string | null
          conta_id?: string | null
          criado_em?: string
          descricao?: string
          dia?: number
          fim?: string | null
          frequencia?: string
          id?: string
          inicio?: string
          tipo?: string
          user_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "org_recorrencias_cartao_id_fkey"
            columns: ["cartao_id"]
            isOneToOne: false
            referencedRelation: "org_cartoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "org_recorrencias_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "org_categorias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "org_recorrencias_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "org_contas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "org_recorrencias_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "org_saldos"
            referencedColumns: ["conta_id"]
          },
        ]
      }
      org_whatsapp_contas: {
        Row: {
          ativo: boolean
          cartao_padrao_id: string | null
          codigo: string | null
          codigo_expira_em: string | null
          confirmado_em: string | null
          conta_padrao_id: string | null
          criado_em: string
          id: string
          telefone: string | null
          ultima_em: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          cartao_padrao_id?: string | null
          codigo?: string | null
          codigo_expira_em?: string | null
          confirmado_em?: string | null
          conta_padrao_id?: string | null
          criado_em?: string
          id?: string
          telefone?: string | null
          ultima_em?: string | null
          user_id?: string
        }
        Update: {
          ativo?: boolean
          cartao_padrao_id?: string | null
          codigo?: string | null
          codigo_expira_em?: string | null
          confirmado_em?: string | null
          conta_padrao_id?: string | null
          criado_em?: string
          id?: string
          telefone?: string | null
          ultima_em?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_whatsapp_contas_cartao_padrao_id_fkey"
            columns: ["cartao_padrao_id"]
            isOneToOne: false
            referencedRelation: "org_cartoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "org_whatsapp_contas_conta_padrao_id_fkey"
            columns: ["conta_padrao_id"]
            isOneToOne: false
            referencedRelation: "org_contas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "org_whatsapp_contas_conta_padrao_id_fkey"
            columns: ["conta_padrao_id"]
            isOneToOne: false
            referencedRelation: "org_saldos"
            referencedColumns: ["conta_id"]
          },
        ]
      }
      org_whatsapp_mensagens: {
        Row: {
          criado_em: string
          direcao: string
          erro: string | null
          id: string
          interpretacao: Json | null
          lancamento_id: string | null
          provedor: string
          provedor_msg_id: string | null
          telefone: string
          texto: string | null
          tipo: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          direcao: string
          erro?: string | null
          id?: string
          interpretacao?: Json | null
          lancamento_id?: string | null
          provedor?: string
          provedor_msg_id?: string | null
          telefone: string
          texto?: string | null
          tipo?: string
          user_id?: string | null
        }
        Update: {
          criado_em?: string
          direcao?: string
          erro?: string | null
          id?: string
          interpretacao?: Json | null
          lancamento_id?: string | null
          provedor?: string
          provedor_msg_id?: string | null
          telefone?: string
          texto?: string | null
          tipo?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "org_whatsapp_mensagens_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "org_lancamentos"
            referencedColumns: ["id"]
          },
        ]
      }
      parecer_metas: {
        Row: {
          ai_suggestion: string | null
          client_id: string
          completed_at: string | null
          created_at: string
          current_value: number | null
          id: string
          meta_text: string | null
          meta_valor: number | null
          prazo: string | null
          source_id: string
          source_label: string
          source_table: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_suggestion?: string | null
          client_id: string
          completed_at?: string | null
          created_at?: string
          current_value?: number | null
          id?: string
          meta_text?: string | null
          meta_valor?: number | null
          prazo?: string | null
          source_id: string
          source_label: string
          source_table: string
          updated_at?: string
        }
        Update: {
          ai_suggestion?: string | null
          client_id?: string
          completed_at?: string | null
          created_at?: string
          current_value?: number | null
          id?: string
          meta_text?: string | null
          meta_valor?: number | null
          prazo?: string | null
          source_id?: string
          source_label?: string
          source_table?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "parecer_metas_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      pdf_lead_messages: {
        Row: {
          body_html: string | null
          body_text: string
          created_at: string
          direction: string
          email_status: string
          error_message: string | null
          has_attachment_pdf: boolean
          id: string
          lead_id: string
          metadata: Json | null
          recipient_email: string | null
          resend_message_id: string | null
          sender_email: string | null
          sender_user_id: string | null
          subject: string
        }
        ComputedFields: never
        Insert: {
          body_html?: string | null
          body_text: string
          created_at?: string
          direction: string
          email_status?: string
          error_message?: string | null
          has_attachment_pdf?: boolean
          id?: string
          lead_id: string
          metadata?: Json | null
          recipient_email?: string | null
          resend_message_id?: string | null
          sender_email?: string | null
          sender_user_id?: string | null
          subject: string
        }
        Update: {
          body_html?: string | null
          body_text?: string
          created_at?: string
          direction?: string
          email_status?: string
          error_message?: string | null
          has_attachment_pdf?: boolean
          id?: string
          lead_id?: string
          metadata?: Json | null
          recipient_email?: string | null
          resend_message_id?: string | null
          sender_email?: string | null
          sender_user_id?: string | null
          subject?: string
        }
        Relationships: [
          {
            foreignKeyName: "pdf_lead_messages_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "pdf_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      pdf_leads: {
        Row: {
          created_at: string
          email: string
          id: string
          inbound_count: number
          ip_address: string | null
          last_inbound_at: string | null
          last_message_at: string | null
          last_replied_at: string | null
          message_count: number
          name: string | null
          notes: string | null
          pdf_filename: string | null
          pdf_url: string | null
          phone: string | null
          reply_count: number
          simulation_snapshot: Json | null
          source: string
          status: string
          updated_at: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          inbound_count?: number
          ip_address?: string | null
          last_inbound_at?: string | null
          last_message_at?: string | null
          last_replied_at?: string | null
          message_count?: number
          name?: string | null
          notes?: string | null
          pdf_filename?: string | null
          pdf_url?: string | null
          phone?: string | null
          reply_count?: number
          simulation_snapshot?: Json | null
          source?: string
          status?: string
          updated_at?: string
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          inbound_count?: number
          ip_address?: string | null
          last_inbound_at?: string | null
          last_message_at?: string | null
          last_replied_at?: string | null
          message_count?: number
          name?: string | null
          notes?: string | null
          pdf_filename?: string | null
          pdf_url?: string | null
          phone?: string | null
          reply_count?: number
          simulation_snapshot?: Json | null
          source?: string
          status?: string
          updated_at?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      profile_leads: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string | null
          perfil: string | null
          score: number | null
          status: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          name?: string | null
          perfil?: string | null
          score?: number | null
          status?: string
          whatsapp?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string | null
          perfil?: string | null
          score?: number | null
          status?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          privacy_accepted_at: string | null
          privacy_version: string | null
          terms_accepted_at: string | null
          terms_version: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          privacy_accepted_at?: string | null
          privacy_version?: string | null
          terms_accepted_at?: string | null
          terms_version?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          privacy_accepted_at?: string | null
          privacy_version?: string | null
          terms_accepted_at?: string | null
          terms_version?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      retirement_leads: {
        Row: {
          aporte_mensal: number | null
          created_at: string
          email: string
          fire_number: number | null
          id: string
          idade_aposentadoria: number | null
          idade_atual: number | null
          idade_independencia: number | null
          name: string | null
          patrimonio_atual: number | null
          patrimonio_projetado: number | null
          renda_desejada: number | null
          rentabilidade_real: number | null
          status: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          aporte_mensal?: number | null
          created_at?: string
          email: string
          fire_number?: number | null
          id?: string
          idade_aposentadoria?: number | null
          idade_atual?: number | null
          idade_independencia?: number | null
          name?: string | null
          patrimonio_atual?: number | null
          patrimonio_projetado?: number | null
          renda_desejada?: number | null
          rentabilidade_real?: number | null
          status?: string
          whatsapp?: string | null
        }
        Update: {
          aporte_mensal?: number | null
          created_at?: string
          email?: string
          fire_number?: number | null
          id?: string
          idade_aposentadoria?: number | null
          idade_atual?: number | null
          idade_independencia?: number | null
          name?: string | null
          patrimonio_atual?: number | null
          patrimonio_projetado?: number | null
          renda_desejada?: number | null
          rentabilidade_real?: number | null
          status?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      revisoes: {
        Row: {
          atualizada_em: string
          autor_id: string
          client_id: string
          criada_em: string
          enviada_em: string | null
          id: string
          periodo_ref: string
          status: string
          texto: string
        }
        ComputedFields: never
        Insert: {
          atualizada_em?: string
          autor_id: string
          client_id: string
          criada_em?: string
          enviada_em?: string | null
          id?: string
          periodo_ref: string
          status?: string
          texto?: string
        }
        Update: {
          atualizada_em?: string
          autor_id?: string
          client_id?: string
          criada_em?: string
          enviada_em?: string | null
          id?: string
          periodo_ref?: string
          status?: string
          texto?: string
        }
        Relationships: [
          {
            foreignKeyName: "revisoes_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      security_alerts: {
        Row: {
          category: string
          created_at: string
          description: string | null
          id: string
          ip_address: string | null
          metadata: Json | null
          resolved: boolean
          resolved_at: string | null
          resolved_by: string | null
          severity: string
          title: string
          user_agent: string | null
          user_email: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          description?: string | null
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          resolved?: boolean
          resolved_at?: string | null
          resolved_by?: string | null
          severity: string
          title: string
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          resolved?: boolean
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: string
          title?: string
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      simulator_leads: {
        Row: {
          aporte_mensal: number | null
          created_at: string
          email: string
          id: string
          name: string | null
          pct_cdi: number | null
          prazo_meses: number | null
          resultado_liquido: number | null
          status: string
          tipo_principal: string | null
          valor_inicial: number | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          aporte_mensal?: number | null
          created_at?: string
          email: string
          id?: string
          name?: string | null
          pct_cdi?: number | null
          prazo_meses?: number | null
          resultado_liquido?: number | null
          status?: string
          tipo_principal?: string | null
          valor_inicial?: number | null
          whatsapp?: string | null
        }
        Update: {
          aporte_mensal?: number | null
          created_at?: string
          email?: string
          id?: string
          name?: string | null
          pct_cdi?: number | null
          prazo_meses?: number | null
          resultado_liquido?: number | null
          status?: string
          tipo_principal?: string | null
          valor_inicial?: number | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      super_admin_actions: {
        Row: {
          action: string
          actor_email: string | null
          actor_user_id: string
          created_at: string
          id: string
          ip_address: string | null
          metadata: Json | null
          reason: string | null
          target_email: string | null
          target_id: string | null
          target_type: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_user_id: string
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          reason?: string | null
          target_email?: string | null
          target_id?: string | null
          target_type?: string | null
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_user_id?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          reason?: string | null
          target_email?: string | null
          target_id?: string | null
          target_type?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      system_backups: {
        Row: {
          completed_at: string | null
          created_at: string
          error_message: string | null
          expires_at: string | null
          file_size_bytes: number | null
          file_url: string | null
          format: string
          id: string
          requested_by: string
          scope: string
          status: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          error_message?: string | null
          expires_at?: string | null
          file_size_bytes?: number | null
          file_url?: string | null
          format?: string
          id?: string
          requested_by: string
          scope: string
          status?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          error_message?: string | null
          expires_at?: string | null
          file_size_bytes?: number | null
          file_url?: string | null
          format?: string
          id?: string
          requested_by?: string
          scope?: string
          status?: string
        }
        Relationships: []
      }
      tool_states: {
        Row: {
          chave: string
          dados: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chave: string
          dados: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          chave?: string
          dados?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vidaplan_atendimento: {
        Row: {
          cliente_id: string
          consultor_id: string
          notas: string | null
          recomendacao: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          consultor_id: string
          notas?: string | null
          recomendacao?: string | null
          updated_at?: string
        }
        Update: {
          cliente_id?: string
          consultor_id?: string
          notas?: string | null
          recomendacao?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      vidaplan_clientes: {
        Row: {
          consultor_id: string
          data: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          consultor_id: string
          data?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          consultor_id?: string
          data?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      vidaplan_consultores: {
        Row: {
          codigo: string
          consultor_id: string
          empresa: string | null
          logo: string | null
          logo_ratio: number | null
          nome: string | null
          plano_status: string
          sistema: string | null
          trial_until: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          codigo: string
          consultor_id: string
          empresa?: string | null
          logo?: string | null
          logo_ratio?: number | null
          nome?: string | null
          plano_status?: string
          sistema?: string | null
          trial_until?: string | null
          updated_at?: string
        }
        Update: {
          codigo?: string
          consultor_id?: string
          empresa?: string | null
          logo?: string | null
          logo_ratio?: number | null
          nome?: string | null
          plano_status?: string
          sistema?: string | null
          trial_until?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      vidaplan_open_finance: {
        Row: {
          connector_name: string | null
          created_at: string
          item_id: string
          status: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          connector_name?: string | null
          created_at?: string
          item_id: string
          status?: string | null
          user_id: string
        }
        Update: {
          connector_name?: string | null
          created_at?: string
          item_id?: string
          status?: string | null
          user_id?: string
        }
        Relationships: []
      }
      vidaplan_plans: {
        Row: {
          data: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          data?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          data?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      vidaplan_subscriptions: {
        Row: {
          plano: string
          status: string
          trial_until: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          plano?: string
          status?: string
          trial_until?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          plano?: string
          status?: string
          trial_until?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      vidaplan_vinculos: {
        Row: {
          cliente_id: string
          cliente_nome: string | null
          consultor_id: string
          snapshot: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          cliente_nome?: string | null
          consultor_id: string
          snapshot?: Json | null
          updated_at?: string
        }
        Update: {
          cliente_id?: string
          cliente_nome?: string | null
          consultor_id?: string
          snapshot?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      fin_saldos: {
        Row: {
          conta_id: string | null
          nome: string | null
          saldo: number | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      org_saldos: {
        Row: {
          conta_id: string | null
          nome: string | null
          saldo: number | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_do_cliente: { Args: { p_client_id: string }; Returns: string }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      fin_historico_categoria: {
        Args: { p_meses?: number }
        Returns: {
          categoria_id: string
          maximo: number
          media: number
          meses: number
          minimo: number
          subcategoria_id: string
        }[]
      }
      fin_lixeira: {
        Args: Record<PropertyKey, never>
        Returns: {
          apagado_em: string | null
          cartao_id: string | null
          categoria_id: string | null
          conta_id: string | null
          criado_em: string
          data: string
          descricao: string
          id: string
          observacao: string | null
          pago: boolean
          parcela_num: number | null
          parcela_total: number | null
          recorrencia_id: string | null
          subcategoria_id: string | null
          tipo: string
          user_id: string
          valor: number
        }[]
        SetofOptions: {
          from: "*"
          to: "fin_lancamentos"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      fin_lixeira_apagar: { Args: { p_id: string }; Returns: undefined }
      fin_lixeira_esvaziar: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      fin_lixeira_expurgar: { Args: { p_dias?: number }; Returns: number }
      fin_lixeira_mandar: { Args: { p_id: string }; Returns: undefined }
      fin_lixeira_restaurar: { Args: { p_id: string }; Returns: undefined }
      fin_semear_categorias: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      fin_whatsapp_gerar_codigo: {
        Args: Record<PropertyKey, never>
        Returns: {
          codigo: string
          expira_em: string
        }[]
      }
      fin_whatsapp_limpar_pendentes: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      get_active_broadcasts: {
        Args: { _role: string }
        Returns: {
          active: boolean
          created_at: string
          created_by: string
          expires_at: string | null
          id: string
          link_label: string | null
          link_url: string | null
          message: string
          severity: string
          target_roles: string[] | null
        }[]
        SetofOptions: {
          from: "*"
          to: "broadcast_messages"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      hub_apagar_contas_demo: {
        Args: { p_mais_velhas_que?: string }
        Returns: number
      }
      hub_assinantes: {
        Args: Record<PropertyKey, never>
        Returns: {
          criado_em: string
          email: string
          estado: string
          id: string
          nome: string
          papel: string
          plano: string
          plano_expira_em: string
          trial_until: string
        }[]
      }
      hub_cliente_papel: {
        Args: { p_id: string; p_papel: string }
        Returns: undefined
      }
      hub_cliente_salvar: {
        Args: {
          p_aceita_email: boolean
          p_cidade: string
          p_id: string
          p_nome: string
          p_objetivo: string
          p_profissao: string
          p_telefone: string
          p_uf: string
        }
        Returns: undefined
      }
      hub_clientes: {
        Args: Record<PropertyKey, never>
        Returns: {
          aceita_email: boolean
          cidade: string
          criado_em: string
          email: string
          id: string
          leads: number
          mensagens: number
          nome: string
          objetivo: string
          papel: string
          profissao: string
          telefone: string
          uf: string
          ultimo_acesso: string
          ultimo_lancamento: string
        }[]
      }
      hub_contas_suporte: {
        Args: Record<PropertyKey, never>
        Returns: {
          criado_em: string
          email: string
          id: string
          movida: boolean
          nome: string
          papel: string
          ultimo_acesso: string
        }[]
      }
      hub_definir_acesso: {
        Args: { p_alvo: string; p_meses: number; p_motivo?: string }
        Returns: undefined
      }
      hub_eh_demo: { Args: { p_email: string }; Returns: boolean }
      hub_eh_equipe: { Args: { p_usuario: string }; Returns: boolean }
      hub_eh_interno: { Args: { p_email: string }; Returns: boolean }
      hub_iscas: {
        Args: { p_dias?: number }
        Returns: {
          caminho: string
          leads: number
          ultimo: string
          visitantes: number
          visitas: number
        }[]
      }
      hub_lead_apagar: { Args: { p_id: string }; Returns: undefined }
      hub_lead_editar: {
        Args: {
          p_email: string
          p_id: string
          p_nome: string
          p_telefone: string
        }
        Returns: undefined
      }
      hub_lead_eh_teste: {
        Args: { p_email: string; p_nome: string }
        Returns: boolean
      }
      hub_lead_marcar: {
        Args: { p_anotacao?: string; p_id: string; p_situacao: string }
        Returns: undefined
      }
      hub_leads_painel: {
        Args: { p_dias?: number; p_limite?: number }
        Returns: {
          anotacao: string
          criado_em: string
          email: string
          id: string
          nome: string
          origem: string
          payload: Json
          situacao: string
          telefone: string
          tipo: string
          tratado_em: string
          virou_conta: boolean
        }[]
      }
      hub_leads_suporte: {
        Args: { p_limite?: number }
        Returns: {
          criado_em: string
          email: string
          id: string
          nome: string
          origem: string
          payload: Json
          telefone: string
          tipo: string
        }[]
      }
      hub_linha_do_tempo: {
        Args: { p_dias?: number }
        Returns: {
          cadastros: number
          dia: string
          leads: number
        }[]
      }
      hub_mensagem_registrar: {
        Args: {
          p_assunto?: string
          p_canal?: string
          p_corpo: string
          p_erro?: string
          p_lead_id?: string
          p_para_email: string
          p_usuario_id?: string
        }
        Returns: string
      }
      hub_mensagens_de: {
        Args: { p_email: string }
        Returns: {
          assunto: string
          canal: string
          corpo: string
          criado_em: string
          enviado_por: string
          erro: string
          id: string
        }[]
      }
      hub_mover_para_suporte: {
        Args: { p_usuario: string }
        Returns: undefined
      }
      hub_papel: { Args: Record<PropertyKey, never>; Returns: string }
      hub_registrar_visita: { Args: { p_modulo: string }; Returns: undefined }
      hub_saude: {
        Args: { p_dias?: number }
        Returns: {
          ativos_7d: number
          cadastros: number
          cadastros_antes: number
          contas_fincash: number
          leads: number
          leads_antes: number
          leads_convertidos: number
          por_tratar: number
          sumidos_30d: number
        }[]
      }
      hub_uso_por_modulo: {
        Args: { p_dias?: number }
        Returns: {
          eventos: number
          modulo: string
          pessoas: number
          ultimo: string
        }[]
      }
      hub_voltar_para_clientes: {
        Args: { p_usuario: string }
        Returns: undefined
      }
      is_ip_allowed: {
        Args: { _ip: string; _user_id: string }
        Returns: boolean
      }
      is_super_admin: { Args: { _user_id: string }; Returns: boolean }
      is_user_banned: { Args: { _user_id: string }; Returns: boolean }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      ncash_aceitar_convite: { Args: { p_dono: string }; Returns: boolean }
      ncash_admin_acao: {
        Args: {
          p_acao: string
          p_dias?: number
          p_email: string
          p_motivo?: string
          p_plano?: string
        }
        Returns: Json
      }
      ncash_convites_para_mim: {
        Args: Record<PropertyKey, never>
        Returns: {
          aceito_em: string
          convidado_em: string
          dono_id: string
          dono_nome: string
          status: string
        }[]
      }
      ncash_dono_atual: { Args: Record<PropertyKey, never>; Returns: string }
      ncash_ia_consumir: {
        Args: { p_cota: number }
        Returns: {
          permitido: boolean
          usadas: number
        }[]
      }
      ncash_ia_devolver: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      ncash_meta_guardar: {
        Args: { p_meta: string; p_valor: number }
        Returns: number
      }
      ncash_painel: { Args: { p_dias?: number }; Returns: Json }
      ncash_pode: { Args: { p_dono: string }; Returns: boolean }
      ncash_reais: { Args: { p_centavos: boolean; v: Json }; Returns: number }
      ncash_sair_do_grupo: { Args: { p_dono: string }; Returns: boolean }
      ncash_tem_acesso: { Args: Record<PropertyKey, never>; Returns: boolean }
      ncash_tem_acesso_email: { Args: { p_email: string }; Returns: boolean }
      org_historico_categoria: {
        Args: { p_meses?: number }
        Returns: {
          categoria_id: string
          maximo: number
          media: number
          meses: number
          minimo: number
        }[]
      }
      org_semear_categorias: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
    }
    Enums: {
      action_area:
        | "renda"
        | "despesas"
        | "dividas"
        | "investimentos"
        | "protecao"
        | "impostos"
      action_status: "pendente" | "em_andamento" | "concluido"
      app_role: "admin" | "client" | "super_admin"
      client_status:
        | "onboarding_pendente"
        | "em_diagnostico"
        | "em_acompanhamento"
      income_frequency: "mensal" | "anual" | "eventual"
      income_stability: "alta" | "media" | "baixa"
      marital_status:
        | "solteiro"
        | "casado"
        | "divorciado"
        | "viuvo"
        | "uniao_estavel"
      property_regime:
        | "comunhao_parcial"
        | "comunhao_universal"
        | "separacao_total"
        | "participacao_final"
      risk_classification: "A" | "B" | "C" | "D" | "E"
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
    Enums: {
      action_area: [
        "renda",
        "despesas",
        "dividas",
        "investimentos",
        "protecao",
        "impostos",
      ],
      action_status: ["pendente", "em_andamento", "concluido"],
      app_role: ["admin", "client", "super_admin"],
      client_status: [
        "onboarding_pendente",
        "em_diagnostico",
        "em_acompanhamento",
      ],
      income_frequency: ["mensal", "anual", "eventual"],
      income_stability: ["alta", "media", "baixa"],
      marital_status: [
        "solteiro",
        "casado",
        "divorciado",
        "viuvo",
        "uniao_estavel",
      ],
      property_regime: [
        "comunhao_parcial",
        "comunhao_universal",
        "separacao_total",
        "participacao_final",
      ],
      risk_classification: ["A", "B", "C", "D", "E"],
    },
  },
} as const
