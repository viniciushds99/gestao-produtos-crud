import { useProductListModel } from "./model";
import { ProductListView } from "./view";

export const ProductList = () => {
    const methods = useProductListModel();

    return <ProductListView {...methods} />;
}