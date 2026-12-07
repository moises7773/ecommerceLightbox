import { useSelector } from "react-redux"
import trash from "../../../../assets/icon-delete.svg"
import { useLayoutEffect, useRef, useState } from "react"
import style from "./popover.module.css"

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
        const leftPopover = buttonposition.left + (buttonposition.width/2) - (popoverPosition.width/2);
        const margin = (window.innerWidth - popoverPosition.width)/2;
        const idealLeft = (leftPopover + popoverPosition.width > window.innerWidth) ? (margin) : (leftPopover)
        setPositionPopover({top: topPopover, left: idealLeft})

    }, [])
    const StylePopoverPosition = {
        position: "absolute",
        top: `${positionPopoverState.top}px`,
        left: `${ positionPopoverState.left}px`,
    }

    //los dos tipos de renderizado que tendremos 
    if(productsOfCart.length === 0){
        return(
        <div style={StylePopoverPosition} ref={popoverRef} className={style.div}>
            <header>
                <h2  className={`text-preset-3 bold black ${style.h2}`}>Cart</h2>
            </header>
            <div  className={style.containUl}>
                <p className={`text-preset-3 bold grey-500 `}>Your cart is empty.</p>
            </div>
        </div>
        )
    }else{
        return (
        <div style={StylePopoverPosition} ref={popoverRef} className={style.div}>
            <header>
                <h2 className={`text-preset-3 bold black ${style.h2}`}>Cart</h2>
            </header>
            
            <div>
                <ul className={style.containUl}>
                {productsOfCart.map(function (element) {
                    return (
                    <li key={element.nombre}>
                        {element.nombre}
                    </li>
                    );
                })}
                </ul>
            </div>

        </div>)
    }

}

export default Popover