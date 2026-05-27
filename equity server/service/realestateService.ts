import client from "../utility/pgManager";

const getInvestorId = async (userId: string): Promise<string | null> => {
  const res = await client.query(
    "SELECT investor_id FROM investors WHERE user_id = $1",
    [userId]
  );

  if (!res.rows.length) return null;
  return res.rows[0].investor_id;
};

export const getHoldings = async (userId: string) => {
  const investorId = await getInvestorId(userId);
  if (!investorId) return [];

  const result = await client.query(
    `SELECT 
        rp.property_name,
        rp.city,
        rh.purchase_price,
        rh.current_value,
        (rh.current_value - rh.purchase_price) AS profit,
        ((rh.current_value - rh.purchase_price) / rh.purchase_price) * 100 AS profit_percent
     FROM re_holdings rh
     JOIN re_properties rp
     ON rh.property_id = rp.property_id
     WHERE rh.investor_id = $1`,
    [investorId]
  );

  return result.rows;
};

export const getRentals = async (userId: string) => {
  const investorId = await getInvestorId(userId);
  if (!investorId) return [];

  const result = await client.query(
    `SELECT 
        property_id,
        monthly_rent,
        tenant_name
     FROM re_rentals
     WHERE investor_id = $1`,
    [investorId]
  );

  return result.rows;
};

export const getTransactions = async (userId: string) => {
  const investorId = await getInvestorId(userId);
  if (!investorId) return [];

  const result = await client.query(
    `SELECT *
     FROM re_transactions
     WHERE investor_id = $1
     ORDER BY created_at DESC`,
    [investorId]
  );

  return result.rows;
};

export const getSummary = async (userId: string) => {
  const investorId = await getInvestorId(userId);
  if (!investorId) return {};

  const result = await client.query(
    `SELECT 
        SUM(purchase_price) AS invested,
        SUM(current_value) AS current_value,
        SUM(current_value - purchase_price) AS profit
     FROM re_holdings
     WHERE investor_id = $1`,
    [investorId]
  );

  return result.rows[0] || {};
};

export const getAllByUserId = async (userId: string) => {
  const [holdings, rentals, transactions, summary] = await Promise.all([
    getHoldings(userId),
    getRentals(userId),
    getTransactions(userId),
    getSummary(userId),
  ]);

  return {
    holdings,
    rentals,
    transactions,
    summary,
  };
};

export const getAllHoldings = async () => {
  const result = await client.query(`
    SELECT 
      rh.investor_id,
      rp.property_name,
      rp.city,
      rh.purchase_price,
      rh.current_value,
      (rh.current_value - rh.purchase_price) AS profit
    FROM re_holdings rh
    JOIN re_properties rp
    ON rh.property_id = rp.property_id
  `);

  return result.rows;
};

export const getAllRentals = async () => {
  const result = await client.query(`
    SELECT *
    FROM re_rentals
  `);

  return result.rows;
};

export const getAllTransactions = async () => {
  const result = await client.query(`
    SELECT *
    FROM re_transactions
    ORDER BY created_at DESC
  `);

  return result.rows;
};

export const getAllSummary = async () => {
  const result = await client.query(`
    SELECT 
      investor_id,
      SUM(purchase_price) AS invested,
      SUM(current_value) AS current_value,
      SUM(current_value - purchase_price) AS profit
    FROM re_holdings
    GROUP BY investor_id
  `);

  return result.rows;
};