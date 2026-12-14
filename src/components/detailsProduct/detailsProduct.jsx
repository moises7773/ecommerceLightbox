import minus from "../../assets/icon-minus.svg"
import plus from "../../assets/icon-plus.svg"
import cart from "../../assets/icon-cart.svg"
import style from "./details.module.css"
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTocart } from "../../redux/slices/cartSlice";

export default function DetailsProduct({product}){
    if(!product){
        throw new Error("se debe suministrar la prop product para que pueda renderizarse los detalles del producto");   
    }
    const [productCounter, setProducCounter] = useState(0)
    function increase (){
      
      setProducCounter((state) => {
        return state + 1
      })
    }
    function decrease(){
      
      setProducCounter((state)=>{
        if(state === 0 ){
          return state
        }
        return state - 1
      })
    }
    function addProductFromCart(event){
      event.preventDefault();
      if(productCounter === 0){
        return
      }
      dispatch(addTocart({
        nombre: productoDetails.nombre, 
        precio: productoDetails.precio,
        descuento: productoDetails.descuento,
        cantidad: productCounter
      }))
    }
    const dispatch = useDispatch();
  
    const productoDetails = product[0]
    const renderDescuento = <>
        <span style={{backgroundColor: "var(--grey-950)", borderRadius: "0.375rem", paddingInline: "0.5rem", paddingBlock: "2px"}} className="text-preset-3 bold white">{productoDetails.descuento}%</span>
        <del style={{marginLeft:"auto"}} className="text-preset-3 bold grey-500">{`$${productoDetails.precio}.00`}</del>
    </>

    return(
    <section className={style.sectionContain}>
        
        
        <header>
            <p className="text-preset-5 grey-500">Sneaker Company</p>
            <h1 className="text-preset-1 grey-950">{productoDetails.nombre}</h1>
        </header>
        
        
        <p className="text-preset-3 regular grey-500">{productoDetails.descripcion}</p>
        
        
        <div style={{display: "flex", gap: "1rem"}}>
            <data className="text-preset-2 grey-950" value={`${productoDetails.precio*(1 -productoDetails.descuento) }`}>{`$${productoDetails.precio*(1 - productoDetails.descuento/100)}.00`}</data>
            {productoDetails.descuento !== 0 &&  renderDescuento}
        </div>
        
        
        <form className={style.formContain} onSubmit={addProductFromCart}>
          <fieldset className={style.buttonContain}>
            <button type="button" aria-label="Disminuir cantidad" onClick={decrease}>
              <img src={minus} alt=""/>
            </button>
            
            <input type="number" name="quantity" value={productCounter} min="0" aria-label="Cantidad" readOnly/>
            
            <button type="button" aria-label="Aumentar cantidad" onClick={increase}>
              <img src={plus} alt=""/>
            </button>
          </fieldset>
            
          <button type="submit" className={style.submit}>
            <span className={style.cartIcon} aria-hidden="true" />
            Add to cart
          </button>
        </form>
    </section>)
}