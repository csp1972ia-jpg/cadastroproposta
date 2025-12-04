export const APP_NAME = "PropManager Pro";
export const ADMIN_EMAIL = "csp1972ia@gmail.com";

// Supabase Configuration
// Ideally these are in process.env, but falling back to provided values for this generated code
export const SUPABASE_URL = process.env.SUPABASE_URL || "https://evbazmzpxtlcbtsgrknn.supabase.co";
export const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || "sb_publishable_Cpm03COkPhU3FTwhfGcOcA_NPS8h9Bd"; 

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

export const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};