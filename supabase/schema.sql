-- Zuri Travel Community database setup
-- Run this in Supabase SQL Editor. Create the first admin auth user in
-- Authentication > Users, then insert that user's UUID into admin_users.

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.event_registrations (
  id uuid primary key default gen_random_uuid(),
  event_id text not null,
  full_name text not null,
  email text not null,
  phone text not null,
  attendees integer not null default 1 check (attendees between 1 and 5),
  message text,
  accepted_terms boolean not null default false check (accepted_terms = true),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid', 'deposit_paid', 'fully_paid')),
  admin_notes text,
  created_at timestamptz not null default now()
);

create index if not exists event_registrations_created_at_idx
  on public.event_registrations (created_at desc);
create index if not exists event_registrations_event_id_idx
  on public.event_registrations (event_id);

alter table public.admin_users enable row level security;
alter table public.event_registrations enable row level security;

-- An authenticated user can only see their own admin membership record.
drop policy if exists "Admins can read their own membership" on public.admin_users;
create policy "Admins can read their own membership"
  on public.admin_users for select to authenticated
  using (user_id = auth.uid());

-- Public visitors can submit an expression of interest. They cannot read,
-- update or delete registrations. Admin users can read and update them.
drop policy if exists "Visitors can submit event interest" on public.event_registrations;
create policy "Visitors can submit event interest"
  on public.event_registrations for insert to anon, authenticated
  with check (
    accepted_terms = true
    and length(trim(full_name)) > 1
    and length(trim(email)) > 3
    and length(trim(phone)) > 4
  );

drop policy if exists "Admins can view event registrations" on public.event_registrations;
create policy "Admins can view event registrations"
  on public.event_registrations for select to authenticated
  using (exists (
    select 1 from public.admin_users au where au.user_id = auth.uid()
  ));

drop policy if exists "Admins can update event registrations" on public.event_registrations;
create policy "Admins can update event registrations"
  on public.event_registrations for update to authenticated
  using (exists (
    select 1 from public.admin_users au where au.user_id = auth.uid()
  ))
  with check (exists (
    select 1 from public.admin_users au where au.user_id = auth.uid()
  ));

grant usage on schema public to anon, authenticated;
grant insert on public.event_registrations to anon, authenticated;
grant select, update on public.event_registrations to authenticated;
grant select on public.admin_users to authenticated;

-- Adventure management (admin CRUD; public visitors can read published adventures)
create table if not exists public.adventures (
  id text primary key,
  title text not null,
  destination text not null,
  category text not null default 'Weekend Escape',
  month text,
  date text,
  start_date date,
  end_date date,
  duration text,
  location text not null,
  availability text default 'Registration open',
  description text not null,
  image text,
  price numeric(12,2),
  capacity integer check (capacity is null or capacity > 0),
  itinerary jsonb not null default '[]'::jsonb,
  inclusions text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists adventures_start_date_idx on public.adventures(start_date);
create index if not exists adventures_status_idx on public.adventures(status);
alter table public.adventures enable row level security;
drop policy if exists "Anyone can view published adventures" on public.adventures;
create policy "Anyone can view published adventures" on public.adventures for select to anon, authenticated using (status = 'published');
drop policy if exists "Admins can manage adventures" on public.adventures;
create policy "Admins can manage adventures" on public.adventures for all to authenticated
using (exists (select 1 from public.admin_users au where au.user_id = auth.uid()))
with check (exists (select 1 from public.admin_users au where au.user_id = auth.uid()));
grant select on public.adventures to anon, authenticated;
grant insert, update, delete on public.adventures to authenticated;

-- Create a public image bucket for adventure cover photos. The admin-only
-- upload policy prevents anonymous users from uploading files.
insert into storage.buckets (id, name, public) values ('adventure-images', 'adventure-images', true)
on conflict (id) do nothing;
drop policy if exists "Public can view adventure images" on storage.objects;
create policy "Public can view adventure images" on storage.objects for select to public using (bucket_id = 'adventure-images');
drop policy if exists "Admins can upload adventure images" on storage.objects;
create policy "Admins can upload adventure images" on storage.objects for insert to authenticated
with check (bucket_id = 'adventure-images' and exists (select 1 from public.admin_users au where au.user_id = auth.uid()));
drop policy if exists "Admins can update adventure images" on storage.objects;
create policy "Admins can update adventure images" on storage.objects for update to authenticated
using (bucket_id = 'adventure-images' and exists (select 1 from public.admin_users au where au.user_id = auth.uid()))
with check (bucket_id = 'adventure-images' and exists (select 1 from public.admin_users au where au.user_id = auth.uid()));
drop policy if exists "Admins can delete adventure images" on storage.objects;
create policy "Admins can delete adventure images" on storage.objects for delete to authenticated
using (bucket_id = 'adventure-images' and exists (select 1 from public.admin_users au where au.user_id = auth.uid()));

-- Seed the four already-announced Zuri 2027 experiences so the new database-
-- driven public events page retains the existing content after setup.
insert into public.adventures
(id, title, destination, category, month, date, duration, location, availability, description, image, status)
values
('lake-alexandra','Lake Alexandra Day Trip','Lake Alexandra','Day Trip','January 2027','January 2027','1 Day','Lake Alexandra, Penhalonga','Registration details coming soon','Take a break from your usual routine and enjoy a day of exploration, connection and shared experiences at Lake Alexandra.','https://a0.muscache.com/im/pictures/hosting/Hosting-1283136744536333941/original/3bbb3d38-dd24-45bd-b48c-926b604abdb6.jpeg','published'),
('bvumba-getaway','Bvumba Getaway','Bvumba','Weekend Escape','February 2027','February 2027','Weekend Escape','Bvumba','Registration details coming soon','Escape the everyday and experience a refreshing weekend in Bvumba, surrounded by beautiful scenery and great company.','https://commons.wikimedia.org/wiki/Special:FilePath/Bvumba%20mountains.JPG','published'),
('mazowe-getaway','Mazowe Getaway','Mazowe','Weekend Escape','March 2027','March 2027','Weekend Escape','Mazowe, Mashonaland Central','Registration details coming soon','Join the Zuri community for a weekend escape in Mazowe. Discover somewhere new, meet new people and create memories together.','https://www.fambayi.com/assets/Uploads/multimedia/mazowe-dam/IMG_1051__FillWzgwMCw1MzNd.JPEG','published'),
('nyanga-escape','Nyanga Escape','Nyanga','Multi-Day Adventure','April 2027','April 2027','4 Days, 3 Nights','Nyanga','Registration details coming soon','Experience four days and three nights exploring Nyanga with the Zuri community. An opportunity to disconnect from routine, explore and make lasting memories.','https://commons.wikimedia.org/wiki/Special:FilePath/Nyangombefalls.JPG','published')
on conflict (id) do nothing;
