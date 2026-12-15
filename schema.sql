-- Schema PostgreSQL do JuntosConta (preparado para casal/família e multi-casais)
CREATE TABLE IF NOT EXISTS households (
    id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL, -- Ex: 'Casa Pedro & Renata'
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS payment_methods (
    id SERIAL PRIMARY KEY,
    household_id INT NOT NULL REFERENCES households(id) ON DELETE CASCADE,
    name VARCHAR(80) NOT NULL,
    type VARCHAR(20) NOT NULL DEFAULT 'CREDIT_CARD',
    fortnight INT NOT NULL DEFAULT 1,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    UNIQUE(household_id, name)
);

CREATE TABLE IF NOT EXISTS recurring_rules (
    id SERIAL PRIMARY KEY,
    household_id INT NOT NULL REFERENCES households(id) ON DELETE CASCADE,
    title VARCHAR(120) NOT NULL,
    category VARCHAR(30) NOT NULL, -- 'INCOME', 'FIXED', 'CONSIGNED'
    fortnight INT NOT NULL DEFAULT 1,
    default_amount NUMERIC(12, 2) NOT NULL,
    start_month VARCHAR(7) NOT NULL, -- 'YYYY-MM'
    end_month VARCHAR(7),
    active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS recurring_value_overrides (
    id SERIAL PRIMARY KEY,
    recurring_rule_id INT NOT NULL REFERENCES recurring_rules(id) ON DELETE CASCADE,
    effective_month VARCHAR(7) NOT NULL, -- 'YYYY-MM'
    amount NUMERIC(12, 2) NOT NULL,
    UNIQUE(recurring_rule_id, effective_month)
);

CREATE TABLE IF NOT EXISTS installment_purchases (
    id SERIAL PRIMARY KEY,
    household_id INT NOT NULL REFERENCES households(id) ON DELETE CASCADE,
    description VARCHAR(150) NOT NULL,
    payment_method_id INT NOT NULL REFERENCES payment_methods(id),
    installment_amount NUMERIC(12, 2) NOT NULL,
    total_installments INT NOT NULL,
    start_month VARCHAR(7) NOT NULL, -- 'YYYY-MM'
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS monthly_entries (
    id SERIAL PRIMARY KEY,
    household_id INT NOT NULL REFERENCES households(id) ON DELETE CASCADE,
    reference_month VARCHAR(7) NOT NULL, -- 'YYYY-MM'
    fortnight INT NOT NULL, -- 1 ou 2
    entry_type VARCHAR(20) NOT NULL, -- 'INCOME' ou 'EXPENSE'
    title VARCHAR(150) NOT NULL,
    amount NUMERIC(12, 2) NOT NULL,
    is_paid BOOLEAN NOT NULL DEFAULT FALSE,
    paid_at TIMESTAMP,
    paid_by VARCHAR(100), -- Opcional: registrar quem marcou como pago no casal
    is_overdue BOOLEAN NOT NULL DEFAULT FALSE
);
