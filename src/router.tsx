import { createBrowserRouter } from "react-router-dom";
import Layout from "./layouts/Layout";
import { loader as editProductLoader,action as editProducAction } from "./views/EditProduct";
import Products, { loader as productsLoader } from "./views/Products";
import NewProduct, {action as newProductAction} from "./views/NewProduct";
import EditProduct from "./views/EditProduct";
import { action as deleteProductAction } from "./Components/ProductDetail";
import { action as updateAvailabilityAction } from "./views/Products";
export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout/>,
        children: [
            {
                index: true,
                element: <Products/>,
                action: updateAvailabilityAction,
                loader: productsLoader,
            },
            {
                path:'/productos/nuevo',
                element:<NewProduct/>,
                action: newProductAction
            },
            {
                path: '/productos/:id/editar', //ROA Pattern - RESOURCE-ORIENTED DESIGN
                element: <EditProduct/>,
                action: editProducAction,
                loader:editProductLoader
            },{
                path: '/productos/:id/eliminar',
                action: deleteProductAction
            }
        ]
    }
])