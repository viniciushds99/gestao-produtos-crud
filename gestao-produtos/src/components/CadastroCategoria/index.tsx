import { useCadastroCategoriaModel } from "./model";
import { CadastroCategoriaView } from "./view";

export function CadastroCategoria() {
    const methods = useCadastroCategoriaModel();

  return <CadastroCategoriaView {...methods} />;
}
