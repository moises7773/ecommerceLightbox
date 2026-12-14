import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {Provider} from "react-redux"
import store from './redux/store.js'
import {LightBoxProvider} from "./contextLighbox/contextLightbox.jsx"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LightBoxProvider>
      <Provider store={store}>
        <App />
      </Provider>
    </LightBoxProvider>
  </StrictMode>,
)
