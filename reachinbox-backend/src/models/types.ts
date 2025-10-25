export interface EmailDoc {
  id?: string;
  accountId: string;
  folder: string;
  subject?: string;
  from?: string;
  to?: string;
  body_text?: string;
  body_html?: string;
  date?: string;
  ai_label?: string;
  indexed_at?: string;
}

export interface AccountConfig {
  id: string;
  host: string;
  port: number;
  secure: boolean;
  auth: { user: string; pass: string };
}
