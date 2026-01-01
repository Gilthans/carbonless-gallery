-- When a hold's reader was told that its last day is near.
alter table holds add column reminded_at timestamptz;
create index holds_to_remind on holds (last_day) where reminded_at is null;
