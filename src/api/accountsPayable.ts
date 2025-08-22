import type { AxiosError } from "axios";
import type { IAccountPayableForm } from "../types/accountPayable";
import api from "./client";

interface ErrorResponse {
  message?: string;
}

export async function handleGetAccountPayableBySupplier(supplierId: string) {
  try {
    const response = await api.get(
      `/accounts-payable/get-by-supplier/${supplierId}`
    );

    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>;
    throw new Error(
      axiosError.response?.data?.message ||
        "Error fetching account payable data"
    );
  }
}

export async function handleGetAccountPayableById(supplierId: string) {
  try {
    const response = await api.get(`/accounts-payable/${supplierId}`);

    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>;
    throw new Error(
      axiosError.response?.data?.message ||
        "Error fetching account payable data"
    );
  }
}

export async function handleCreateAccountPayable(
  accountPayable: IAccountPayableForm
) {
  try {
    const response = await api.post(`/accounts-payable`, accountPayable);

    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>;
    throw new Error(
      axiosError.response?.data?.message || "Error create account payable data"
    );
  }
}

export async function handleUpdateAccountPayable(
  id: string,
  accountPayable: IAccountPayableForm
) {
  try {
    const response = await api.put(`/accounts-payable/${id}`, accountPayable);

    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>;
    throw new Error(
      axiosError.response?.data?.message || "Error update account payable data"
    );
  }
}

export async function handleDeleteAccountPayable(id: string) {
  try {
    const response = await api.delete(`/accounts-payable/${id}`);

    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>;
    throw new Error(
      axiosError.response?.data?.message || "Error delete account payable data"
    );
  }
}
