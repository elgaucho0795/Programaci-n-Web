// Espera a que todo el contenido del HTML se haya cargado
document.addEventListener("DOMContentLoaded", () => {

  // --- 1. Selección de Elementos ---
  // Obtenemos todos los slides en un array
  const slides = document.querySelectorAll(".slide");
  // Obtenemos los botones
  const prevBtn = document.querySelector(".boton-prev");
  const nextBtn = document.querySelector(".boton-next");
  // Obtenemos el contenedor de los puntos
  const dotsContainer = document.querySelector(".dots-container");

  // --- 2. Variables de Estado ---
  // 'slideIndex' rastrea en qué slide estamos. Empezamos en el 0 (el primero).
  let slideIndex = 0;

  // --- 3. Crear los Puntos de Navegación ---
  // Creamos un punto por cada slide que tengamos
  slides.forEach((slide, index) => {
    // Creamos un elemento <span>
    const dot = document.createElement("span");
    // Le añadimos la clase "dot"
    dot.classList.add("dot");
    // Le añadimos un atributo 'data-index' para saber a qué slide corresponde
    dot.setAttribute("data-index", index);
    // Añadimos un "escuchador" de clics al punto
    dot.addEventListener("click", () => {
      // Cuando se haga clic, muestra el slide correspondiente a ese índice
      mostrarSlide(index);
    });
    // Añadimos el punto al contenedor
    dotsContainer.appendChild(dot);
  });

  // Guardamos todos los puntos que acabamos de crear en una variable
  const dots = document.querySelectorAll(".dot");

  // --- 4. La Función Principal ---
  // Esta función se encarga de mostrar un slide específico
  function mostrarSlide(index) {
    
    // --- Lógica de "carrusel infinito" ---
    // Si el índice es mayor que el último slide, vuelve al primero
    if (index >= slides.length) {
      slideIndex = 0;
    } 
    // Si el índice es menor que el primero, ve al último
    else if (index < 0) {
      slideIndex = slides.length - 1;
    } 
    // Si no, solo actualiza el índice
    else {
      slideIndex = index;
    }

    // --- Actualización Visual ---
    
    // 1. Ocultar TODOS los slides
    slides.forEach(slide => {
      slide.classList.remove("active");
    });

    // 2. Quitar la clase "active" de TODOS los puntos
    dots.forEach(dot => {
      dot.classList.remove("active");
    });

    // 3. Mostrar SOLO el slide actual (añadiendo la clase "active")
    slides[slideIndex].classList.add("active");

    // 4. Resaltar SOLO el punto actual (añadiendo la clase "active")
    dots[slideIndex].classList.add("active");
  }

  // --- 5. Event Listeners para las Flechas ---
  
  // Al hacer clic en "siguiente"
  nextBtn.addEventListener("click", () => {
    // Muestra el siguiente slide (índice actual + 1)
    mostrarSlide(slideIndex + 1);
  });

  // Al hacer clic en "anterior"
  prevBtn.addEventListener("click", () => {
    // Muestra el slide anterior (índice actual - 1)
    mostrarSlide(slideIndex - 1);
  });

  // --- 6. Mostrar el primer slide al cargar la página ---
  mostrarSlide(slideIndex);
});