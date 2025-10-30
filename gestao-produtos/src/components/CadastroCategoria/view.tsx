import { Check, BookOpenCheck, Plus, X } from "lucide-react";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import type { useCadastroCategoriaModel } from "./model";
import { useEffect } from "react";

export function CadastroCategoriaView({
  createCategory,
  handleCategoryNameChange,
  listCategorys,
  listCategory,
  deleteCategory,
}: ReturnType<typeof useCadastroCategoriaModel>) {
  useEffect(() => {
    listCategorys();
  }, []);

  return (
    <DialogContent className="sm:max-w-[700px]">
      <DialogHeader>
        <DialogTitle className="flex flex-row items-center gap-3">
          <span className="bg-purple-900/10 p-2 rounded-full">
            <BookOpenCheck className="text-purple-700" />
          </span>
          Cadastro de Categorias
        </DialogTitle>
        <DialogDescription>
          Faça o cadastro de novas categorias aqui.
        </DialogDescription>
      </DialogHeader>
      <div className="flex flex-row gap-4">
        <div className="w-[80%] gap-3">
          <Label className="text-slate-800 font-semibold mb-2">
            Nome da Categoria:
          </Label>
          <Input onChange={handleCategoryNameChange} name="name" />
        </div>
        <div className="flex items-center w-[20%] mt-4">
          <Button
            onClick={createCategory}
            className="bg-emerald-600 hover:bg-emerald-700 rounded-full cursor-pointer"
          >
            <Plus />
          </Button>
        </div>
      </div>
      <section>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Nome da Categoria</TableHead>
              <TableHead className="text-right">Opções</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {listCategory.map((category, index) => (
              <TableRow key={index}>
                <TableCell className="font-light">{category.name}</TableCell>
                <TableCell className="text-right">
                  <Button
                    onClick={() => deleteCategory(category.id)}
                    variant="outline"
                    className="text-red-700 rounded-full"
                  >
                    <X />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>
      <DialogFooter>
        <DialogClose>
          <Button className="bg-blue-600 hover:bg-blue-800 rounded-full cursor-pointer">
            <Check /> Ok
          </Button>
        </DialogClose>
      </DialogFooter>
    </DialogContent>
  );
}
