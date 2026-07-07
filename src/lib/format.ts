import type { StockStatus } from "@/types/fence";

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(value);

export const formatNumber = (value: number) =>
  new Intl.NumberFormat("ru-RU", {
    maximumFractionDigits: 1,
  }).format(value);

export const stockLabels: Record<StockStatus, string> = {
  in_stock: "В наличии",
  partial: "Частично",
  out_of_stock: "Нет в наличии",
  preorder: "Под заказ",
};

export const stockTone: Record<StockStatus, string> = {
  in_stock: "good",
  partial: "warning",
  out_of_stock: "danger",
  preorder: "muted",
};
