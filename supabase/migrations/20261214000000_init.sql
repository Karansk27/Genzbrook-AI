-- Genzbrook AI: schema, security policies and storage.
-- Run once on a new Supabase project (SQL Editor or `supabase db push`).

create type public.content_status as enum ('draft', 'published', 'archived');

-- ---------------------------------------------------------------------------
-- Profiles and roles
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  role text not null default 'viewer' check (role in ('admin', 'viewer')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Every new account starts as a viewer. Admins are promoted by hand in SQL.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email) on conflict (id) do nothing;
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin')
$$;

create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end $$;

create function public.stamp_published_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.status = 'published' and new.published_at is null then
    new.published_at = now();
  end if;
  return new;
end $$;

-- ---------------------------------------------------------------------------
-- Content tables (same shape, structured details in "data")
-- ---------------------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array['products', 'industries', 'solutions', 'projects', 'case_studies', 'blog_posts', 'faqs'] loop
    execute format($f$
      create table public.%I (
        id uuid primary key default gen_random_uuid(),
        slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80),
        title text not null check (char_length(title) between 1 and 200),
        summary text not null default '',
        status public.content_status not null default 'draft',
        sort_order integer not null default 0,
        data jsonb not null default '{}'::jsonb check (jsonb_typeof(data) = 'object'),
        seo_title text check (char_length(seo_title) <= 200),
        seo_description text check (char_length(seo_description) <= 400),
        published_at timestamptz,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now()
      )$f$, t);
    execute format('create index %I on public.%I (status, sort_order)', t || '_status_sort_idx', t);
    execute format('create trigger touch before update on public.%I for each row execute function public.touch_updated_at()', t);
    execute format('create trigger stamp_published before insert or update on public.%I for each row execute function public.stamp_published_at()', t);
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "read published" on public.%I for select to anon, authenticated using (status = ''published'')', t);
    execute format('create policy "admin manage" on public.%I for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('grant all on public.%I to service_role', t);
  end loop;
end $$;

alter table public.projects
  add column industry_slug text references public.industries (slug) on update cascade on delete set null;
create index projects_industry_idx on public.projects (industry_slug);

alter table public.case_studies
  add column project_slug text references public.projects (slug) on update cascade on delete set null;
create index case_studies_project_idx on public.case_studies (project_slug);

-- ---------------------------------------------------------------------------
-- Submissions. No insert policy on purpose: only the server (service role)
-- can create rows, after validation, spam checks and rate limiting.
-- ---------------------------------------------------------------------------
create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'project' check (kind in ('project', 'estimate', 'industry')),
  name text not null check (char_length(name) <= 100),
  email text not null check (char_length(email) <= 254),
  company text check (char_length(company) <= 120),
  industry text check (char_length(industry) <= 60),
  service text check (char_length(service) <= 80),
  message text not null check (char_length(message) <= 4000),
  budget text check (char_length(budget) <= 60),
  timeline text check (char_length(timeline) <= 60),
  consent_at timestamptz not null,
  status text not null default 'new' check (status in ('new', 'in_progress', 'closed', 'spam')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.demo_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) <= 100),
  email text not null check (char_length(email) <= 254),
  company text check (char_length(company) <= 120),
  demo text not null check (char_length(demo) <= 80),
  message text check (char_length(message) <= 2000),
  consent_at timestamptz not null,
  status text not null default 'new' check (status in ('new', 'in_progress', 'closed', 'spam')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.consultation_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) <= 100),
  email text not null check (char_length(email) <= 254),
  company text check (char_length(company) <= 120),
  preferred_date date not null,
  preferred_time text not null check (char_length(preferred_time) <= 40),
  topic text not null check (char_length(topic) <= 1000),
  consent_at timestamptz not null,
  status text not null default 'new' check (status in ('new', 'in_progress', 'closed', 'spam')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (email = lower(email) and char_length(email) <= 254),
  status text not null default 'subscribed' check (status in ('subscribed', 'unsubscribed')),
  consent_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

do $$
declare t text;
begin
  foreach t in array array['enquiries', 'demo_requests', 'consultation_requests', 'newsletter_subscribers'] loop
    execute format('create index %I on public.%I (created_at desc)', t || '_created_idx', t);
    execute format('create trigger touch before update on public.%I for each row execute function public.touch_updated_at()', t);
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "admin read" on public.%I for select to authenticated using ((select public.is_admin()))', t);
    execute format('create policy "admin update" on public.%I for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))', t);
    execute format('create policy "admin delete" on public.%I for delete to authenticated using ((select public.is_admin()))', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select, update, delete on public.%I to authenticated', t);
    execute format('grant all on public.%I to service_role', t);
  end loop;
end $$;

-- ---------------------------------------------------------------------------
-- Site settings and SEO overrides (public to read, admin to write)
-- ---------------------------------------------------------------------------
create table public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table public.page_seo (
  path text primary key check (path like '/%' and char_length(path) <= 200),
  title text check (char_length(title) <= 200),
  description text check (char_length(description) <= 400),
  updated_at timestamptz not null default now()
);

do $$
declare t text;
begin
  foreach t in array array['site_settings', 'page_seo'] loop
    execute format('create trigger touch before update on public.%I for each row execute function public.touch_updated_at()', t);
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "public read" on public.%I for select to anon, authenticated using (true)', t);
    execute format('create policy "admin manage" on public.%I for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('grant all on public.%I to service_role', t);
  end loop;
end $$;

alter table public.profiles enable row level security;
create policy "read own or admin" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));
create policy "admin update" on public.profiles for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create trigger touch before update on public.profiles for each row execute function public.touch_updated_at();
revoke all on public.profiles from anon, authenticated;
grant select, update on public.profiles to authenticated;
grant all on public.profiles to service_role;

-- ---------------------------------------------------------------------------
-- Rate limiting shared by all server instances
-- ---------------------------------------------------------------------------
create table public.rate_limits (
  key text primary key,
  hits integer not null,
  window_start timestamptz not null
);
alter table public.rate_limits enable row level security;
revoke all on public.rate_limits from anon, authenticated;

create function public.hit_rate_limit(p_key text, p_max integer, p_window_seconds integer) returns boolean
language plpgsql security definer set search_path = '' as $$
declare current_hits integer;
begin
  delete from public.rate_limits where window_start < now() - interval '1 day';
  insert into public.rate_limits as r (key, hits, window_start)
  values (p_key, 1, now())
  on conflict (key) do update set
    hits = case when r.window_start < now() - make_interval(secs => p_window_seconds) then 1 else r.hits + 1 end,
    window_start = case when r.window_start < now() - make_interval(secs => p_window_seconds) then now() else r.window_start end
  returning hits into current_hits;
  return current_hits <= p_max;
end $$;

revoke all on function public.hit_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.hit_rate_limit(text, integer, integer) to service_role;

-- ---------------------------------------------------------------------------
-- Image storage (public to view, admin to change, no SVG)
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 3145728, array['image/png', 'image/jpeg', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

create policy "media admin read" on storage.objects for select to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));
create policy "media admin insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (select public.is_admin()));
create policy "media admin update" on storage.objects for update to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));
create policy "media admin delete" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));
