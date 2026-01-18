import {  safeParse, parse, pipe, string, toNumber } from "valibot";
import { toBoolean } from "../utils";
import { DraftProductSchema,ProductSchema,ProductsSchema, type Product } from "../types"
import axios from "axios";
type ProductData = {
    [k: string]: FormDataEntryValue;
}
export async function addProduct(data:ProductData) {
    try{
        const result = safeParse(DraftProductSchema,{...data,price:+data.price})
        if(result.success){
            const url = `${import.meta.env.VITE_API_URL}/api/products`;
            await axios.post(url,{
                name: result.output.name,
                price: result.output.price
            });
        }else{
            throw new Error('Datos no validos')
        }
    }catch(e){
        console.log(e)
    }
}

export async function getProducts(){
    try{
        const url = `${import.meta.env.VITE_API_URL}/api/products`
        const {data} = await axios.get(url);
        const result = safeParse(ProductsSchema,data.data)
        if(result.success){
            return result.output
        }else{
            throw new Error('Hubo un error...')
        }
    }catch(e){
        console.log(e);
    }
}

export async function getProductById(id:Product['id']){
    try{
        const {data} = await axios(`${import.meta.env.VITE_API_URL}/api/products/${id}`)
        const result = safeParse(ProductSchema,data.data)
        if(result.success){
            return result.output
        }else{
            throw new Error('Hubo un error...')
        }
    }catch(e){
        console.log(e);
    }
}

export async function updateProduct(data:ProductData,id:number){
    const numberSchema = pipe(string(),toNumber())
    try{
        const result = safeParse(ProductSchema,{
            id,
            name: data.name,
            price: parse(numberSchema,data.price),
            availability: toBoolean(data.availability.toString())
        })
        if(result.success){
            await axios.put(`${import.meta.env.VITE_API_URL}/api/products/${id}`,result.output)
        }else{
            throw new Error('Hubo un problema...')
        }
    }catch(e){
        console.log(e)
    }
}

export async function deleteProduct(id: Product['id']){
    try{
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
        await axios.delete(url);
    }catch(e){
        console.log(e);
    }
}

export async function updateAvailability(id:Product['id']){
    try{
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
        await axios.patch(url)
    }catch(e){
        console.log(e);
    }
}