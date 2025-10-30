import { Check, BookOpenCheck, X } from "lucide-react";
import { Button } from "../ui/button";
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { useEffect } from "react";
import type { useCadastroProdutoModel } from "./model";

export function CadastroProdutoView({
  listCategorys,
  listCategory,
  onSubmit,
  register,
  handleSubmit,
  handleCategoryChange,
  errors,
}: ReturnType<typeof useCadastroProdutoModel>) {
  useEffect(() => {
    listCategorys();
  }, []);

  return (
    <DialogContent className="sm:max-w-[450px]">
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogHeader>
          <DialogTitle className="flex flex-row items-center gap-3">
            <span className="bg-purple-900/10 p-2 rounded-full">
              <BookOpenCheck className="text-purple-700" />
            </span>
            Cadastro de Produtos
          </DialogTitle>
          <DialogDescription>
            Faça o cadastro de novos produtos aqui. Clique em salvar quando
            terminar.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 my-8">
          <div className="grid gap-3">
            <Label className="text-slate-800 font-semibold">
              Nome do Produto:
            </Label>
            <Input type="text" {...register("name")} />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}
          </div>
          <div className="grid gap-3">
            <Label className="text-slate-800">Descrição:</Label>
            <Input type="text" {...register("description")} />
            {errors.description && (
              <p className="text-red-500 text-sm">
                {errors.description.message}
              </p>
            )}
          </div>
          <div className="grid gap-3">
            <Label className="text-slate-800">Preço:</Label>
            <Input type="text" {...register("price")} />
            {errors.price && (
              <p className="text-red-500 text-sm">{errors.price.message}</p>
            )}
          </div>
          <div className="grid gap-3">
            <Label className="text-slate-800">Categoria:</Label>
            <Select onValueChange={handleCategoryChange}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Selecione uma Categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel className="text-slate-800">
                    Categorias
                  </SelectLabel>
                  {listCategory.map((category, index) => (
                    <SelectItem key={index} value={category.id.toString()}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            {errors.category && (
              <p className="text-red-500 text-sm">{errors.category.message}</p>
            )}
          </div>
          <div className="grid gap-3">
            <Label className="text-slate-800">Quantidade:</Label>
            <Input type="number" {...register("stockQuantity")} />
            {errors.stockQuantity && (
              <p className="text-red-500 text-sm">
                {errors.stockQuantity.message}
              </p>
            )}
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" className="rounded-full cursor-pointer">
              <X />
              Cancelar
            </Button>
          </DialogClose>
          <Button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-700 rounded-full cursor-pointer"
          >
            <Check /> Salvar
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
}
