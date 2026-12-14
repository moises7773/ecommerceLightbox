import "./designSystem.css"
import Headers from "./components/header/header.jsx"
import DetailsProduct from "./components/detailsProduct/detailsProduct.jsx"
import { useSelector } from "react-redux"
import ProductGallery from "./components/productGallery/productGallery.jsx"
import style from "./app.module.css"

function App(){
  const productDetails = useSelector(function(state){
    return state.products.productos
  })
  return(
  <>
  <Headers></Headers>
  <main className={style.main}>
    <ProductGallery imageJpg={productDetails[0].imagenJpg} imageThumbnail={productDetails[0].imagenThumbnail}></ProductGallery>
    <DetailsProduct product={productDetails}></DetailsProduct>
  </main>

  </>)
}
export default App