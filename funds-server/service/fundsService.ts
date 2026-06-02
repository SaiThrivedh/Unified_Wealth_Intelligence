import client from "../utility/pgManager";

const getCustomerRef = async (userId: string): Promise<string | null> => {
  const investorRes = await client.query(
    "SELECT investor_id FROM investors WHERE user_id = $1",
    [userId]
  );
  if (!investorRes.rows.length) return null;
  const investorId = investorRes.rows[0].investor_id;

  const mappingRes = await client.query(
    "SELECT mf_customer_ref FROM investor_mappings WHERE investor_id = $1",
    [investorId]
  );
  if (!mappingRes.rows.length) return null;
  return mappingRes.rows[0].mf_customer_ref;
};

export const getHoldings = async (userId: string) => {
  const customerRef = await getCustomerRef(userId);
  if (!customerRef) return [];

  const result = await client.query(
    `SELECT 
        mcf.id,
        mcf.scheme_code,
        ms.scheme_name,
        ms.amc_name,
        ms.fund_category,
        ms.risk_category,
        mcf.units,
        mcf.invested_amount,
        mcf.current_value,
        (mcf.current_value - mcf.invested_amount) AS profit,
        CASE 
          WHEN mcf.invested_amount > 0 THEN ((mcf.current_value - mcf.invested_amount) / mcf.invested_amount) * 100 
          ELSE 0 
        END AS profit_percent
     FROM mf_customer_funds mcf
     JOIN mf_schemes ms ON mcf.scheme_code = ms.scheme_code
     WHERE mcf.customer_ref = $1`,
    [customerRef]
  );

  return result.rows;
};

export const getTransactions = async (userId: string) => {
  const customerRef = await getCustomerRef(userId);
  if (!customerRef) return [];

  const result = await client.query(
    `SELECT 
        mt.id,
        mt.scheme_code,
        ms.scheme_name,
        mt.transaction_type,
        mt.amount,
        mt.units,
        mt.redemption_status,
        mt.executed_at
     FROM mf_transactions mt
     JOIN mf_schemes ms ON mt.scheme_code = ms.scheme_code
     WHERE mt.customer_ref = $1
     ORDER BY mt.executed_at DESC`,
    [customerRef]
  );

  return result.rows;
};

export const getSips = async (userId: string) => {
  const customerRef = await getCustomerRef(userId);
  if (!customerRef) return [];

  const result = await client.query(
    `SELECT 
        msip.id,
        msip.scheme_code,
        ms.scheme_name,
        msip.sip_amount,
        msip.sip_status,
        msip.start_date,
        msip.next_due_date
     FROM mf_sips msip
     JOIN mf_schemes ms ON msip.scheme_code = ms.scheme_code
     WHERE msip.customer_ref = $1`,
    [customerRef]
  );

  return result.rows;
};

export const getSummary = async (userId: string) => {
  const customerRef = await getCustomerRef(userId);
  if (!customerRef) return {};

  const result = await client.query(
    `SELECT 
        COALESCE(SUM(invested_amount), 0) AS invested,
        COALESCE(SUM(current_value), 0) AS current_value,
        COALESCE(SUM(current_value - invested_amount), 0) AS total_profit
     FROM mf_customer_funds
     WHERE customer_ref = $1`,
    [customerRef]
  );

  return result.rows[0] || {};
};

export const getAllByUserId = async (userId: string) => {
  const [holdings, transactions, sips, summary] = await Promise.all([
    getHoldings(userId),
    getTransactions(userId),
    getSips(userId),
    getSummary(userId),
  ]);

  return {
    holdings,
    transactions,
    sips,
    summary,
  };
};

// ADMIN

export const getAllHoldings = async () => {
  const result = await client.query(`
    SELECT 
      mcf.customer_ref,
      mcf.scheme_code,
      ms.scheme_name,
      mcf.units,
      mcf.invested_amount,
      mcf.current_value
    FROM mf_customer_funds mcf
    JOIN mf_schemes ms ON mcf.scheme_code = ms.scheme_code
  `);

  return result.rows;
};

export const getAllTransactions = async () => {
  const result = await client.query(`
    SELECT 
      mt.customer_ref,
      mt.scheme_code,
      ms.scheme_name,
      mt.transaction_type,
      mt.amount,
      mt.units,
      mt.executed_at
    FROM mf_transactions mt
    JOIN mf_schemes ms ON mt.scheme_code = ms.scheme_code
    ORDER BY mt.executed_at DESC
  `);

  return result.rows;
};

export const getAllSips = async () => {
  const result = await client.query(`
    SELECT 
      msip.customer_ref,
      msip.scheme_code,
      ms.scheme_name,
      msip.sip_amount,
      msip.sip_status,
      msip.start_date,
      msip.next_due_date
    FROM mf_sips msip
    JOIN mf_schemes ms ON msip.scheme_code = ms.scheme_code
  `);

  return result.rows;
};

export const getAllSummary = async () => {
  const result = await client.query(`
    SELECT 
      customer_ref,
      COALESCE(SUM(invested_amount), 0) AS invested,
      COALESCE(SUM(current_value), 0) AS current_value,
      COALESCE(SUM(current_value - invested_amount), 0) AS total_profit
    FROM mf_customer_funds
    GROUP BY customer_ref
  `);

  return result.rows;
};
