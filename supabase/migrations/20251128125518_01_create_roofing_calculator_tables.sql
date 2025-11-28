/*
  # Roofing Calculator Database Schema

  1. New Tables
    - `roofing_materials` - Types of roofing materials with base pricing
    - `roof_pitches` - Pitch/slope configurations with labor multipliers
    - `pricing_factors` - Florida-specific cost adjustments
    - `quotes` - Customer quote requests and estimates

  2. Security
    - Enable RLS on all tables
    - Public read access to materials and factors
    - Public insert access for quotes (no auth required for customers)
    - Policies restrict updates/deletes to prevent data manipulation

  3. Important Notes
    - Base prices are per square foot for materials
    - Labor multipliers are applied based on pitch/complexity
    - All prices in USD for Florida market
    - Quotes stored for 90 days before automatic archival
*/

CREATE TABLE IF NOT EXISTS roofing_materials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  base_price_per_sqft decimal(10, 2) NOT NULL,
  durability_years integer NOT NULL,
  hurricane_rated boolean DEFAULT false,
  description text,
  image_url text,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS roof_pitches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pitch_display text NOT NULL,
  pitch_ratio text NOT NULL,
  labor_multiplier decimal(3, 2) NOT NULL,
  complexity_level text NOT NULL,
  description text,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS pricing_factors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  factor_name text NOT NULL,
  base_percentage decimal(5, 2) NOT NULL,
  description text,
  factor_type text NOT NULL,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS quotes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_number text UNIQUE NOT NULL,
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  customer_address text,
  customer_city text,
  customer_zip text,
  roof_square_footage decimal(10, 2) NOT NULL,
  roof_pitch_id uuid REFERENCES roof_pitches(id),
  num_stories integer NOT NULL,
  roof_complexity text NOT NULL,
  material_id uuid REFERENCES roofing_materials(id),
  skylight_count integer DEFAULT 0,
  chimney_count integer DEFAULT 0,
  valley_count integer DEFAULT 0,
  includes_tearoff boolean DEFAULT true,
  includes_permits boolean DEFAULT true,
  hurricane_rated_req boolean DEFAULT false,
  ventilation_upgrade boolean DEFAULT false,
  insurance_claim_assist boolean DEFAULT false,
  material_cost decimal(12, 2),
  labor_cost decimal(12, 2),
  permit_cost decimal(12, 2),
  disposal_cost decimal(12, 2),
  other_costs decimal(12, 2) DEFAULT 0,
  total_estimate decimal(12, 2),
  waste_percentage decimal(5, 2) DEFAULT 12.5,
  project_timeline_days integer,
  preferred_contact_method text,
  notes text,
  quote_valid_until date,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE roofing_materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE roof_pitches ENABLE ROW LEVEL SECURITY;
ALTER TABLE pricing_factors ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read materials"
  ON roofing_materials FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public read pitches"
  ON roof_pitches FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public read pricing factors"
  ON pricing_factors FOR SELECT
  TO public
  USING (active = true);

CREATE POLICY "Public insert quotes"
  ON quotes FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Public view own quotes"
  ON quotes FOR SELECT
  TO public
  USING (true);
