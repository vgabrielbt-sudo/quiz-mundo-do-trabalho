-- Trampo em Jogo: banco de dados e regras de pontuação
create extension if not exists pgcrypto;

create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  questions jsonb not null,
  current_index integer not null default 0,
  revealed boolean not null default false,
  status text not null default 'active' check (status in ('active','finished')),
  created_at timestamptz not null default now()
);

-- O token do apresentador fica separado da tabela pública da sala.
create table if not exists public.room_hosts (
  room_id uuid primary key references public.rooms(id) on delete cascade,
  host_token text not null
);

create table if not exists public.teams (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms(id) on delete cascade,
  name text not null,
  created_at timestamptz not null default now(),
  unique(room_id, name)
);

create table if not exists public.answers (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms(id) on delete cascade,
  team_id uuid not null references public.teams(id) on delete cascade,
  question_index integer not null,
  option_index integer not null,
  is_correct boolean not null,
  points integer not null default 0,
  submitted_at timestamptz not null default clock_timestamp(),
  unique(team_id, question_index)
);

create index if not exists answers_room_question_idx on public.answers(room_id, question_index);
create index if not exists teams_room_idx on public.teams(room_id);

alter table public.rooms enable row level security;
alter table public.room_hosts enable row level security;
alter table public.teams enable row level security;
alter table public.answers enable row level security;

drop policy if exists "Public can read rooms" on public.rooms;
create policy "Public can read rooms" on public.rooms for select to anon, authenticated using (true);
drop policy if exists "Public can read teams" on public.teams;
create policy "Public can read teams" on public.teams for select to anon, authenticated using (true);
drop policy if exists "Public can read answers" on public.answers;
create policy "Public can read answers" on public.answers for select to anon, authenticated using (true);
-- room_hosts não tem política pública: somente as funções SECURITY DEFINER acessam essa tabela.

grant usage on schema public to anon, authenticated;
grant select on public.rooms, public.teams, public.answers to anon, authenticated;

