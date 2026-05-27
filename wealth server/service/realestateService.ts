import axios from "axios";

const BASE_URL = `${process.env.REAL_ESTATE_URL}/api/real-estate`;

// USER

export const fetchRealEstateDashboard = async (userId: string) => {
  try {
    const res = await axios.get(`${BASE_URL}/dashboard`, {
      headers: {
        "x-api-key": process.env.INTERNAL_API_KEY!,
        "x-user-id": userId
      }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch real estate dashboard");
  }
};

export const fetchRealEstateHoldings = async (userId: string) => {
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

export const fetchRealEstateRentals = async (userId: string) => {
  try {
    const res = await axios.get(`${BASE_URL}/rentals`, {
      headers: {
        "x-api-key": process.env.INTERNAL_API_KEY!,
        "x-user-id": userId
      }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch rentals");
  }
};

export const fetchRealEstateTransactions = async (userId: string) => {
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

export const fetchRealEstateSummary = async (userId: string) => {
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

export const fetchAllRealEstateHoldings = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/admin/holdings`, {
      headers: { "x-api-key": process.env.INTERNAL_API_KEY! }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch all holdings");
  }
};

export const fetchAllRealEstateRentals = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/admin/rentals`, {
      headers: { "x-api-key": process.env.INTERNAL_API_KEY! }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch all rentals");
  }
};

export const fetchAllRealEstateTransactions = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/admin/transactions`, {
      headers: { "x-api-key": process.env.INTERNAL_API_KEY! }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch all transactions");
  }
};

export const fetchAllRealEstateSummary = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/admin/summary`, {
      headers: { "x-api-key": process.env.INTERNAL_API_KEY! }
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.message || "Failed to fetch all summary");
  }
};