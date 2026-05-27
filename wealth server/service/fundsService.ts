import axios from "axios";

const BASE_URL = `${process.env.SIP_URL}/api/funds`;

// USER

export const fetchFundsDashboard = async (userId: string) => {
  try {
    const res = await axios.get(`${BASE_URL}/dashboard`, {
      headers: {
        "x-api-key": process.env.INTERNAL_API_KEY!,
        "x-user-id": userId
      }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch funds dashboard");
  }
};

export const fetchFundsHoldings = async (userId: string) => {
  try {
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

export const fetchFundsTransactions = async (userId: string) => {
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

export const fetchFundsSips = async (userId: string) => {
  try {
    const res = await axios.get(`${BASE_URL}/sips`, {
      headers: {
        "x-api-key": process.env.INTERNAL_API_KEY!,
        "x-user-id": userId
      }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch sips");
  }
};

export const fetchFundsSummary = async (userId: string) => {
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

export const fetchAllFundsHoldings = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/admin/holdings`, {
      headers: { "x-api-key": process.env.INTERNAL_API_KEY! }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch all holdings");
  }
};

export const fetchAllFundsTransactions = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/admin/transactions`, {
      headers: { "x-api-key": process.env.INTERNAL_API_KEY! }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch all transactions");
  }
};

export const fetchAllFundsSips = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/admin/sips`, {
      headers: { "x-api-key": process.env.INTERNAL_API_KEY! }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch all sips");
  }
};

export const fetchAllFundsSummary = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/admin/summary`, {
      headers: { "x-api-key": process.env.INTERNAL_API_KEY! }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch all summaries");
  }
};
