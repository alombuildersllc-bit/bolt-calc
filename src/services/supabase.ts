import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function getRoofingMaterials() {
  const { data, error } = await supabase
    .from('roofing_materials')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) throw error;
  return data;
}

export async function getRoofPitches() {
  const { data, error } = await supabase
    .from('roof_pitches')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) throw error;
  return data;
}

export async function getPricingFactors() {
  const { data, error } = await supabase
    .from('pricing_factors')
    .select('*')
    .eq('active', true);

  if (error) throw error;
  return data;
}

export async function saveQuote(quoteData: any) {
  const quoteNumber = `ROOF-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

  const { data, error } = await supabase
    .from('quotes')
    .insert([
      {
        ...quoteData,
        quote_number: quoteNumber,
        quote_valid_until: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      }
    ])
    .select()
    .maybeSingle();

  if (error) throw error;
  return data;
}
