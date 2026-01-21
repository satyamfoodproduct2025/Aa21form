-- Site Settings Table
CREATE TABLE IF NOT EXISTS site_settings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  setting_key TEXT UNIQUE NOT NULL,
  setting_value TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Admin Users Table  
CREATE TABLE IF NOT EXISTS admin_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Hero Slides Table
CREATE TABLE IF NOT EXISTS hero_slides (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  image_url TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active INTEGER DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Gallery Images Table
CREATE TABLE IF NOT EXISTS gallery_images (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  image_url TEXT NOT NULL,
  title TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active INTEGER DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Social Links Table
CREATE TABLE IF NOT EXISTS social_links (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  platform TEXT NOT NULL,
  url TEXT NOT NULL,
  icon_class TEXT NOT NULL,
  is_active INTEGER DEFAULT 1,
  sort_order INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Contact Form Submissions
CREATE TABLE IF NOT EXISTS contact_submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  shift TEXT,
  message TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Insert default admin user (Username: Drishti, Password: 8252487551)
INSERT OR IGNORE INTO admin_users (username, password) VALUES ('Drishti', '8252487551');

-- Insert default site settings
INSERT OR IGNORE INTO site_settings (setting_key, setting_value) VALUES 
  ('site_name', 'DRISHTI DIGITAL LIBRARY'),
  ('site_tagline', 'Self Study Center'),
  ('logo_url', ''),
  ('address', 'Main Road, Your City, State - 800001'),
  ('phone', '+91 8252487551'),
  ('email', 'info@drishtilibrary.com'),
  ('whatsapp', '918252487551'),
  ('map_embed_url', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3662.5!2d85.3!3d23.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDE4JzAwLjAiTiA4NcKwMTgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin'),
  ('footer_text', '© 2026 Drishti Digital Library. All Rights Reserved.'),
  ('about_text', 'Drishti Digital Library Jamshedpur ki sabse behtareen self-study library hai.');

-- Insert default hero slides
INSERT OR IGNORE INTO hero_slides (image_url, title, subtitle, sort_order) VALUES 
  ('https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1350&q=80', 'शान्त वातावरण, बेहतर पढ़ाई', 'Drishti Digital Library में आपका स्वागत है', 1),
  ('https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1350&q=80', 'Focus on Your Success', 'आधुनिक सुविधाओं के साथ अपनी मंज़िल को पाएं', 2),
  ('https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=1350&q=80', 'Premium Study Environment', '24/7 AC, WiFi और शांत माहौल', 3);

-- Insert default gallery images
INSERT OR IGNORE INTO gallery_images (image_url, title, sort_order) VALUES 
  ('https://images.unsplash.com/photo-1491841573634-28140fc7ced7?auto=format&fit=crop&w=600&q=80', 'Reading Area', 1),
  ('https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80', 'Study Desks', 2),
  ('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=600&q=80', 'Book Collection', 3);

-- Insert default social links
INSERT OR IGNORE INTO social_links (platform, url, icon_class, sort_order) VALUES 
  ('WhatsApp', 'https://wa.me/918252487551', 'fab fa-whatsapp', 1),
  ('Instagram', 'https://instagram.com/drishtilibrary', 'fab fa-instagram', 2),
  ('Facebook', 'https://facebook.com/drishtilibrary', 'fab fa-facebook-f', 3),
  ('YouTube', 'https://youtube.com/@drishtilibrary', 'fab fa-youtube', 4);
