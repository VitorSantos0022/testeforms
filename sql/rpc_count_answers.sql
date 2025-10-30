-- optional: create a RPC to count answers per question (example)
create or replace function count_answers_for_question(qid uuid)
returns integer language sql stable as $$
  select count(*) from submissions s
  where exists (
    select 1 from jsonb_array_elements(s.answers) elem
    where (elem->>'question_id')::uuid = qid
  );
$$;
