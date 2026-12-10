/*
  # Code Optimizer Database Schema

  1. New Tables
    - `optimizations`
      - `id` (uuid, primary key) - Unique identifier for each optimization
      - `original_code` (text) - Original code input
      - `optimized_code` (text) - Generated optimized code
      - `language` (text) - Programming language detected
      - `original_lines` (integer) - Line count of original code
      - `optimized_lines` (integer) - Line count of optimized code
      - `line_reduction_percent` (numeric) - Percentage of lines reduced
      - `optimization_techniques` (jsonb) - Array of techniques applied
      - `created_at` (timestamptz) - Timestamp of optimization
    
    - `metrics`
      - `id` (uuid, primary key) - Unique identifier
      - `optimization_id` (uuid, foreign key) - Links to optimizations table
      - `metric_type` (text) - Type: 'before' or 'after'
      - `precision` (numeric) - Model precision score
      - `recall` (numeric) - Model recall score
      - `f1_score` (numeric) - F1 score
      - `execution_complexity` (text) - Big O notation
      - `memory_usage` (numeric) - Estimated memory usage
      - `code_smells` (jsonb) - Array of detected code smells
      - `created_at` (timestamptz) - Timestamp
    
    - `optimization_steps`
      - `id` (uuid, primary key) - Unique identifier
      - `optimization_id` (uuid, foreign key) - Links to optimizations table
      - `step_number` (integer) - Order of step
      - `step_name` (text) - Name of optimization step
      - `description` (text) - Description of what was done
      - `duration_ms` (integer) - Time taken for this step
      - `created_at` (timestamptz) - Timestamp

  2. Security
    - Enable RLS on all tables
    - Add policies for public access (since this is a demo/tool app)
*/

CREATE TABLE IF NOT EXISTS optimizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  original_code text NOT NULL,
  optimized_code text NOT NULL,
  language text NOT NULL DEFAULT 'python',
  original_lines integer NOT NULL DEFAULT 0,
  optimized_lines integer NOT NULL DEFAULT 0,
  line_reduction_percent numeric DEFAULT 0,
  optimization_techniques jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS metrics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  optimization_id uuid REFERENCES optimizations(id) ON DELETE CASCADE,
  metric_type text NOT NULL CHECK (metric_type IN ('before', 'after')),
  precision numeric DEFAULT 0,
  recall numeric DEFAULT 0,
  f1_score numeric DEFAULT 0,
  execution_complexity text DEFAULT 'O(n)',
  memory_usage numeric DEFAULT 0,
  code_smells jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS optimization_steps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  optimization_id uuid REFERENCES optimizations(id) ON DELETE CASCADE,
  step_number integer NOT NULL,
  step_name text NOT NULL,
  description text DEFAULT '',
  duration_ms integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE optimizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE optimization_steps ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read optimizations"
  ON optimizations FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can insert optimizations"
  ON optimizations FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can read metrics"
  ON metrics FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can insert metrics"
  ON metrics FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can read optimization_steps"
  ON optimization_steps FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can insert optimization_steps"
  ON optimization_steps FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_metrics_optimization_id ON metrics(optimization_id);
CREATE INDEX IF NOT EXISTS idx_optimization_steps_optimization_id ON optimization_steps(optimization_id);
CREATE INDEX IF NOT EXISTS idx_optimizations_created_at ON optimizations(created_at DESC);