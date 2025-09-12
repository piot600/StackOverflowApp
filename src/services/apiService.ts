import axios from "axios";

const BASE_URL =
  import.meta.env.MODE === "development"
    ? "/api" // dev → proxy
    : "https://codelang.vercel.app/api";

export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});
