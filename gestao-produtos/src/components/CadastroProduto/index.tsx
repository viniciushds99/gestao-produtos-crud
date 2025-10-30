import { useCadastroProdutoModel } from "./model";
import { CadastroProdutoView } from "./view";


export function CadastroProduto() {
  const methods = useCadastroProdutoModel();

  return <CadastroProdutoView {...methods} />;
}
