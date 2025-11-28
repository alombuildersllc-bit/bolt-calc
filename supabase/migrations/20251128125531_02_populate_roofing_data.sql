/*
  # Populate Initial Roofing Data for Florida Market

  1. Insert roofing materials with Florida-appropriate options
  2. Insert roof pitch configurations with labor multipliers
  3. Insert pricing factors for Florida-specific costs
  
  All prices are in USD and based on Florida market rates.
*/

INSERT INTO roofing_materials (name, category, base_price_per_sqft, durability_years, hurricane_rated, description, sort_order) VALUES
  ('Asphalt Shingles (3-Tab)', 'Shingles', 4.50, 15, false, 'Standard asphalt shingles, economical option', 1),
  ('Asphalt Shingles (Architectural)', 'Shingles', 6.50, 25, false, 'Premium asphalt shingles with dimensional appearance', 2),
  ('Asphalt Shingles (Impact Resistant)', 'Shingles', 8.00, 30, true, 'Florida code compliant, impact resistant shingles', 3),
  ('Metal Roofing (Standing Seam)', 'Metal', 9.50, 50, true, 'Durable metal with standing seam design, hurricane proof', 4),
  ('Metal Roofing (Metal Shingles)', 'Metal', 8.00, 45, true, 'Metal shingles mimicking traditional look', 5),
  ('Tile Roofing (Clay)', 'Tile', 12.00, 50, true, 'Premium clay tiles, aesthetic with excellent durability', 6),
  ('Tile Roofing (Concrete)', 'Tile', 9.00, 40, true, 'Concrete tiles, hurricane resistant, cost-effective', 7),
  ('Flat Roof (TPO)', 'Commercial', 5.50, 20, false, 'Thermoplastic olefin membrane, common for flat roofs', 8),
  ('Flat Roof (EPDM)', 'Commercial', 4.50, 20, false, 'Rubber membrane roofing for flat surfaces', 9);

INSERT INTO roof_pitches (pitch_display, pitch_ratio, labor_multiplier, complexity_level, description, sort_order) VALUES
  ('Low Slope (2:12 to 4:12)', '2:12-4:12', 1.0, 'Easy', 'Minimal pitch, easier installation and access', 1),
  ('Standard Slope (5:12 to 7:12)', '5:12-7:12', 1.25, 'Moderate', 'Common residential pitch, standard installation difficulty', 2),
  ('Steep Slope (8:12 to 10:12)', '8:12-10:12', 1.50, 'Difficult', 'Steep pitch requires additional safety measures and scaffolding', 3),
  ('Very Steep (11:12 to 12:12)', '11:12-12:12', 1.75, 'Very Difficult', 'Nearly vertical, maximum difficulty and safety requirements', 4);

INSERT INTO pricing_factors (factor_name, base_percentage, description, factor_type) VALUES
  ('Labor Cost Base', 35.00, 'Base labor percentage of material cost for standard conditions', 'labor'),
  ('Waste Factor', 12.50, 'Material waste and overlap allowance', 'waste'),
  ('Disposal/Tearoff', 1.50, 'Per square foot for old roof removal and disposal', 'disposal'),
  ('Permit Base', 2.50, 'Permit cost as percentage of total project value', 'permits'),
  ('Hurricane Protection Premium', 15.00, 'Additional cost for hurricane-rated materials', 'material_premium'),
  ('Complexity Surcharge (Moderate)', 10.00, 'Additional labor for moderate roof complexity', 'complexity'),
  ('Complexity Surcharge (High)', 20.00, 'Additional labor for high roof complexity', 'complexity'),
  ('Story Multiplier (2+ Stories)', 15.00, 'Additional cost for multi-story homes', 'difficulty'),
  ('Feature Premium (per feature)', 200.00, 'Additional cost per skylight, chimney, or valley', 'features');
