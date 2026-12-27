-- Run once in the Supabase SQL editor. Safe to run again.
-- Adds the campaign columns the site now saves with each enquiry.
-- Until you run this, the site still saves every enquiry and puts the campaign tags in heard_from.
alter table public.enquiries add column if not exists utm_source text;
alter table public.enquiries add column if not exists utm_medium text;
alter table public.enquiries add column if not exists utm_campaign text;
alter table public.enquiries add column if not exists utm_content text;

-- The free-class columns (trial_subject, trial_topic) are also used. Add them if you have not yet.
alter table public.enquiries add column if not exists trial_subject text;
alter table public.enquiries add column if not exists trial_topic text;
