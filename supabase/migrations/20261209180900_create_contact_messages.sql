/*
# Create contact_messages table

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - sender's name from the portfolio contact form
  - `email` (text, not null) - sender's email address
  - `message` (text, not null) - the message body
  - `created_at` (timestamptz, defaults to now)

2. Security
- Enable RLS on `contact_messages`.
- No policies for `anon` or `authenticated`: messages are written only by the
  `send-contact` edge function using the service role, and read by the site
  owner. Direct browser access is intentionally denied.
- Grant INSERT, SELECT on `contact_messages` to `service_role` only.

3. Notes
- Single-tenant personal portfolio; no sign-in. The contact form posts to the
  edge function, which validates input and inserts with the service role.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT, SELECT ON contact_messages TO service_role;
