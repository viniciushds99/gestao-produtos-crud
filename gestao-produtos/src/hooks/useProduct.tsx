import { ProductContext } from "@/contexts/ProductContext";
import type { ProductContextData } from "@/types/ProductContextData";
import { useContext } from "react";

export const useProduct = (): ProductContextData => {
  const context = useContext(ProductContext);
  if (!context) throw new Error("useProduct deve ser usado dentro de um ProductProvider");
  return context;
};