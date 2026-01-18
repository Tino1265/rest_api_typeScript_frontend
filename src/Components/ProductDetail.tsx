import { deleteProduct } from "../services/ProductService"
import type { Product } from "../types"
import { formatCurrency } from "../utils"
import {Form, redirect, useFetcher, useNavigate, type ActionFunctionArgs} from 'react-router-dom'

type ProductDetailProps = {
    product: Product
}
export async function action({params}:ActionFunctionArgs){
    if(params.id !==undefined){
        await deleteProduct(+params.id);
    }
    return redirect('/')
}
export default function ProductDetail({product}:ProductDetailProps) {
    const isAvailable= product.availability;
    const navigate = useNavigate()
    const fetcher = useFetcher();
  return (
    <>
            <tr className="border-b ">
                <td className="p-3 text-lg text-gray-800">
                    {product.name}
                </td>
                <td className="p-3 text-lg text-gray-800">
                    {formatCurrency(product.price)}
                </td>
                <td className="p-3 text-lg text-gray-800">
                    <fetcher.Form method="post">
                        <button type="submit" name="id" value={product.id}
                        className={`${isAvailable?'text-black':'text-red-600'} rounded-lg p-2 text-sm uppercase
                        font-bold w-full border border-black hover:cursor-pointer`}>
                            {isAvailable?'Disponible':'No Disponible'}
                        </button>
                    </fetcher.Form>
                </td>
                <td className="p-3 text-lg text-gray-800 ">
                    <div className="flex gap-2 items-center">
                        <button onClick={()=>navigate(`/productos/${product.id}/editar`)}
                        className="bg-indigo-600 text-white rounded-lg w-full p-2 uppercase
                        text-xs text-center font-bold cursor-pointer
                        "
                        >
                            Editar
                        </button>
                        <Form
                            className="w-full"
                            method="POST"
                            action={`/productos/${product.id}/eliminar`}
                            onSubmit={(e)=>{
                                if(!confirm('Eliminar?')){
                                    e.preventDefault()
                                }
                            }}
                        >
                            <input
                            className="bg-red-600 text-white rounded-lg w-full p-2 uppercase
                            text-xs text-center font-bold cursor-pointer
                            "
                            type="submit"
                            value={'Eliminar'}
                            ></input>
                        </Form>
                    </div>
                </td>
        </tr> 
    </>
  )
}
