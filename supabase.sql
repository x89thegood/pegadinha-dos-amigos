-- Execute no SQL Editor do seu projeto Supabase.
create table if not exists public.answers (
  id bigint generated always as identity primary key,
  participant_name text not null check (char_length(participant_name) between 1 and 40),
  answer text not null check (answer in ('Sim', 'Não')),
  created_at timestamptz not null default now()
);

alter table public.answers enable row level security;

-- Qualquer visitante pode enviar uma resposta; ninguém público pode ler a tabela.
drop policy if exists "Visitors can submit answers" on public.answers;
create policy "Visitors can submit answers"
on public.answers for insert
to anon, authenticated
with check (
  char_length(participant_name) between 1 and 40
  and answer in ('Sim', 'Não')
);

-- Somente usuários autenticados podem consultar respostas.
drop policy if exists "Admins can read answers" on public.answers;
create policy "Admins can read answers"
on public.answers for select
to authenticated
using (true);
