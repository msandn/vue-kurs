import axios, {type AxiosResponse} from "axios";

const API_URL = "http://localhost:8000/api";

export const getOrders = () => {
  return axios.get(`${API_URL}/orders`)
  .then((response: AxiosResponse) => {
    console.log(response.data)
    return response.data
  });
};
