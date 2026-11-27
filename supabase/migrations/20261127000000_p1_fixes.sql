-- P1 fixes:
-- 1. Preserve updated_at when only public_view_count changes
-- 2. Atomic RPC for incrementing public_view_count
-- 3. Fix infinite recursion in public.show_trgm by qualifying extensions.show_trgm

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  if tg_op = 'UPDATE'
    and new.title is not distinct from old.title
    and new.content is not distinct from old.content
    and new.configs is not distinct from old.configs
    and new.is_public is not distinct from old.is_public
    and new.slug is not distinct from old.slug
    and new."schemaVersion" is not distinct from old."schemaVersion"
    and new.public_view_count is distinct from old.public_view_count
  then
    new.updated_at := old.updated_at;
    return new;
  end if;

  new.updated_at := now();
  return new;
end;
$$;

create or replace function public.increment_public_view_count(resume_id uuid)
returns void
language sql
security definer
set search_path = public
as $$
  update public.resumes
  set public_view_count = coalesce(public_view_count, 0) + 1
  where id = resume_id
    and is_public = true;
$$;

create or replace function public.show_trgm(input text)
returns text[]
language sql
immutable
as $$
  select extensions.show_trgm(input);
$$;
