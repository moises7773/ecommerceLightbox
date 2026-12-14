import { createSlice } from "@reduxjs/toolkit";
import thumbnail_1 from "../../assets/image-product-1-thumbnail.jpg"
import thumbnail_2 from "../../assets/image-product-2-thumbnail.jpg"
import thumbnail_3 from "../../assets/image-product-3-thumbnail.jpg"
import thumbnail_4 from "../../assets/image-product-4-thumbnail.jpg"
import imagen_1 from "../../assets/image-product-1.jpg"
import imagen_2 from "../../assets/image-product-2.jpg"
import imagen_3 from "../../assets/image-product-3.jpg"
import imagen_4 from "../../assets/image-product-4.jpg"
const productSlice = createSlice({
    name: "products",
    initialState: {
        productos: [
            {//solo por este proyecto las propiedades estaran en español 
            nombre: "Fall Limited Edition Sneakers",
            descripcion: "These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they’ll withstand everything the weather can offer.",
            precio: 250,
            //descuento siempre sera el valor que se descontara, no el valor final a pagar
            descuento: 50,
            imagenThumbnail: [thumbnail_1, thumbnail_2, thumbnail_3, thumbnail_4],
            imagenJpg: [imagen_1, imagen_2, imagen_3, imagen_4]
            }
        ]
    },
    reducers:{
        addProduct: function(state, action){
            /*la action debe verse de esta forma 
            {
            nombre:(nombre unico)
            descripcion: (texto)
            precio: (numero)
            descuento: (numero representando la cantidad a descontar en porcentaje)
            imagenthumbnail: (un array con al menos una imagen)
            imagenJpg:(un array con al menos una imagen)
            }*/
           const product = action.payload
           if(!product){
            throw new Error("No se recibió ningún producto");
           }
           if(!product.nombre || typeof product.nombre !== "string" || product.nombre.trim() === ""){
            throw new Error("el producto debe ser un nombre unico no vacio");
           }
           if(!product.descripcion){
            throw new Error("la descripcion debe ser un texto no vacio");
           }
            if (typeof product.precio !== "number" || product.precio < 0) {
                throw new Error("El precio debe ser un número no negativo");
            }
            if( !Array.isArray(product.imagenThumbnail) || product.imagenThumbnail.length === 0){
                throw new Error("debes enviar al menos una imagen thumbnail");
            }
            if(!Array.isArray(product.imagenJpg) || product.imagenJpg.length === 0){
                throw new Error("debes enviar al menos una imagen de calidad");
            }
            if (typeof product.descuento !== "number" || product.descuento < 0 || product.descuento > 100){{
                throw new Error("El descuento debe ser un porcentaje entre 0 y 100");
            }}

            const productExist = state.productos.some(function(elemento){
                return (elemento.nombre === product.nombre)
            })
            if(productExist){
                throw new Error("el nombre del producto ya existe");
            }
            state.productos.push(product)
        }
    }
})

export const {addProduct} = productSlice.actions;
export default productSlice.reducer