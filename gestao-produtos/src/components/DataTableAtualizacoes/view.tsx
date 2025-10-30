import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { useDataTableAtualizacoesModel } from "./model";
import { useEffect } from "react";

export function DataTableAtualizacoesView({
  showProductList,
  productListRecents
}: ReturnType<typeof useDataTableAtualizacoesModel>) {
  useEffect(() => {
    showProductList();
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
          {productListRecents.map((product, index) => (
            <TableRow key={index}>
              <TableCell className="gap-3">{product.name}</TableCell>
              <TableCell className="gap-3">{product.category.name}</TableCell>
              <TableCell className={`gap-3 ${product.stockQuantity <= 5 ? "text-red-700": null }`}>{product.stockQuantity}</TableCell>
              <TableCell className="gap-3">{product.price}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
