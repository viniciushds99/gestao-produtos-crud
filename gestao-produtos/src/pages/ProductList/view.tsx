import { CadastroCategoria } from "@/components/CadastroCategoria";
import { CadastroProduto } from "@/components/CadastroProduto";
import { DataTableProdutos } from "@/components/DataTableProdutos";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { DialogTrigger } from "@radix-ui/react-dialog";
import { Funnel, Package, Plus, Search } from "lucide-react";
import { motion } from "motion/react";
import type { useProductListModel } from "./model";

export const ProductListView = ({

}: ReturnType<typeof useProductListModel>) => {


  return (
    <motion.section
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6"
    >
      <Card className="h-[700px] border-none shadow-none">
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex flex-row items-center gap-3">
            <span className="bg-violet-900/10 p-2 rounded-full">
              <Package className="text-violet-700" />
            </span>
            <span className="text-xl text-slate-800">Lista de Produtos</span>
          </div>
          <div className="flex flex-row items-center w-[50%] justify-end gap-3">
            <div className="flex justify-end items-center gap-4 w-full">
              <div>
                <Button
                  variant="outline"
                  className="rounded-full cursor-pointer"
                >
                  <Funnel /> Filtros
                </Button>
              </div>
              <div>
                <Search className="text-violet-700" />
              </div>
              <Input placeholder="Buscar" className="w-[50%]" />
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="rounded-full">
                  <Plus /> Adicionar Produto
                </Button>
              </DialogTrigger>
              <CadastroProduto />
            </Dialog>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="rounded-full">
                  <Plus /> Categorias
                </Button>
              </DialogTrigger>
              <CadastroCategoria />
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="min-w-full">
            <DataTableProdutos />
          </div>
        </CardContent>
      </Card>
    </motion.section>
  );
};
