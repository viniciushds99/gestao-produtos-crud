import { api } from "@/services/HttpRequest";
import type { Category } from "@/types/Category";
import { useState } from "react";
import toast from "react-hot-toast";

export const useCadastroCategoriaModel = () => {
  const [categoryName, setCategoryName] = useState<string>('');
  const [listCategory, setListCategory] = useState<Category[]>([]);

  const handleCategoryNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCategoryName(e.target.value);
  };

  async function createCategory() {
    try {
      await api
        .post("categorys/create", {
          name: categoryName,
        })
        .then((res) => {
          if (res.status == 201 || res.status == 200) {
            toast.success("Categoria cadastrada com sucesso!");
            setListCategory((prev) => [...prev, res.data]);
            setCategoryName('');
          }
        });
    } catch (error) {
      toast.error("Erro ao cadastrar usuário.");
    }
  }

  async function listCategorys() {
    try {
      const response = await api.get("categorys/list");
      if (response.status == 201 || response.status == 200) setListCategory(response.data);
    } catch (error) {
      toast.error("Erro ao listar categorias.");
    }
  }

  async function deleteCategory(id: number) {
    try {
      await api.delete(`categorys/${id}`);
      setListCategory((prev) => prev.filter((category) => category.id !== id));
    } catch (error) {
      toast.error("Erro ao deletar categoria.");
    }
  }

  return {
    createCategory,
    handleCategoryNameChange,
    listCategorys,
    listCategory,
    deleteCategory
  };
};
