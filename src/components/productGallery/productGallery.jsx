import { useEffect, useState } from "react"
import style from "./productGallery.module.css"
import { useLightbox } from "../../contextLighbox/contextLightbox.jsx";

export default function ProductGallery ({imageThumbnail, imageJpg, ligthBox = false, children = undefined}){
    const {toggleLightbox, activateLightbox} = useLightbox()

    useEffect(function(){
        console.log(activateLightbox);
        }, [activateLightbox])
    if(!imageThumbnail){
        throw new Error("las imagenes thumbnail estan vacias")
    }
    if(imageThumbnail.length !== 4){
        throw new Error ("las imagenes thumbnail son insuficientes estan vacias debes suministrar 4")
    }
    if(!imageJpg){
        throw new Error("las imagenes Jpg estan vacias, debes proporcionar imagenes thumbnail")
    }
    if(imageJpg.length !== 4){
        throw new Error ("las imagenes Jpg son insuficientes estan vacias debes suministrar 4")
    }

    
    const [selectedIndex, setSelectedIndex] = useState(0)
    //nos ayudara a aumetar el indice de las imagenes 
    function increaseIndex(event){
        event.stopPropagation()
        setSelectedIndex(function(state){
            return (state + 1) % imageJpg.length;

        })
    }
    //cambiara la imgen a la anterior
    function decreaseIndex(event){
        event.stopPropagation()
        setSelectedIndex(function(state){
            if(state === 0){
                return state
            }
            return state - 1
        })
    }
    //nos movera a un indice en especifico
    function goToIndex(index){
        setSelectedIndex(function(){
            return index
        })
    }

    //debemos hacer que cada imagen del figure (que depende del indice) siempre se coloque de forma correcta para que se vea lo mas optimo posible 
    function optimalImagePositioning(){
        const positionImg = {
            objectPosition: ""
        }
        switch (selectedIndex) {
            case 0:
                positionImg.objectPosition = "50% 65%"
                break;
            case 1:
                positionImg.objectPosition = "50% 10%"
                break;
            case 2:
                positionImg.objectPosition = "50% 10%"
                break;
            case 3:
                positionImg.objectPosition = "50% 30%"
                break
            default:
                throw new Error("el indice de selectedIndex es un valor que no esta entre 0 y 3 ");
                break;
        }
        return positionImg
    }

    //haremos una funcion que dara estilos a la barra de navegacion dependiendo de en que imagen nos encontremos
    function styleElementList(elmentIndex){
        if(typeof elmentIndex !== "number"){
            throw new Error("se debe proporcionar un parametro de tipo numerico, que represente la posicion de la imagen")
        }
        if(Math.abs(elmentIndex  - selectedIndex) === 0){
            const style = { 
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                backgroundColor: "var(--white)",
                opacity: 0.75,
                
                
            }
            return (<>
            <div style={style}></div>
            </>)
        } 
        else if(Math.abs(elmentIndex  - selectedIndex) === 1){
            const style = { 
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                backgroundColor: "var(--white)",
                opacity: 0.5,
                
            }
            return (<>
            <div style={style} aria-hidden="true"></div>
            </>)
        } 
    }
    
    return(<>
    <section className={style.sectionImage}aria-label="galeria del producto">
        {children}
        <figure className={style.figure} >
            <button className={`${style.decreaseButton} ${style.buttonFigure} ${ligthBox ? style.lightboxButtonLeft : "" }`} onClick={(event)=>{decreaseIndex(event)}} type="button" aria-label="ver imagen anterior"><span className={style.spanIzquierdo} aria-hidden="true"></span></button>
            <button onClick={!ligthBox ? toggleLightbox : undefined} className={style.principalbutton}><img style={optimalImagePositioning()} src={imageJpg[selectedIndex]} alt={`Sneaker edición limitada, vista ${selectedIndex + 1}`} /></button>
            <button className={`${style.increaseButton} ${style.buttonFigure} ${ligthBox ? style.lightboxButtonRight : "" }`} onClick={(event)=>{increaseIndex(event)}} type="button" aria-label="ver imagen siguiente"> <span className={style.spanDerecho} aria-hidden="true"></span> </button>
        </figure>
        <nav className={style.nav} aria-label="Miniaturas del producto">
            <ul className={style.imageGallery}>
                {imageThumbnail.map(function(element, indice){
                    return(
                    <li className={style.imageElement} key={indice} style={indice - selectedIndex === 0 ? {border: "2px solid var(--orange-500)"} : undefined }>
                         <button style={{cursor:"pointer"}} onClick={() => {goToIndex(indice)}} type="button" aria-label={`Ver imagen ${indice + 1} de ${imageThumbnail.length}`} aria-current={indice === selectedIndex ? "true" : undefined}>
                            <img src={element} alt="" />
                            {styleElementList(indice)}
                         </button>
                    </li>
                    )
                })}
            </ul>
        </nav>
    </section>
    </>)
}