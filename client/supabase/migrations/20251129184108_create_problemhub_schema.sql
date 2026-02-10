/*
  # ProblemHub Database Schema

  ## Overview
  This migration creates the complete database structure for the ProblemHub platform,
  a community problem reporting and tracking system.

  ## New Tables
  
  ### 1. `profiles`
  User profile information extending auth.users
  - `id` (uuid, references auth.users)
  - `full_name` (text)
  - `phone` (text, optional)
  - `location` (text, optional)
  - `avatar_url` (text, optional)
  - `role` (text, default 'user') - user, moderator, admin
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 2. `issues`
  Community problems/issues reported by users
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `title` (text) - issue title
  - `description` (text) - detailed description
  - `category` (text) - street_lighting, road, water, waste, etc.
  - `status` (text) - new, in_progress, resolved, rejected
  - `priority` (text) - low, medium, high, urgent
  - `location` (text) - physical location
  - `latitude` (numeric, optional)
  - `longitude` (numeric, optional)
  - `votes_count` (int, default 0)
  - `comments_count` (int, default 0)
  - `views_count` (int, default 0)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)
  - `resolved_at` (timestamptz, optional)

  ### 3. `issue_media`
  Photos and videos attached to issues
  - `id` (uuid, primary key)
  - `issue_id` (uuid, references issues)
  - `user_id` (uuid, references profiles)
  - `media_url` (text) - URL to media file
  - `media_type` (text) - image, video
  - `file_size` (int) - size in bytes
  - `created_at` (timestamptz)

  ### 4. `comments`
  User comments on issues
  - `id` (uuid, primary key)
  - `issue_id` (uuid, references issues)
  - `user_id` (uuid, references profiles)
  - `content` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 5. `votes`
  User votes/support for issues
  - `id` (uuid, primary key)
  - `issue_id` (uuid, references issues)
  - `user_id` (uuid, references profiles)
  - `created_at` (timestamptz)
  - Unique constraint on (issue_id, user_id)

  ### 6. `notifications`
  User notifications
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `issue_id` (uuid, references issues, optional)
  - `type` (text) - comment, status_change, vote, mention
  - `title` (text)
  - `message` (text)
  - `is_read` (boolean, default false)
  - `created_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Users can read their own profile
  - Users can update their own profile
  - Anyone can view published issues
  - Only authenticated users can create issues
  - Users can update/delete their own issues
  - Admins can update any issue
  - Users can vote on issues (one vote per user per issue)
  - Users can comment on issues
  - Users can view their own notifications

  ## Indexes
  - Index on issues(user_id)
  - Index on issues(status)
  - Index on issues(category)
  - Index on issues(created_at)
  - Index on votes(issue_id, user_id)
  - Index on comments(issue_id)
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  phone text,
  location text,
  avatar_url text,
  role text NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'moderator', 'admin')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create issues table
CREATE TABLE IF NOT EXISTS issues (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL CHECK (category IN ('street_lighting', 'road', 'water', 'waste', 'public_transport', 'parks', 'safety', 'other')),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'resolved', 'rejected')),
  priority text NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  location text NOT NULL,
  latitude numeric,
  longitude numeric,
  votes_count int DEFAULT 0,
  comments_count int DEFAULT 0,
  views_count int DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  resolved_at timestamptz
);

-- Create issue_media table
CREATE TABLE IF NOT EXISTS issue_media (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  issue_id uuid NOT NULL REFERENCES issues(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  media_url text NOT NULL,
  media_type text NOT NULL CHECK (media_type IN ('image', 'video')),
  file_size int,
  created_at timestamptz DEFAULT now()
);

-- Create comments table
CREATE TABLE IF NOT EXISTS comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  issue_id uuid NOT NULL REFERENCES issues(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  content text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create votes table
CREATE TABLE IF NOT EXISTS votes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  issue_id uuid NOT NULL REFERENCES issues(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(issue_id, user_id)
);

-- Create notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  issue_id uuid REFERENCES issues(id) ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('comment', 'status_change', 'vote', 'mention')),
  title text NOT NULL,
  message text NOT NULL,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_issues_user_id ON issues(user_id);
CREATE INDEX IF NOT EXISTS idx_issues_status ON issues(status);
CREATE INDEX IF NOT EXISTS idx_issues_category ON issues(category);
CREATE INDEX IF NOT EXISTS idx_issues_created_at ON issues(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_votes_issue_user ON votes(issue_id, user_id);
CREATE INDEX IF NOT EXISTS idx_comments_issue_id ON comments(issue_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE issues ENABLE ROW LEVEL SECURITY;
ALTER TABLE issue_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Issues policies
CREATE POLICY "Anyone can view published issues"
  ON issues FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can create issues"
  ON issues FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own issues"
  ON issues FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can update any issue"
  ON issues FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'moderator')
    )
  );

CREATE POLICY "Users can delete own issues"
  ON issues FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Issue media policies
CREATE POLICY "Anyone can view issue media"
  ON issue_media FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can upload media to their issues"
  ON issue_media FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own media"
  ON issue_media FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Comments policies
CREATE POLICY "Anyone can view comments"
  ON comments FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can create comments"
  ON comments FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own comments"
  ON comments FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own comments"
  ON comments FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Votes policies
CREATE POLICY "Anyone can view votes"
  ON votes FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can vote"
  ON votes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove own votes"
  ON votes FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Notifications policies
CREATE POLICY "Users can view own notifications"
  ON notifications FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications"
  ON notifications FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_issues_updated_at
  BEFORE UPDATE ON issues
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_comments_updated_at
  BEFORE UPDATE ON comments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to increment votes count
CREATE OR REPLACE FUNCTION increment_votes_count()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE issues
  SET votes_count = votes_count + 1
  WHERE id = NEW.issue_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function to decrement votes count
CREATE OR REPLACE FUNCTION decrement_votes_count()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE issues
  SET votes_count = votes_count - 1
  WHERE id = OLD.issue_id;
  RETURN OLD;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for vote counting
CREATE TRIGGER increment_issue_votes
  AFTER INSERT ON votes
  FOR EACH ROW
  EXECUTE FUNCTION increment_votes_count();

CREATE TRIGGER decrement_issue_votes
  AFTER DELETE ON votes
  FOR EACH ROW
  EXECUTE FUNCTION decrement_votes_count();

-- Function to increment comments count
CREATE OR REPLACE FUNCTION increment_comments_count()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE issues
  SET comments_count = comments_count + 1
  WHERE id = NEW.issue_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function to decrement comments count
CREATE OR REPLACE FUNCTION decrement_comments_count()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE issues
  SET comments_count = comments_count - 1
  WHERE id = OLD.issue_id;
  RETURN OLD;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for comment counting
CREATE TRIGGER increment_issue_comments
  AFTER INSERT ON comments
  FOR EACH ROW
  EXECUTE FUNCTION increment_comments_count();

CREATE TRIGGER decrement_issue_comments
  AFTER DELETE ON comments
  FOR EACH ROW
  EXECUTE FUNCTION decrement_comments_count();