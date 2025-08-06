

document.addEventListener("DOMContentLoaded", () => {
  const headerContainer = document.querySelector(".header-container");

  const secciones = [
    { href: "#catalogo", texto: "Catálogo" },
    { href: "#Nosotros", texto: "Nosotros" },
    { href: "#contacto", texto: "Contacto" },
  ];

  secciones.forEach(seccion => {
    const link = document.createElement("a");
    link.href = seccion.href;
    link.className = "contact-icon";
    link.textContent = seccion.texto;
    headerContainer.appendChild(link);
  });
});

    // Mobile menu toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Producto hover
    const productos = document.querySelectorAll('.producto');
    productos.forEach(producto => {
        producto.addEventListener('mouseenter', () => {
            producto.style.transform = 'translateY(-8px) scale(1.02)';
        });
        producto.addEventListener('mouseleave', () => {
            producto.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Filtro con menú desplegable funcional
    const filtro = document.getElementById('filtro-categoria');

    filtro.addEventListener('change', () => {
        const valor = filtro.value;
        productos.forEach(p => {
            if (valor === 'all' || p.classList.contains(valor)) {
                p.style.display = 'block';
            } else {
                p.style.display = 'none';
            }
        });
    });


    // Cerrar menú móvil al dar clic
    navLinks.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            navLinks.classList.remove('active');
        }
    });

const btnVolverArriba = document.getElementById("btnVolverArriba");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    btnVolverArriba.style.display = "flex";
  } else {
    btnVolverArriba.style.display = "none";
  }
});
btnVolverArriba.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.addEventListener("DOMContentLoaded", () => {
  const catalogo = document.querySelector(".productos-grid");
  const indicador = document.createElement("div");
  indicador.classList.add("scroll-indicator");
  indicador.innerHTML = "⇨ Desliza";
  catalogo.parentElement.style.position = "relative";
  catalogo.parentElement.appendChild(indicador);

  catalogo.addEventListener("scroll", () => {
    if (catalogo.scrollLeft > 20) {
      indicador.style.display = "none";
    }
  });
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Indicador de scroll en catálogo
document.addEventListener("DOMContentLoaded", () => {
  const catalogo = document.querySelector(".productos-grid");
  if (catalogo) {
    const indicador = document.createElement("div");
    indicador.classList.add("scroll-indicator");
    indicador.innerHTML = "⇨ Desliza";
    catalogo.parentElement.style.position = "relative";
    catalogo.parentElement.appendChild(indicador);
    catalogo.addEventListener("scroll", () => {
      if (catalogo.scrollLeft > 20) {
        indicador.style.display = "none";
      }
    });
  }
});


// Scroll suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

