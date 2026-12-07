import sneakers from "../../assets/logo.svg"
import menu from "../../assets/icon-menu.svg"
import cart from "../../assets/icon-cart.svg"
import avatar from "../../assets/image-avatar.png"
import style from "./header.module.css"
import close from "../../assets/icon-close.svg"
import { useState, useEffect, useRef } from "react"

import Popover from "./components/popoverCart/popover.jsx"

import { useSelector } from "react-redux"
export default function Header() {
    const headerRef = useRef(null);
    const logoRef = useRef(null);
    const actionsRef = useRef(null);
    const navMeasureRef = useRef(null);
    const navWidthRef = useRef(0)
    const [isCompact, setIsCompact] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    //es la barra de navegacion que estara solo si el tamaño alcanza 
    const navOpen = <nav ref={navMeasureRef}>
            <ul className={`text-preset-3 grey-500 ${style.ul}`}>
                <li>Collections</li>
                <li>Men</li>
                <li>Women</li>
                <li>about</li>
                <li>contact</li>
            </ul>
        </nav>
    //es el estado qeu nos ayudara a determinar si el button que abre el menu se abre como barra lateral
    const toogleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    const menuCompact = <button className={style.buttonMenu} aria-label="abrir menu" onClick={toogleMenu}>
        <img src={menu} alt="menu de la barra de navegacion" aria-hidden="true" />
    </button> 
        //aca analizamos el ancho y colocamos el observador para saber si desborda 
    useEffect(function(){
        const header = headerRef.current
        const updateHeaderMode = function(){
            const header = headerRef.current
            if(!header || !logoRef.current || !actionsRef.current){
                return
            }
            if (navMeasureRef.current) {
                navWidthRef.current = navMeasureRef.current.getBoundingClientRect().width
            }
            const navWidth = navWidthRef.current
            const logoWidth = logoRef.current.getBoundingClientRect().width;
            const actionsWidth = actionsRef.current.getBoundingClientRect().width;
            //obtenemos el gap mediante los styles
            const styles = window.getComputedStyle(header);
            const gap = Number.parseFloat(styles.gap) || 0;

            const requireWidth = logoWidth + actionsWidth + navWidth + gap*2
            const avalaibleWidth = header.clientWidth - 64 ;
            setIsCompact(requireWidth > avalaibleWidth)
            
        }
        const observer = new ResizeObserver(updateHeaderMode);
        observer.observe(header)
        return () => observer.disconnect();
    }, [])
    //esta constante nos ayudara a determinar cuantos elementos hay dentro del carrito
    const countElement = useSelector(function(state){
        const products =  state.cart.productosCarrito;
        if(products.length == 0){
            return 0
        }
        const amount = products.reduce(function(acum, element){
            return acum = acum + element.cantidad
        })
        return amount
    })
    //esta referencia se le enviara como prop al popover para que sepa donde esta el boton del carrito
    const buttonCartRef = useRef(null);
    //nos ayudara a identificar cuando el popover estara abierto o cerrado 
    const [popoverIsOpen, setPopoverIsOpen] = useState(false)
    function togglePopover(){
        setPopoverIsOpen(!popoverIsOpen)
    }
    

    
    return (
    <>
    {popoverIsOpen && <Popover buttonRef={buttonCartRef}></Popover>}

    {isMenuOpen  && (<>
    <div className={style.divMenuOpen} onClick={(e)=>{
        e.stopPropagation()
        setIsMenuOpen(false)
    }}>
        <nav className={style.navOpen}>
        <button className={style.buttonOpen} type="button" aria-label="cerrar menu" onClick={() => {setIsMenuOpen(false)}}>
            <img src={close} alt="" />
        </button>
            <ul style={{
                listStyle: "none"
            }} className={`text-preset-3 black bold ${style.ulMenuOpen}`}>
                <li>Collections</li>
                <li>Men</li>
                <li>Women</li>
                <li>about</li>
                <li>contact</li>
            </ul>
        </nav>
    </div>
    </>)}


    <header ref={headerRef} className={style.header}>
        {isCompact && menuCompact}
        <img ref={logoRef} className={style.logo} src={sneakers} alt="marca del producto"/>
        {!isCompact && navOpen}
        <div  ref={actionsRef} className={style.div}>
            <button onClick={togglePopover} ref={buttonCartRef} type="button" aria-label="abrir carrito" style={{position: "relative"}}>
                {countElement !== 0 && (<span style={{
                    borderRadius: "9999px",
                    backgroundColor: "var(--orange-500)",
                    color: "var(--white)",
                    fontSize: "12px",
                    position: "absolute",
                    top: "0px",
                    right: "0px"
                }}>{countElement}</span>)}
                <img className={style.cartImage} src={cart} alt="" aria-hidden="true"/>
            </button>
            <a className={style.a} href="#" aria-label="ir a perfil">
                <img className={style.imageAvatar} src={avatar} alt="foto de perfil del usuario" />
            </a>
        </div>
    </header>
    </>
  )
}
