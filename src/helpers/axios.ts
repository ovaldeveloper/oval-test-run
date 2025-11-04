import axios, { AxiosResponse } from "axios";
import { alertActions } from "../redux/actions";
import { initializeStore } from "../redux/store";

const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

instance.interceptors.request.use(
  (config) => {
    const token = store.get("launchp_access_token");
    if (token) {
        config = {
            ...config,
            headers: {
                ...config.headers,
                ["Authorization"]: `${token}`
            }
        }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

const successHandler = (response: AxiosResponse<any, any>) => {
  return response;
};

const errorHandler = (error: { response: { status: any; }; }) => {
  const storage = initializeStore();
  const status = error.response.status;
  if (status === 401) {
    alert("Invalid login credentials. Try again later.")
    // storage.dispatch(alertActions.error("Error"));
    // triggerError(history);
  }
  return Promise.reject(error);
};

instance.interceptors.response.use(
  (response) => successHandler(response),
  (error) => errorHandler(error)
);

export default instance;