create or replace function public.create_room(p_questions jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_room public.rooms;
  v_code text;
  v_token text := encode(gen_random_bytes(24), 'hex');
begin
  if jsonb_typeof(p_questions) <> 'array' or jsonb_array_length(p_questions) < 1 then
    raise exception 'A partida precisa ter pelo menos uma pergunta.';
  end if;
  loop
    v_code := upper(substr(encode(gen_random_bytes(6), 'hex'), 1, 6));
    exit when not exists(select 1 from public.rooms where code = v_code);
  end loop;
  insert into public.rooms(code, questions) values (v_code, p_questions) returning * into v_room;
  insert into public.room_hosts(room_id, host_token) values (v_room.id, v_token);
  return jsonb_build_object('id', v_room.id, 'code', v_room.code, 'host_token', v_token);
end;
$$;

create or replace function public.join_team(p_code text, p_name text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_room public.rooms;
  v_team public.teams;
begin
  select * into v_room from public.rooms where code = upper(trim(p_code));
  if not found or v_room.status <> 'active' then raise exception 'Sala não encontrada ou partida encerrada.'; end if;
  if length(trim(p_name)) < 2 or length(trim(p_name)) > 24 then raise exception 'O nome da equipe deve ter entre 2 e 24 caracteres.'; end if;
  insert into public.teams(room_id, name) values (v_room.id, trim(p_name)) returning * into v_team;
  return jsonb_build_object('team_id', v_team.id, 'name', v_team.name);
exception when unique_violation then
  raise exception 'Já existe uma equipe com esse nome nesta sala.';
end;
$$;

create or replace function public.submit_answer(p_code text, p_team_id uuid, p_option_index integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_room public.rooms;
  v_question jsonb;
  v_correct integer;
  v_is_correct boolean;
  v_previous_correct integer;
  v_points integer := 0;
  v_answer public.answers;
begin
  -- O lock serializa os envios: a primeira resposta correta recebe 2 pontos.
  select * into v_room from public.rooms where code = upper(trim(p_code)) for update;
  if not found or v_room.status <> 'active' then raise exception 'Partida não está ativa.'; end if;
  if v_room.revealed then raise exception 'O apresentador já revelou a resposta.'; end if;
  if not exists(select 1 from public.teams where id = p_team_id and room_id = v_room.id) then raise exception 'Equipe inválida para esta sala.'; end if;
  v_question := v_room.questions -> v_room.current_index;
  if v_question is null then raise exception 'Pergunta não encontrada.'; end if;
  if p_option_index < 0 or p_option_index >= jsonb_array_length(v_question -> 'options') then raise exception 'Alternativa inválida.'; end if;
  if exists(select 1 from public.answers where team_id = p_team_id and question_index = v_room.current_index) then
    return jsonb_build_object('already_answered', true);
  end if;
  v_correct := (v_question ->> 'correct')::integer;
  v_is_correct := p_option_index = v_correct;
  if v_is_correct then
    select count(*) into v_previous_correct from public.answers
      where room_id = v_room.id and question_index = v_room.current_index and is_correct = true;
    v_points := case when v_previous_correct = 0 then 2 else 1 end;
  end if;
  insert into public.answers(room_id, team_id, question_index, option_index, is_correct, points)
    values(v_room.id, p_team_id, v_room.current_index, p_option_index, v_is_correct, v_points)
    returning * into v_answer;
  return jsonb_build_object('already_answered', false, 'is_correct', v_is_correct, 'points', v_points, 'submitted_at', v_answer.submitted_at);
end;
$$;

create or replace function public.reveal_answer(p_code text, p_token text)
returns boolean language plpgsql security definer set search_path = public as $$
declare v_room public.rooms;
begin
  select * into v_room from public.rooms where code = upper(trim(p_code)) for update;
  if not found or not exists(select 1 from public.room_hosts where room_id = v_room.id and host_token = p_token) then
    raise exception 'Permissão do apresentador inválida.';
  end if;
  if v_room.status <> 'active' then raise exception 'Partida encerrada.'; end if;
  update public.rooms set revealed = true where id = v_room.id;
  return true;
end;
$$;

create or replace function public.next_question(p_code text, p_token text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_room public.rooms;
begin
  select * into v_room from public.rooms where code = upper(trim(p_code)) for update;
  if not found or not exists(select 1 from public.room_hosts where room_id = v_room.id and host_token = p_token) then
    raise exception 'Permissão do apresentador inválida.';
  end if;
  if v_room.status <> 'active' or not v_room.revealed then raise exception 'Revele a resposta antes de avançar.'; end if;
  if v_room.current_index + 1 >= jsonb_array_length(v_room.questions) then
    update public.rooms set status = 'finished' where id = v_room.id;
    return jsonb_build_object('finished', true);
  end if;
  update public.rooms set current_index = current_index + 1, revealed = false where id = v_room.id;
  return jsonb_build_object('finished', false);
end;
$$;

revoke all on function public.create_room(jsonb) from public;
revoke all on function public.join_team(text,text) from public;
revoke all on function public.submit_answer(text,uuid,integer) from public;
revoke all on function public.reveal_answer(text,text) from public;
revoke all on function public.next_question(text,text) from public;
grant execute on function public.create_room(jsonb) to anon, authenticated;
grant execute on function public.join_team(text,text) to anon, authenticated;
grant execute on function public.submit_answer(text,uuid,integer) to anon, authenticated;
grant execute on function public.reveal_answer(text,text) to anon, authenticated;
grant execute on function public.next_question(text,text) to anon, authenticated;

-- Atualizações em tempo real para projetor e celulares.
do $$ begin
  alter publication supabase_realtime add table public.rooms;
exception when duplicate_object then null; when undefined_object then null;
end $$;
do $$ begin
  alter publication supabase_realtime add table public.teams;
exception when duplicate_object then null; when undefined_object then null;
end $$;
do $$ begin
  alter publication supabase_realtime add table public.answers;
exception when duplicate_object then null; when undefined_object then null;
end $$;
