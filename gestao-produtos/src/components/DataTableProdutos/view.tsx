import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "../ui/button";
import { BookOpenCheck, Check, Pen, X } from "lucide-react";
import type { useDataTableProdutosModel } from "./model";
import { useEffect } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export function DataTableProdutosView({
  showProductList,
  register,
  handleSubmit,
  errors,
  handleCategoryChange,
  onSubmit,
  productList,
  deleteProduct,
  listCategorys,
  listCategory,
  getProduct,
}: ReturnType<typeof useDataTableProdutosModel>) {
  useEffect(() => {
    showProductList();
    listCategorys();
  }, []);

  return (
    <div className="max-h-[600px] overflow-auto rounded-md border-none">
      <Table className="min-w-full border-collapse">
        <TableHeader>
          <TableRow>
            <TableHead>Nome do Produto</TableHead>
            <TableHead>Categoria</TableHead>
            <TableHead>Quantidade</TableHead>
            <TableHead>Preço</TableHead>
            <TableHead>Gerenciar</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {productList.map((product, index) => (
            <TableRow key={index}>
              <TableCell className="gap-3">{product.name}</TableCell>
              <TableCell className="gap-3">{product.category.name}</TableCell>
              <TableCell
                className={`gap-3 ${
                  product.stockQuantity <= 5 ? "text-red-700" : null
                }`}
              >
                {product.stockQuantity}
              </TableCell>
              <TableCell className="gap-3">{product.price}</TableCell>
              <TableCell>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      onClick={() => getProduct(product.id)}
                      className="text-blue-700 rounded-full"
                    >
                      <Pen />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[450px]">
                    <form onSubmit={handleSubmit((data) => onSubmit(product.id, data))}>
                      <DialogHeader>
                        <DialogTitle className="flex flex-row items-center gap-3">
                          <span className="bg-purple-900/10 p-2 rounded-full">
                            <BookOpenCheck className="text-purple-700" />
                          </span>
                          Atualização de Produto
                        </DialogTitle>
                        <DialogDescription>
                          Atualize determinado produto aqui. Clique em salvar
                          quando terminar.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 my-8">
                        <div className="grid gap-3">
                          <Label className="text-slate-800 font-semibold">
                            Nome do Produto:
                          </Label>
                          <Input
                            type="text"
                            defaultValue={product?.name}
                            {...register("name")}
                          />
                          {errors.name && (
                            <p className="text-red-500 text-sm">
                              {errors.name.message}
                            </p>
                          )}
                        </div>
                        <div className="grid gap-3">
                          <Label className="text-slate-800">Descrição:</Label>
                          <Input
                            type="text"
                            defaultValue={product?.description}
                            {...register("description")}
                          />
                          {errors.description && (
                            <p className="text-red-500 text-sm">
                              {errors.description.message}
                            </p>
                          )}
                        </div>
                        <div className="grid gap-3">
                          <Label className="text-slate-800">Preço:</Label>
                          <Input
                            type="text"
                            defaultValue={product?.price}
                            {...register("price")}
                          />
                          {errors.price && (
                            <p className="text-red-500 text-sm">
                              {errors.price.message}
                            </p>
                          )}
                        </div>
                        <div className="grid gap-3">
                          <Label className="text-slate-800">Categoria:</Label>
                          <Select onValueChange={handleCategoryChange} defaultValue={product?.category?.id?.toString() ?? ""}>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Selecione uma Categoria" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                <SelectLabel className="text-slate-800">
                                  Categorias
                                </SelectLabel>
                                {listCategory.map((category, index) => (
                                  <SelectItem
                                    key={index}
                                    value={category.id.toString()}
                                  >
                                    {category.name}
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                          {errors.category && (
                            <p className="text-red-500 text-sm">
                              {errors.category.message}
                            </p>
                          )}
                        </div>
                        <div className="grid gap-3">
                          <Label className="text-slate-800">Quantidade:</Label>
                          <Input
                            type="number"
                            defaultValue={product?.stockQuantity}
                            {...register("stockQuantity")}
                          />
                          {errors.stockQuantity && (
                            <p className="text-red-500 text-sm">
                              {errors.stockQuantity.message}
                            </p>
                          )}
                        </div>
                        <div className="grid gap-3">
                          <Label className="text-slate-800">Quantidade:</Label>
                          <Input
                            type="number"
                            defaultValue={product?.stockQuantity}
                            {...register("stockQuantity")}
                          />
                          {errors.stockQuantity && (
                            <p className="text-red-500 text-sm">
                              {errors.stockQuantity.message}
                            </p>
                          )}
                        </div>
                      </div>
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button
                            variant="outline"
                            className="rounded-full cursor-pointer"
                          >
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
                </Dialog>
                <Button
                  onClick={() => deleteProduct(product.id)}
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
    </div>
  );
}
