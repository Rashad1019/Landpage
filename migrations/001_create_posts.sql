create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('essay', 'thought')),
  title text not null,
  body text not null,
  is_sample boolean not null default false,
  author_sub text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists posts_kind_created_idx on posts (kind, created_at desc);

insert into posts (kind, title, body, is_sample)
select 'essay', 'The Case for Writing Things Down',
  E'An essay begins before the first sentence. It begins when an idea refuses to stay in the head, and the only honest response is to set it on the page and see whether it holds.\n\nThis desk is for that work. Longer pieces live under Essays, where an argument can take its time. Shorter notes live under Thoughts, where a single observation is enough.\n\nThe sample pieces here are placeholders. Delete them when your own writing is ready, and publish the first essay in your own words.',
  true
where not exists (select 1 from posts);

insert into posts (kind, title, body, is_sample)
select 'essay', 'What a First Draft Owes the Reader',
  E'A first draft owes the reader very little. It owes the writer a complete pass: a beginning, a middle that does the work, and an ending that knows when to stop.\n\nRevision is where the reader enters. Cut the sentence that only explains the sentence before it. Keep the example that makes the claim specific. Read the piece aloud, and notice where the voice drops into habit.\n\nWhen the argument can survive being read to someone else, it is ready to leave the desk.',
  true
where not exists (
  select 1 from posts where title = 'What a First Draft Owes the Reader'
);

insert into posts (kind, title, body, is_sample)
select 'thought', 'A sentence that can stand alone',
  'A thought does not need a thesis. It needs one sentence that is still true when the paragraph around it is gone.',
  true
where not exists (
  select 1 from posts where title = 'A sentence that can stand alone'
);

insert into posts (kind, title, body, is_sample)
select 'thought', 'Leave the margin open',
  'Leave room in the margin. That is usually where the next piece starts.',
  true
where not exists (
  select 1 from posts where title = 'Leave the margin open'
);

insert into posts (kind, title, body, is_sample)
select 'thought', 'Publish when it can be read aloud',
  'An essay is finished when the argument can survive being read aloud, including the parts you hoped no one would notice.',
  true
where not exists (
  select 1 from posts where title = 'Publish when it can be read aloud'
);
