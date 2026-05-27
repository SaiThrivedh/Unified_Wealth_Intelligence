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
        eh.stock_symbol,
        eh.quantity,
        eh.avg_buy_price,
        mp.current_price,
        (eh.quantity * (mp.current_price - eh.avg_buy_price)) AS profit,
        ((mp.current_price - eh.avg_buy_price) / eh.avg_buy_price) * 100 AS profit_percent
     FROM equity_holdings eh
     JOIN equity_market_prices mp
     ON eh.stock_symbol = mp.stock_symbol
     WHERE eh.investor_id = $1`,
    [investorId]
  );

  return result.rows;
};


export const getTransactions = async (userId: string) => {
  const investorId = await getInvestorId(userId);
  if (!investorId) return [];

  const result = await client.query(
    `SELECT *
     FROM equity_transactions
     WHERE investor_id = $1
     ORDER BY executed_at DESC`,
    [investorId]
  );

  return result.rows;
};


export const getWatchlist = async (userId: string) => {
  const investorId = await getInvestorId(userId);
  if (!investorId) return [];

  const result = await client.query(
    `SELECT 
        ew.stock_symbol,
        mp.current_price
     FROM equity_watchlist ew
     JOIN equity_market_prices mp
     ON ew.stock_symbol = mp.stock_symbol
     WHERE ew.investor_id = $1`,
    [investorId]
  );

  return result.rows;
};



export const getSummary = async (userId: string) => {
  const investorId = await getInvestorId(userId);
  if (!investorId) return {};

  const result = await client.query(
    `SELECT 
        SUM(eh.quantity * eh.avg_buy_price) AS invested,
        SUM(eh.quantity * mp.current_price) AS current_value,
        SUM(eh.quantity * (mp.current_price - eh.avg_buy_price)) AS total_profit
     FROM equity_holdings eh
     JOIN equity_market_prices mp
     ON eh.stock_symbol = mp.stock_symbol
     WHERE eh.investor_id = $1`,
    [investorId]
  );

  return result.rows[0] || {};
};



export const getAllByUserId = async (userId: string) => {
  const [holdings, transactions, watchlist, summary] = await Promise.all([
    getHoldings(userId),
    getTransactions(userId),
    getWatchlist(userId),
    getSummary(userId),
  ]);

  return {
    holdings,
    transactions,
    watchlist,
    summary,
  };
};




export const getAllHoldings = async () => {
  const result = await client.query(`
    SELECT 
      eh.investor_id,
      eh.stock_symbol,
      eh.quantity,
      eh.avg_buy_price,
      mp.current_price,
      (eh.quantity * (mp.current_price - eh.avg_buy_price)) AS profit
    FROM equity_holdings eh
    JOIN equity_market_prices mp
    ON eh.stock_symbol = mp.stock_symbol
  `);

  return result.rows;
};


export const getAllTransactions = async () => {
  const result = await client.query(`
    SELECT *
    FROM equity_transactions
    ORDER BY executed_at DESC
  `);

  return result.rows;
};


export const getAllWatchlist = async () => {
  const result = await client.query(`
    SELECT 
      ew.investor_id,
      ew.stock_symbol,
      mp.current_price
    FROM equity_watchlist ew
    JOIN equity_market_prices mp
    ON ew.stock_symbol = mp.stock_symbol
  `);

  return result.rows;
};


export const getAllSummary = async () => {
  const result = await client.query(`
    SELECT 
      eh.investor_id,
      SUM(eh.quantity * eh.avg_buy_price) AS invested,
      SUM(eh.quantity * mp.current_price) AS current_value,
      SUM(eh.quantity * (mp.current_price - eh.avg_buy_price)) AS total_profit
    FROM equity_holdings eh
    JOIN equity_market_prices mp
    ON eh.stock_symbol = mp.stock_symbol
    GROUP BY eh.investor_id
  `);

  return result.rows;
};