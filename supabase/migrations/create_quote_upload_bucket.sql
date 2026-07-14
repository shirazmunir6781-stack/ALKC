insert into storage.buckets (id, name, public)
select 'quote-uploads', 'quote-uploads', false
where not exists (
  select 1 from storage.buckets where id = 'quote-uploads'
);

