import "./designSystem.css"
import Headers from "./components/header/header.jsx"
import DetailsProduct from "./components/detailsProduct/detailsProduct.jsx"
import { useSelector } from "react-redux"
function App(){
  const productDetails = useSelector(function(state){
    return state.products.productos
  })
  return(
  <>
  <Headers></Headers>
  <DetailsProduct product={productDetails}></DetailsProduct>
  </>)
}
export default App