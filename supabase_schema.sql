-- Create Paintings Table
CREATE TABLE paintings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  title TEXT NOT NULL,
  year TEXT,
  medium TEXT,
  size TEXT,
  price NUMERIC,
  image_url TEXT,
  description TEXT,
  collection_id TEXT,
  is_sold BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'available' -- available, reserved, sold
);

-- Enable Row Level Security (RLS)
ALTER TABLE paintings ENABLE ROW LEVEL SECURITY;

-- Create Policies
-- Allow anyone to read paintings (Public access)
CREATE POLICY "Public Paintings are viewable by everyone" 
ON paintings FOR SELECT 
USING (true);

-- Allow authenticated users (artist) to manage paintings
-- In a real app, you'd check for a specific role or user ID
CREATE POLICY "Authenticated users can manage paintings" 
ON paintings FOR ALL 
TO authenticated 
USING (true);

-- Insert sample data
INSERT INTO paintings (title, year, medium, size, price, image_url, description, collection_id)
VALUES 
('Silent Figure', '2024', 'Oil on linen', '120 x 120 cm', 6400, 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5', 'A study in quietude and the weight of shadows.', 'soft-profiles'),
('Ochre Profile', '2023', 'Oil on linen', '80 x 100 cm', 4800, 'https://images.unsplash.com/photo-1580136579312-94651dfd596d', 'An intimate figurative study focused on earth tones.', 'soft-profiles');
