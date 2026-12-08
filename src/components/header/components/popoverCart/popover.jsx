import { useDispatch, useSelector } from "react-redux"
import trash from "../../../../assets/icon-delete.svg"
import { useLayoutEffect, useRef, useState } from "react"
import style from "./popover.module.css"
import { removeProductToCart } from "../../../../redux/slices/cartSlice";

function Popover ({buttonRef}){
    const popoverRef = useRef(null);
    const productsOfCart = useSelector(function(state){
        return state.cart.productosCarrito
    })
    
    const allProducts = useSelector(function(state){
        return state.products.productos
    })
    const [positionPopoverState, setPositionPopover] = useState({top: 0, left: 0})
    useLayoutEffect(function(){
        if(!buttonRef.current || !popoverRef.current){
            return
        }
        //obtenemos las medidas del popover
        const popoverPosition = popoverRef.current.getBoundingClientRect();
        //obtenemos la posicion del button
        const buttonposition = buttonRef.current.getBoundingClientRect()
        const topPopover = buttonposition.top + buttonposition.height + 32
        const leftPopover = Math.min(buttonposition.left + (buttonposition.width/2) - (popoverPosition.width/2), window.innerWidth - popoverPosition.width - 16);
        const margin = (window.innerWidth - popoverPosition.width)/2;
        const idealLeft = (leftPopover < margin) ? (margin) : (leftPopover)
        setPositionPopover({top: topPopover, left: idealLeft})

    }, [])
    const StylePopoverPosition = {
        position: "absolute",
        top: `${positionPopoverState.top}px`,
        left: `${ positionPopoverState.left}px`,
    }
    //constante para funcionar
    const dispatch = useDispatch()

    //los dos tipos de renderizado que tendremos 
    if(productsOfCart.length === 0){
        return(
        <div style={StylePopoverPosition} ref={popoverRef} className={style.div}>
            <header>
                <h2  className={`text-preset-3 bold black ${style.h2}`}>Cart</h2>
            </header>
            <div  className={style.containUl}>
                <p style={{textAlign: "center"}} className={`text-preset-3 bold grey-500 `}>Your cart is empty.</p>
            </div>
        </div>
        )
    }else{
        return (
        <div style={StylePopoverPosition} ref={popoverRef} className={style.div}>
            <header>
                <h2 className={`text-preset-3 bold black ${style.h2}`}>Cart</h2>
            </header>
            
            <div className={style.containCart}>
                <ul className={style.containUl}>
                    {productsOfCart.map(function(element){
                        //ya sabemos que hay un producto en el carrito sin embago hay que acceder a la imagenThumbnail del producto que se encuentra en otro slice
                        //para eso buscaremos al mismo producto en productSOfCartlice
                        const productThumbnail = allProducts.find(function(elementProduct){
                            return elementProduct.nombre === element.nombre
                        })
                        return(
                            <li className={style.elementList} key={element.nombre}>
                                <img className={style.imageLi} src={productThumbnail.imagenThumbnail[0]} alt="" />
                                
                                <div>
                                    <h3 className="text-preset-3 regular grey-500">{element.nombre}</h3>
                                    <p>
                                        <data className="text-preset-3 regular grey-500" value={element.precio*(element.descuento/100)}>{`$${element.precio*(element.descuento/100)}   `}</data>
                                        <span className="text-preset-3 regular grey-500" aria-hidden="true">x</span>
                                        <data className="text-preset-3 regular black" value={element.precio*(1 - element.descuento/100)*element.cantidad}>{`   $${element.precio*(1 - element.descuento/100)*element.cantidad}`}</data>
                                    </p>
                                </div>

                                <button onClick={()=>{dispatch(removeProductToCart(element.nombre))}} className="" type="button" aria-label={`eliminar ${element.nombre} del carrito`}>
                                    <img src={trash} alt="" aria-hidden="true"/>
                                </button>
                            </li>)
                    })}
                </ul>
                <button className={style.buttonCheckout}>Checkout</button>
            </div>

        </div>)
    }

}

export default Popover