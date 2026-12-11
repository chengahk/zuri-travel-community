-- Zuri Stage 3: registration and manual payment tracking enhancement
-- Run once in Supabase SQL Editor. This is a migration, not the full schema.

alter table public.event_registrations
  add column if not exists amount_due numeric(12,2),
  add column if not exists amount_paid numeric(12,2) not null default 0,
  add column if not exists currency text not null default 'USD',
  add column if not exists payment_method text,
  add column if not exists payment_reference text,
  add column if not exists payment_updated_at timestamptz;

alter table public.event_registrations
  drop constraint if exists event_registrations_payment_status_check;

alter table public.event_registrations
  add constraint event_registrations_payment_status_check
  check (payment_status in ('unpaid', 'deposit_paid', 'partially_paid', 'fully_paid', 'refunded'));

alter table public.event_registrations
  drop constraint if exists event_registrations_amount_due_nonnegative,
  drop constraint if exists event_registrations_amount_paid_nonnegative;

alter table public.event_registrations
  add constraint event_registrations_amount_due_nonnegative
    check (amount_due is null or amount_due >= 0),
  add constraint event_registrations_amount_paid_nonnegative
    check (amount_paid >= 0);

create index if not exists event_registrations_status_idx
  on public.event_registrations (status);
create index if not exists event_registrations_payment_status_idx
  on public.event_registrations (payment_status);

-- Existing admin-only SELECT/UPDATE RLS policies continue to protect these fields.
