import axios from "axios";

const BASE_URL = "https://codelang.vercel.app/";

export const api = axios.create({
  baseURL: BASE_URL,
});
