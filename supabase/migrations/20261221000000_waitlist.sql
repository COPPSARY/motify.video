-- The pre-launch waitlist.
--
-- The site talks to it straight through Supabase's REST API (PostgREST) with
-- the public anon key, so there is no backend. The table itself is closed to
-- the anon role: visitors can only call join_waitlist(), which adds them (or
-- finds them, if they already joined) and returns their referral code, their
-- place in line and how many people they have brought in. Nobody can list
-- or read other people's emails.

create table if not exists public.waitlist (
  id            bigint generated always as identity primary key,
  email         text not null check (length(email) <= 254),
  referral_code text not null unique,
  referred_by   text references public.waitlist (referral_code) on delete set null,
  locale        text check (length(locale) <= 10),
  source        text check (length(source) <= 200),
  created_at    timestamptz not null default now()
);

create unique index if not exists waitlist_email_key on public.waitlist (lower(email));
create index if not exists waitlist_referred_by_idx on public.waitlist (referred_by);

alter table public.waitlist enable row level security;
-- No policies: with RLS on and no grants, anon and authenticated can't touch the rows.
revoke all on public.waitlist from anon, authenticated;

-- Line order: more referrals first, then whoever joined earlier.
create or replace function public.join_waitlist(
  p_email       text,
  p_referred_by text default null,
  p_locale      text default null,
  p_source      text default null
)
returns table (referral_code text, "position" bigint, referrals bigint, total bigint, already_joined boolean)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_email    text := lower(trim(p_email));
  v_row      public.waitlist;
  v_existing boolean := false;
  v_referrer text;
  v_mine     bigint;
begin
  if v_email is null
     or length(v_email) > 254
     or v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'invalid_email' using errcode = '22023';
  end if;

  select * into v_row from public.waitlist w where lower(w.email) = v_email;

  if found then
    v_existing := true;
  else
    select w.referral_code into v_referrer
      from public.waitlist w
     where w.referral_code = lower(trim(p_referred_by));

    begin
      insert into public.waitlist (email, referral_code, referred_by, locale, source)
      values (
        v_email,
        substr(md5(gen_random_uuid()::text), 1, 8),
        v_referrer,
        left(nullif(trim(p_locale), ''), 10),
        left(nullif(trim(p_source), ''), 200)
      )
      returning * into v_row;
    exception when unique_violation then
      -- Two requests for the same email at once: the other one won.
      select * into v_row from public.waitlist w where lower(w.email) = v_email;
      v_existing := true;
    end;
  end if;

  select count(*) into v_mine from public.waitlist r where r.referred_by = v_row.referral_code;

  return query
  with counts as (
    select w.id, count(r.id) as n
      from public.waitlist w
      left join public.waitlist r on r.referred_by = w.referral_code
     group by w.id
  )
  select
    v_row.referral_code,
    1 + (select count(*) from counts c
          where c.n > v_mine or (c.n = v_mine and c.id < v_row.id)),
    v_mine,
    (select count(*) from public.waitlist),
    v_existing;
end;
$$;

revoke all on function public.join_waitlist(text, text, text, text) from public;
grant execute on function public.join_waitlist(text, text, text, text) to anon, authenticated;

-- Have PostgREST pick up the new function without a restart.
notify pgrst, 'reload schema';
