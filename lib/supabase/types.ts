export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string | null;
          favorite_team: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          username?: string | null;
          favorite_team?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          username?: string | null;
          favorite_team?: string | null;
          created_at?: string;
        };
      };
      brackets: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          picks: Json; // { [round]: { [position]: teamId } }
          champion: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          picks: Json;
          champion?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          picks?: Json;
          champion?: string | null;
          updated_at?: string;
        };
      };
      quiz_scores: {
        Row: {
          id: string;
          user_id: string;
          score: number;
          total: number;
          played_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          score: number;
          total: number;
          played_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          score?: number;
          total?: number;
          played_at?: string;
        };
      };
      mini_game_scores: {
        Row: {
          id: string;
          user_id: string;
          mode: 'penalty' | 'shootout';
          score: number;
          goals: number;
          shots: number;
          played_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          mode: 'penalty' | 'shootout';
          score: number;
          goals: number;
          shots: number;
          played_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          mode?: 'penalty' | 'shootout';
          score?: number;
          goals?: number;
          shots?: number;
          played_at?: string;
        };
      };
    };
  };
}
