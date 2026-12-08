import {createSlice} from "@reduxjs/toolkit"

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        productosCarrito: [
            //cada que enviemos un producto al carrito tendremos que definir el nombre del producto
            //su precio, su descuento y la cantidad a enviar
            {
                nombre: "Fall Limited Edition Sneakers",
                precio: 250,
                descuento: 50,
                cantidad: 1, 
            }
        ]
    }, 
    reducers:{
            addTocart: function(state, action){
                        const producto = action.payload;
                        if (!producto) {
                            throw new Error("No se recibió ningún producto");
                        }
                        if (!producto.nombre) {
                            throw new Error("El producto necesita un nombre unico");
                        }
                        if (typeof producto.precio !== "number" || producto.precio < 0) {
                            throw new Error("El precio debe ser un número no negativo");
                        }
                        if (!Number.isInteger(producto.cantidad) || producto.cantidad <= 0) {
                            throw new Error("La cantidad debe ser un entero positivo");
                        }

                        const indexExist = state.productosCarrito.findIndex(function(element){
                            return(element.nombre === producto.nombre)
                        });
                        if(indexExist !== -1){
                            state.productosCarrito[indexExist].cantidad = producto.cantidad;
                        }else{

                            state.productosCarrito.push(producto);
                        }

                        },
        removeProductToCart: function(state, action){//esta action tendra en el payload el nombre del producto para poder eliminarlo 
            const id = action.payload;
            if (id === undefined || id === null) {
                throw new Error("Debes proporcionar el nombre del producto");
            }
            const existe = state.productosCarrito.some(
                producto => producto.nombre === id
            );
            if (!existe) {
                throw new Error("El producto que intentas eliminar no existe");
            }
            state.productosCarrito = state.productosCarrito.filter(function(element){
                return (element.nombre !== action.payload)
            })
        }
    }
})

export const{removeProductToCart, addTocart} = cartSlice.actions
export default cartSlice.reducer