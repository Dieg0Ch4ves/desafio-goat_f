import type { AxiosError } from "axios";
import api from "./client";
import type { ISupplierForm } from "../types/suppliers";

interface ErrorResponse {
  message?: string;
}

export async function handleGetSupplierByUser(id: string) {
  try {
    const response = await api.get(`/suppliers/get-by-user/${id}`);

    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>;
    throw new Error(
      axiosError.response?.data?.message || "Error fetching supplier data"
    );
  }
}

export async function handleCreateSupplier(
  userId: string,
  supplier: ISupplierForm
) {
  try {
    const response = await api.post(`/suppliers/${userId}`, supplier);

    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>;
    throw new Error(
      axiosError.response?.data?.message || "Error create supplier data"
    );
  }
}

export async function handleUpdateSupplier(
  id: string,
  supplier: ISupplierForm
) {
  try {
    const response = await api.put(`/suppliers/${id}`, supplier);

    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>;
    throw new Error(
      axiosError.response?.data?.message || "Error update supplier data"
    );
  }
}

export async function handleDeleteSupplier(id: string) {
  try {
    const response = await api.delete(`/suppliers/${id}`);

    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>;
    throw new Error(
      axiosError.response?.data?.message || "Error delete supplier data"
    );
  }
}
