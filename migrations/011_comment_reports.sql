-- Public 「檢舉」 reports for daily comments (admin review).
create table if not exists comment_reports (
  id bigserial primary key,
  comment_id bigint not null references comments (id) on delete cascade,
  reason text not null default '',
  reporter_ip text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists comment_reports_comment_id_idx on comment_reports (comment_id, created_at desc);
create index if not exists comment_reports_created_idx on comment_reports (created_at desc);
