import type { AxiosError } from "axios";
import api from "./client";

interface ErrorResponse {
  message?: string;
}

export async function handleGetUserById(id: string) {
  try {
    const response = await api.get(`/auth/${id}`);

    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>;
    throw new Error(
      axiosError.response?.data?.message || "Erro ao buscar usuário"
    );
  }
}

export async function handleGetAllUsers() {
  try {
    const response = await api.get(`/auth/all`);

    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>;
    throw new Error(
      axiosError.response?.data?.message || "Erro ao buscar todos os usuários"
    );
  }
}

export async function handleDeleteUserById(id: string) {
  try {
    const response = await api.delete(`/auth/${id}`);

    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>;
    throw new Error(
      axiosError.response?.data?.message || "Erro ao deletar usuário"
    );
  }
}

export async function handleActivateUserByToken(token: string) {
  try {
    const response = await api.patch(`/auth/activate?token=${token}`);

    return response;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>;
    throw new Error(
      axiosError.response?.data?.message || "Erro ao ativar usuário"
    );
  }
}

export async function handleForgotPassword(email: string) {
  try {
    const response = await api.post(`/auth/forgot-password`, {
      email,
    });

    return response;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>;
    throw new Error(
      axiosError.response?.data?.message ||
        "Erro ao requisitar redefinição de senha"
    );
  }
}

export async function handleResetPassword(token: string, newPassword: string) {
  try {
    const response = await api.patch(`/auth/reset-password`, {
      token,
      newPassword,
    });

    return response;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>;
    throw new Error(
      axiosError.response?.data?.message || "Erro na redefinição de senha"
    );
  }
}
