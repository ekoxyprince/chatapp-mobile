import axios, { AxiosRequestConfig } from "axios";
import { persistor } from "../store/index";
export const base = "http://192.168.127.204:8081/api";
export type ErrorStateType = { isTrue: boolean; value: string };

export default class RestApi {
  constructor(private baseURL: string = base) {
    this.baseURL = baseURL;
  }
  private request = () => {
    const req = axios.create({
      baseURL: this.baseURL,
    });
    return req;
  };
  public fetch = (url: string, config?: AxiosRequestConfig) => {
    return this.request()
      .get(url, config)
      .then((res) => res.data)
      .catch((error) => {
        throw new Error(error.response.data.message || error.message);
      });
  };
  public post = (url: string, data: object, config?: AxiosRequestConfig) => {
    return this.request()
      .post(url, data, config)
      .then((res) => res.data)
      .catch((error) => {
        throw new Error(error.response.data.message || error.message);
      });
  };
  public patch = (url: string, data: object, config?: AxiosRequestConfig) => {
    return this.request()
      .patch(url, data, config)
      .then((res) => res.data)
      .catch((error) => {
        throw new Error(error.response.data.message || error.message);
      });
  };
  public delete = (url: string, config?: AxiosRequestConfig) => {
    return this.request()
      .delete(url, config)
      .then((res) => res.data)
      .catch((error) => {
        throw new Error(error.response.data.message || error.message);
      });
  };
}
