import config from "./config.ts";
import axios from "axios";
import type { AxiosResponse, Method } from "axios";
// import { UserStore } from "../Storages/userStore/UserStore.jsx";

interface ErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
}

interface ValidationError {
  name: string;
  errors: string[];
}

/**
 * This method use to send the request and recieve respone
 * From server
 * @param {string} url - just the last path
 * @param {string} method - HTTP method
 * @param {object} data - request payload
 * @returns as JSON Data
 * @author HengZinToo
 * @since 05/08/2026
 */
export const request = async (
  url: string = "",
  method: Method = "GET",
  data: any = {},
  signal?: AbortSignal,
) => {
  let headers = "application/json";
  if (data instanceof FormData) {
    headers = "multipart/form-data";
  }

  // Check if the method is GET (case-insensitive)
  const isGet = method.toUpperCase() === "GET";

  return axios({
    url: config.base_url + url,
    method: method,
    [isGet ? 'params' : 'data']: data,
    signal,
    headers: {
      Accept: "application/json",
      "Content-Type": headers,
    },
  })
    .then((res: AxiosResponse) => {
      return {
        ...res,
        status: 200,
      };
    })
    .catch((err) => {
      if (axios.isCancel(err) || err?.code === 'ERR_CANCELED') {
        throw err;
      }

      const response = err.response;
      console.log("Test Response: ", err);

      const errorData: ErrorResponse = response?.data;
      console.log(errorData);

      switch (response?.status) {
        case 401: {
          return {
            message: response.data?.message || response.statusText,
            status: response.status,
            type: "error",
          };
        }
        case 422: {
          const errors: ValidationError[] = [];
          if (errorData && errorData.errors) {
            Object.keys(errorData.errors).forEach((field) => {
              if (errorData.errors && errorData.errors[field]) {
                errors.push({
                  name: field,
                  errors: [errorData.errors[field][0]],
                });
              }
            });
          }
          return errors;
        }
        case 500: {
          return {
            message: "Please contact Admin",
            status: response.status,
          };
        }
        default: {
          return {
            message: errorData?.message || "An unexpected error occurred",
            status: response?.status || 500,
          };
        }
      }
    });
};
