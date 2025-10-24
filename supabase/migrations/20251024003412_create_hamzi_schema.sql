/*
  # HAMZI GROUPE Database Schema

  1. New Tables
    - `formations`
      - `id` (uuid, primary key)
      - `title_fr` (text) - Formation title in French
      - `title_en` (text) - Formation title in English
      - `description_fr` (text) - Description in French
      - `description_en` (text) - Description in English
      - `duration` (text) - Duration of formation
      - `price` (integer) - Price in FCFA
      - `prerequisites_fr` (text) - Prerequisites in French
      - `prerequisites_en` (text) - Prerequisites in English
      - `category` (text) - Category of formation
      - `image_url` (text) - Image URL
      - `is_active` (boolean) - Active status
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `projects`
      - `id` (uuid, primary key)
      - `title` (text) - Project title
      - `description_fr` (text) - Description in French
      - `description_en` (text) - Description in English
      - `category` (text) - Category (Web, Mobile, Design, IA, Video)
      - `image_url` (text) - Main image URL
      - `client` (text) - Client name
      - `year` (integer) - Year completed
      - `technologies` (jsonb) - Array of technologies used
      - `metrics` (jsonb) - Key metrics/achievements
      - `is_featured` (boolean) - Featured project status
      - `created_at` (timestamptz)

    - `blog_posts`
      - `id` (uuid, primary key)
      - `title_fr` (text) - Title in French
      - `title_en` (text) - Title in English
      - `content_fr` (text) - Content in French
      - `content_en` (text) - Content in English
      - `excerpt_fr` (text) - Excerpt in French
      - `excerpt_en` (text) - Excerpt in English
      - `category` (text) - Category (Tech, Formation, Entrepreneuriat, IA)
      - `author` (text) - Author name
      - `image_url` (text) - Featured image URL
      - `tags` (jsonb) - Array of tags
      - `published` (boolean) - Publication status
      - `published_at` (timestamptz)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `formation_enrollments`
      - `id` (uuid, primary key)
      - `formation_id` (uuid, foreign key)
      - `full_name` (text) - Student full name
      - `email` (text) - Student email
      - `phone` (text) - Student phone
      - `motivation` (text) - Motivation message
      - `status` (text) - Status (pending, confirmed, rejected)
      - `created_at` (timestamptz)

    - `contact_messages`
      - `id` (uuid, primary key)
      - `name` (text) - Contact name
      - `email` (text) - Contact email
      - `phone` (text) - Contact phone
      - `company` (text) - Company name (optional)
      - `subject` (text) - Message subject
      - `message` (text) - Message content
      - `type` (text) - Type (general, consulting, partnership)
      - `status` (text) - Status (new, read, replied)
      - `created_at` (timestamptz)

    - `consulting_requests`
      - `id` (uuid, primary key)
      - `company_name` (text) - Company name
      - `contact_name` (text) - Contact person name
      - `email` (text) - Contact email
      - `phone` (text) - Contact phone
      - `service_type` (text) - Type of service needed
      - `project_description` (text) - Project description
      - `budget_range` (text) - Budget range
      - `timeline` (text) - Expected timeline
      - `status` (text) - Status (new, in_review, quoted, closed)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Public read access for formations, projects, and published blog posts
    - Authenticated write access for submissions (enrollments, contacts, requests)
*/

-- Create formations table
CREATE TABLE IF NOT EXISTS formations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_fr text NOT NULL,
  title_en text NOT NULL,
  description_fr text NOT NULL,
  description_en text NOT NULL,
  duration text NOT NULL,
  price integer NOT NULL DEFAULT 0,
  prerequisites_fr text DEFAULT '',
  prerequisites_en text DEFAULT '',
  category text NOT NULL,
  image_url text DEFAULT '',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description_fr text NOT NULL,
  description_en text NOT NULL,
  category text NOT NULL,
  image_url text DEFAULT '',
  client text DEFAULT '',
  year integer DEFAULT EXTRACT(YEAR FROM now()),
  technologies jsonb DEFAULT '[]'::jsonb,
  metrics jsonb DEFAULT '{}'::jsonb,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create blog_posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_fr text NOT NULL,
  title_en text NOT NULL,
  content_fr text NOT NULL,
  content_en text NOT NULL,
  excerpt_fr text DEFAULT '',
  excerpt_en text DEFAULT '',
  category text NOT NULL,
  author text NOT NULL,
  image_url text DEFAULT '',
  tags jsonb DEFAULT '[]'::jsonb,
  published boolean DEFAULT false,
  published_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create formation_enrollments table
CREATE TABLE IF NOT EXISTS formation_enrollments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  formation_id uuid REFERENCES formations(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  motivation text DEFAULT '',
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Create contact_messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text DEFAULT '',
  company text DEFAULT '',
  subject text NOT NULL,
  message text NOT NULL,
  type text DEFAULT 'general',
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

-- Create consulting_requests table
CREATE TABLE IF NOT EXISTS consulting_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name text NOT NULL,
  contact_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  service_type text NOT NULL,
  project_description text NOT NULL,
  budget_range text DEFAULT '',
  timeline text DEFAULT '',
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE formations ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE formation_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE consulting_requests ENABLE ROW LEVEL SECURITY;

-- RLS Policies for formations (public read, no public write)
CREATE POLICY "Anyone can view active formations"
  ON formations FOR SELECT
  USING (is_active = true);

-- RLS Policies for projects (public read)
CREATE POLICY "Anyone can view projects"
  ON projects FOR SELECT
  USING (true);

-- RLS Policies for blog_posts (public read for published posts)
CREATE POLICY "Anyone can view published blog posts"
  ON blog_posts FOR SELECT
  USING (published = true);

-- RLS Policies for formation_enrollments (anyone can insert)
CREATE POLICY "Anyone can submit formation enrollment"
  ON formation_enrollments FOR INSERT
  WITH CHECK (true);

-- RLS Policies for contact_messages (anyone can insert)
CREATE POLICY "Anyone can submit contact message"
  ON contact_messages FOR INSERT
  WITH CHECK (true);

-- RLS Policies for consulting_requests (anyone can insert)
CREATE POLICY "Anyone can submit consulting request"
  ON consulting_requests FOR INSERT
  WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_formations_category ON formations(category);
CREATE INDEX IF NOT EXISTS idx_formations_active ON formations(is_active);
CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects(is_featured);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts(category);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(published);
CREATE INDEX IF NOT EXISTS idx_formation_enrollments_formation_id ON formation_enrollments(formation_id);
CREATE INDEX IF NOT EXISTS idx_formation_enrollments_status ON formation_enrollments(status);