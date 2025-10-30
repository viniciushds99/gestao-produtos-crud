import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  PackageOpen,
  OctagonAlert,
  ArrowsUpFromLine,
  ChartSpline,
  Search,
  Funnel,
} from "lucide-react";
import { motion } from "motion/react";
import type { useDashboardModel } from "./model";
import { useEffect } from "react";
import { DataTableAtualizacoes } from "@/components/DataTableAtualizacoes";

export const DashboardView = ({
  productListCount,
  productListStockQuantity,
  showProductList,
  productListCreateCount
}: ReturnType<typeof useDashboardModel>) => {

useEffect(() => {
    showProductList();
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, x: -100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6"
    >
      <div className="flex flex-row justify-center w-full gap-6 m-4">
        <Card className="w-[15%] h-48 border-none shadow-none">
          <CardHeader className="flex flex-row items-center gap-3">
            <span className="bg-violet-900/10 p-2 rounded-full">
              <PackageOpen className="text-violet-700" />
            </span>
            <span className="text-slate-800">Total de Produtos</span>
          </CardHeader>
          <CardContent>
            <span className="text-4xl font-bold text-slate-800">{productListCount}</span>
          </CardContent>
        </Card>
        <Card className="w-[15%] h-48 border-none shadow-none">
          <CardHeader className="flex flex-row items-center gap-3">
            <span className="bg-violet-900/10 p-2 rounded-full">
              <OctagonAlert className="text-violet-700" />
            </span>
            <span className="text-slate-800">Baixo estoque</span>
          </CardHeader>
          <CardContent>
            <span className="text-4xl font-bold text-slate-800">{productListStockQuantity}</span>
          </CardContent>
        </Card>
        <Card className="w-[15%] h-48 border-none shadow-none">
          <CardHeader className="flex flex-row items-center gap-3">
            <span className="bg-violet-900/10 p-2 rounded-full">
              <ArrowsUpFromLine className="text-violet-700" />
            </span>
            <span className="text-slate-800">Entrou no estoque</span>
          </CardHeader>
          <CardContent>
            <span className="text-4xl font-bold text-slate-800">{productListCreateCount}</span>
          </CardContent>
        </Card>
      </div>
      <Card className="h-[470px] border-none shadow-none">
        <CardHeader className="flex flex-row items-center gap-3">
          <span className="bg-violet-900/10 p-2 rounded-full">
            <ChartSpline className="text-violet-700" />
          </span>
          <span className="text-xl text-slate-800">Atividades recentes</span>
        </CardHeader>
        <CardContent>
          <div className="flex justify-end items-center gap-4 mb-4">
            <div>
              <Button variant="outline" className="rounded-full cursor-pointer">
                <Funnel /> Filtros
              </Button>
            </div>
            <div>
              <Search className="text-violet-700" />
            </div>
            <Input placeholder="Buscar" className="w-[20%]" />
          </div>
            <DataTableAtualizacoes  /> 
        </CardContent>
      </Card>
    </motion.section>
  );
};
