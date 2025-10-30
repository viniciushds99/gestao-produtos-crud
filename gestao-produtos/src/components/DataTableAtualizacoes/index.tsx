import { useDataTableAtualizacoesModel } from "./model";
import { DataTableAtualizacoesView } from "./view";

export function DataTableAtualizacoes() {

  const methods = useDataTableAtualizacoesModel()

  return <DataTableAtualizacoesView {...methods}/>
}
