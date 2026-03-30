-- ============================================================
-- KHOLLE.FR — SQL à exécuter dans Supabase > SQL Editor
-- Copie-colle tout ce fichier d'un coup
-- ============================================================

-- Table abonnements
CREATE TABLE IF NOT EXISTS abonnements (
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  actif BOOLEAN DEFAULT false,
  plan TEXT DEFAULT 'gratuit', -- 'gratuit' | 'premium'
  annee_licence TEXT DEFAULT 'L1',
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  stripe_current_period_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Sécurité : chaque utilisateur ne voit que son propre abonnement
ALTER TABLE abonnements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Lecture propre abonnement" ON abonnements
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Mise à jour propre abonnement" ON abonnements
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Insert propre abonnement" ON abonnements
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Trigger pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER abonnements_updated_at
  BEFORE UPDATE ON abonnements
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================================
-- Vue utile pour vérifier les abonnements depuis le dashboard
-- ============================================================
CREATE OR REPLACE VIEW abonnements_actifs AS
  SELECT
    a.user_id,
    u.email,
    a.plan,
    a.annee_licence,
    a.stripe_customer_id,
    a.stripe_current_period_end,
    a.created_at
  FROM abonnements a
  JOIN auth.users u ON u.id = a.user_id
  WHERE a.actif = true;
