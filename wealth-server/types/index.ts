export interface JwtUser {
  user_id: string;
  role: "ADMIN" | "RELATIONSHIP_MANAGER" | "INVESTOR";
}

// USERS

export interface PublicUser {
  user_id: string;
  full_name: string;
  email: string;
  role: "ADMIN" | "RELATIONSHIP_MANAGER" | "INVESTOR";
}//returns this user to frontend without password hash

export interface users {
  user_id: string;
  full_name: string;
  email: string;
  password_hash: string;
  role: 'ADMIN' | 'RELATIONSHIP_MANAGER' | 'INVESTOR';
  created_at: Date;
}


// INVESTORS


export interface investors {
  investor_id: string;
  user_id: string;
  pan_number: string;
  demat_account: string;
  created_at: Date;
}


// EQUITY


export interface equity_market_prices {
  stock_symbol: string;
  company_name: string;
  current_price: number;
  day_change_percent: number;
  exchange: string;
  updated_at: Date;
}

export interface equity_holdings {
  id: number;
  investor_id: string;
  stock_symbol: string;
  quantity: number;
  avg_buy_price: number;
  current_market_price: number;
  exchange: string;
  updated_at: Date;
}

export interface equity_transactions {
  id: number;
  investor_id: string;
  stock_symbol: string;
  transaction_type: string;
  quantity: number;
  price: number;
  exchange: string;
  realized_gain: number;
  executed_at: Date;
}

export interface equity_watchlist {
  id: number;
  investor_id: string;
  stock_symbol: string;
  added_at: Date;
}

export interface equity_refresh_tokens {
  id: number;
  investor_id: string;
  token: string;
  expires_at: Date;
  created_at: Date;
}


// MUTUAL FUNDS


export interface mf_customers {
  customer_ref: string;
  full_name: string;
  email: string;
  pan_number: string;
  folio_number: string;
  created_at: Date;
}

export interface mf_schemes {
  scheme_code: string;
  scheme_name: string;
  amc_name: string;
  fund_category: string;
  risk_category: string;
  nav_value: number;
  nav_date: Date;
}

export interface mf_customer_funds {
  id: number;
  customer_ref: string;
  scheme_code: string;
  units: number;
  invested_amount: number;
  current_value: number;
  investment_date: Date;
}

export interface mf_sips {
  id: number;
  customer_ref: string;
  scheme_code: string;
  sip_amount: number;
  sip_status: string;
  start_date: Date;
  next_due_date: Date;
}

export interface mf_transactions {
  id: number;
  customer_ref: string;
  scheme_code: string;
  transaction_type: string;
  amount: number;
  units: number;
  redemption_status: string;
  executed_at: Date;
}


// REAL ESTATE


export interface re_properties {
  property_id: string;
  property_name: string;
  property_type: string;
  city: string;
  address: string;
  developer_name: string;
  current_price: number;
  appreciation_rate: number;
  created_at: Date;
}

export interface re_holdings {
  id: number;
  investor_id: string;
  property_id: string;
  purchase_price: number;
  current_value: number;
  ownership_percent: number;
  purchase_date: Date;
  created_at: Date;
}

export interface re_transactions {
  id: number;
  investor_id: string;
  property_id: string;
  transaction_type: string;
  amount: number;
  profit_loss: number;
  executed_at: Date;
}

export interface re_rentals {
  id: number;
  investor_id: string;
  property_id: string;
  monthly_rent: number;
  tenant_name: string;
  lease_start: Date;
  lease_end: Date;
  created_at: Date;
}


// MAPPING


export interface investor_mappings {
  investor_id: string;
  mf_customer_ref: string;
  created_at: Date;
}

export interface rm_investors {
  rm_user_id: string;
  investor_id: string;
}