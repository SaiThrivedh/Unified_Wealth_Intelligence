import axios from "axios";

const BASE_URL = `${process.env.EQUITY_URL}/api/equity`;

// USER

export const fetchEquityDashboard = async (userId: string) => {
  try {
    const res = await axios.get(`${BASE_URL}/dashboard`, {
      headers: {
        "x-api-key": process.env.INTERNAL_API_KEY!,
        "x-user-id": userId
      }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch dashboard");
  }
};

export const fetchEquityHoldings = async (userId: string) => {
  try {
    console.log("service equity")
    const res = await axios.get(`${BASE_URL}/holdings`, {
      headers: {
        "x-api-key": process.env.INTERNAL_API_KEY!,
        "x-user-id": userId
      }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch holdings");
  }
};

export const fetchEquityTransactions = async (userId: string) => {
  try {
    const res = await axios.get(`${BASE_URL}/transactions`, {
      headers: {
        "x-api-key": process.env.INTERNAL_API_KEY!,
        "x-user-id": userId
      }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch transactions");
  }
};

export const fetchEquityWatchlist = async (userId: string) => {
  try {
    const res = await axios.get(`${BASE_URL}/watchlist`, {
      headers: {
        "x-api-key": process.env.INTERNAL_API_KEY!,
        "x-user-id": userId
      }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch watchlist");
  }
};

export const fetchEquitySummary = async (userId: string) => {
  try {
    const res = await axios.get(`${BASE_URL}/summary`, {
      headers: {
        "x-api-key": process.env.INTERNAL_API_KEY!,
        "x-user-id": userId
      }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch summary");
  }
};

// ADMIN

export const fetchAllEquityHoldings = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/admin/holdings`, {
      headers: { "x-api-key": process.env.INTERNAL_API_KEY! }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch all holdings");
  }
};

export const fetchAllEquityTransactions = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/admin/transactions`, {
      headers: { "x-api-key": process.env.INTERNAL_API_KEY! }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch all transactions");
  }
};

export const fetchAllEquityWatchlist = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/admin/watchlist`, {
      headers: { "x-api-key": process.env.INTERNAL_API_KEY! }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch all watchlist");
  }
};

export const fetchAllEquitySummary = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/admin/summary`, {
      headers: { "x-api-key": process.env.INTERNAL_API_KEY! }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch all summary");
  }
};