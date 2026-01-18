import { NavLink,Form, useActionData, type ActionFunctionArgs, redirect } from "react-router-dom";
import ErrorMessage from "../Components/ErrorMessage";
import { addProduct } from "../services/ProductService";
import ProductForm from "../Components/ProductForm";

export async function action({request}:ActionFunctionArgs){
  const formData = Object.fromEntries(await request.formData());
  let error = '';
  if(Object.values(formData).includes('')){
    error='Todos los campos son obligatorios'
  }
  if(error.length){
    return error;
  }
  await addProduct(formData);
  return redirect('/')
}
export default function NewProduct() {
  const error = useActionData() as string;
  return (
    <>
      <div className="flex justify-between">
          <h2 className="text-4xl text-slate-500 font-black">Registrar Productos</h2>
          <NavLink to={'/'} className='rounded-md bg-indigo-600 p-3
          text-sm font-bold text-white shadow-sm hover:bg-indigo-500
          '>Volver a Productos</NavLink>
      </div>
      {error&&(
        <ErrorMessage>{error}</ErrorMessage>
      )}
      <Form
      method="post"
    className="mt-10"      
>
 
    <ProductForm />
    <input
      type="submit"
      className="mt-5 w-full bg-indigo-600 p-2 text-white font-bold text-lg cursor-pointer rounded"
      value="Registrar Producto"
    />
</Form>
    </>
  )
}
