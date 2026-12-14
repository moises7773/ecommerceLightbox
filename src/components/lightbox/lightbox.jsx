import { useLightbox } from "../../contextLighbox/contextLightbox"
import ProductGallery from "../productGallery/productGallery"
import style from "./lightbox.module.css"
export default function Lightbox({imageThumbnail, imageJpg}){
    const {toggleLightbox} = useLightbox()
    return(<>
    <div className={style.divContainLightbox} onClick={(event)=>{event.stopPropagation()}}>
        <ProductGallery imageJpg={imageJpg} imageThumbnail={imageThumbnail} ligthBox={true}>
            <button onClick={toggleLightbox} className={style.button} type="button" aria-label="cerrar lightbox">
                <span className={style.closeLightbox}></span>
            </button>
        </ProductGallery>
    </div>
    </>)
}