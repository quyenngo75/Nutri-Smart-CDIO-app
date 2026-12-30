create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  theme text not null default 'fresh' check (theme in ('fresh', 'midnight', 'peach')),
  locale text not null default 'vi' check (locale in ('vi', 'en'))
);

alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select, insert, update(theme, locale) on public.profiles to authenticated;
create policy own_profile on public.profiles for all to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);
