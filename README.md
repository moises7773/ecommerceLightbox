# Frontend Mentor - E-commerce product page solution

This is a solution to the [E-commerce product page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/ecommerce-product-page-UPsZ9MJp6). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Open a lightbox gallery by clicking on the large product image
- Switch the large product image by clicking on the small thumbnail images
- Add items to the cart
- View the cart and remove items from it


### Links

- Solution URL: [https://github.com/moises7773/ecommerceLightbox.git]
- Live Site URL: [https://ecommerce-lightbox.vercel.app/]

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- CSS Modules
- Flexbox
- Mobile-first workflow
- [React](https://reactjs.org/) - Biblioteca de JavaScript utilizada para construir la interfaz y gestionar el estado de la aplicación.

### What I learned

Durante este proyecto reforcé mi comprensión sobre la gestión de estado global en React mediante Context API. Creé un contexto para controlar si el lightbox está activo y poder compartir ese estado entre los componentes que lo necesitan.

```jsx
const LightboxContext = createContext();

export function LightBoxProvider({ children }) {
  const [activateLightbox, setActivateLightbox] = useState(false);

  function toggleLightbox() {
    setActivateLightbox((previous) => !previous);
  }

  return (
    <LightboxContext.Provider value={{ activateLightbox, toggleLightbox }}>
      {children}
    </LightboxContext.Provider>
  );
}
```

También aprendí a observar cambios de estado con `useEffect` y a identificar problemas ocasionados por la propagación de eventos. Al colocar el mismo `onClick` en un botón y en su contenedor padre, la función se ejecutaba dos veces: una vez en el botón y otra cuando el evento llegaba al padre. Como consecuencia, el estado volvía a su valor inicial.

```jsx
<figure onClick={toggleLightbox}>
  <button onClick={toggleLightbox}>
    Abrir imagen
  </button>
</figure>
```

La solución fue decidir cuál elemento debía manejar el evento, o detener la propagación cuando fuera necesario.

```jsx
<button
  onClick={(event) => {
    event.stopPropagation();
    toggleLightbox();
  }}
>
  Abrir imagen
</button>
```

Además, comprendí que `children` no se renderiza automáticamente en un componente. Es necesario recibirlo como prop y colocarlo explícitamente con `{children}` dentro del JSX.

```jsx
export default function ProductGallery({ children }) {
  return (
    <section>
      {children}
    </section>
  );
}
```

Finalmente, aprendí que la propiedad `opacity` afecta tanto al elemento como a todos sus hijos. Para crear el fondo oscuro del lightbox sin volver transparente la galería, utilicé un color de fondo con transparencia en vez de aplicar `opacity` al contenedor.

```css
.divContainLightbox {
  background-color: color-mix(
    in srgb,
    var(--black) 70%,
    transparent
  );
}
```

### Continued development

En futuros proyectos quiero seguir practicando la organización de componentes reutilizables y el manejo de estados compartidos con Context API. También deseo profundizar en accesibilidad, especialmente en el control del foco del teclado dentro de modales o lightboxes.

Me gustaría mejorar la estructura de mis estilos, usar con mayor seguridad las propiedades de CSS relacionadas con posicionamiento y continuar practicando el manejo de eventos en React para evitar comportamientos inesperados por la propagación de eventos.

### Useful resources

- [React - Passing Props to a Component](https://react.dev/learn/passing-props-to-a-component) - Me ayudó a entender cómo funcionan las props y cómo renderizar `children` dentro de componentes reutilizables.
- [React - useEffect](https://react.dev/reference/react/useEffect) - Fue útil para comprender cómo ejecutar código cuando cambia un valor del estado.
- [MDN - Event bubbling](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling) - Me ayudó a entender por qué un evento puede ejecutarse también en los elementos padres.
- [MDN - opacity](https://developer.mozilla.org/en-US/docs/Web/CSS/opacity) - Me permitió comprender por qué la opacidad aplicada al contenedor también afecta a sus elementos hijos.

### AI Collaboration

Durante este proyecto utilicé ChatGPT como apoyo para depurar comportamientos de React y CSS.

Lo utilicé para identificar por qué el estado del lightbox parecía no cambiar al usar `toggleLightbox`, para comprender la propagación de eventos entre un botón y su elemento padre, y para encontrar una solución al problema de opacidad del lightbox.

También lo utilicé para aclarar cómo funciona la prop `children` en React y cómo renderizar contenido adicional, como el botón de cierre, dentro de un componente reutilizable. La ayuda fue útil para entender el motivo de los errores y no solo aplicar una solución.

## Author

- Frontend Mentor - [moises7773](https://www.frontendmentor.io/profile/moises7773)

## Acknowledgments

Agradezco a Frontend Mentor por proporcionar el reto y los recursos visuales del proyecto. También agradezco a ChatGPT por el apoyo durante el proceso de depuración y aprendizaje.