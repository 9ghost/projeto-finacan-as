-- Sistema de Múltiplas Carteiras (Wallets)
-- 
-- Visão Geral:
-- Adiciona suporte para múltiplas carteiras por usuário, permitindo separar:
-- - Conta corrente principal
-- - Conta de projetos  
-- - Bankroll management (apostas/trading)
-- - Outras carteiras personalizadas
--
-- Novas Tabelas:
-- - wallets: Gerencia as carteiras do usuário
--
-- Modificações:
-- - Adiciona wallet_id em months, expenses, investments
--
-- Segurança:
-- - RLS ativo em todas as tabelas
-- - Usuários só acessam suas próprias carteiras

CREATE TABLE IF NOT EXISTS wallets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  type text NOT NULL DEFAULT 'main',
  currency text NOT NULL DEFAULT 'BRL',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE wallets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own wallets"
  ON wallets FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own wallets"
  ON wallets FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own wallets"
  ON wallets FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own wallets"
  ON wallets FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'months' AND column_name = 'wallet_id'
  ) THEN
    ALTER TABLE months ADD COLUMN wallet_id uuid REFERENCES wallets(id) ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'expenses' AND column_name = 'wallet_id'
  ) THEN
    ALTER TABLE expenses ADD COLUMN wallet_id uuid REFERENCES wallets(id) ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'investments' AND column_name = 'wallet_id'
  ) THEN
    ALTER TABLE investments ADD COLUMN wallet_id uuid REFERENCES wallets(id) ON DELETE SET NULL;
  END IF;
END $$;

CREATE OR REPLACE FUNCTION create_default_wallet()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO wallets (user_id, name, type, currency, is_active)
  VALUES (NEW.id, 'Principal', 'main', 'BRL', true);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created_wallet ON auth.users;

CREATE TRIGGER on_auth_user_created_wallet
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION create_default_wallet();
