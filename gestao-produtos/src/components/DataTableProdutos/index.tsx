import { useDataTableProdutosModel } from "./model";
import { DataTableProdutosView } from "./view";

export function DataTableProdutos() {

  const methods = useDataTableProdutosModel()

  return <DataTableProdutosView {...methods}/>
}
