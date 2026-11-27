set local lock_timeout = '5s';

-- Armazena centavos e comporta toda a faixa inteira do tipo anterior.
alter table public.produtos
  alter column preco type numeric(21, 2);

notify pgrst, 'reload schema';
