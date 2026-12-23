document.addEventListener("DOMContentLoaded", () => {
  const botonMenu = document.querySelector(".boton-menu");
  const menuPrincipal = document.querySelector(".navegacion-principal");
  if (botonMenu && menuPrincipal) {
    const cerrarMenu = () => {
      menuPrincipal.classList.remove("menu-abierto");
      botonMenu.setAttribute("aria-expanded", "false");
      botonMenu.setAttribute("aria-label", "Abrir menú de navegación");
    };

    botonMenu.addEventListener("click", () => {
      const estaAbierto = botonMenu.getAttribute("aria-expanded") === "true";
      menuPrincipal.classList.toggle("menu-abierto", !estaAbierto);
      botonMenu.setAttribute("aria-expanded", String(!estaAbierto));
      botonMenu.setAttribute(
        "aria-label",
        estaAbierto ? "Abrir menú de navegación" : "Cerrar menú de navegación"
      );
    });

    menuPrincipal.querySelectorAll("a").forEach((enlace) => {
      enlace.addEventListener("click", cerrarMenu);
    });
    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape") cerrarMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 620) cerrarMenu();
    });
  }

  const formulario = document.querySelector("#formulario-publicacion");
  if (formulario) {
    const campos = [
      {
        elemento: formulario.querySelector("#nombre-plato"),
        mensaje: "Escribe un nombre de al menos 3 caracteres."
      },
      {
        elemento: formulario.querySelector("#descripcion-plato"),
        mensaje: "Añade una descripción de al menos 10 caracteres."
      },
      {
        elemento: formulario.querySelector("#categoria"),
        mensaje: "Selecciona una categoría."
      },
      {
        elemento: formulario.querySelector("#imagen-plato"),
        mensaje: "Selecciona una fotografía del plato."
      }
    ];

    const resultado = formulario.querySelector("#resultado-formulario");

    const validarCampo = (campo) => {
      const elemento = campo.elemento;
      const contenedorMensaje = document.getElementById(`${elemento.id}-error`);
      let mensaje = "";
      if (elemento.validity.valueMissing) {
        mensaje = campo.mensaje;
      }
      else if (elemento.id === "nombre-plato" && elemento.value.trim().length < 3) {
        mensaje = "El nombre debe contener al menos 3 caracteres y no estar vacío.";
      }
      else if (elemento.id === "descripcion-plato" && elemento.value.trim().length < 10) {
        mensaje = "La descripción debe contener al menos 10 caracteres.";
      }
      else if (elemento.id === "imagen-plato" && elemento.files.length > 0) {
        const archivo = elemento.files[0];
        if (!archivo.type.startsWith("image/")) {
          mensaje = "El archivo seleccionado debe ser una imagen.";
        }
      }

      elemento.setCustomValidity(mensaje);
      elemento.classList.toggle("campo-invalido", Boolean(mensaje));
      elemento.setAttribute("aria-invalid", String(Boolean(mensaje)));
      if (contenedorMensaje) contenedorMensaje.textContent = mensaje;
      return !mensaje;
    };

    campos.forEach((campo) => {
      campo.elemento.addEventListener("input", () => {
        validarCampo(campo);
        if (resultado) resultado.textContent = "";
      });
      campo.elemento.addEventListener("change", () => validarCampo(campo));
      campo.elemento.addEventListener("blur", () => validarCampo(campo));
    });

    formulario.addEventListener("submit", (evento) => {
      const resultados = campos.map(validarCampo);
      const formularioValido = resultados.every(Boolean) && formulario.checkValidity();

      if (!formularioValido) {
        evento.preventDefault();
        if (resultado) resultado.textContent = "Revisa los campos señalados antes de publicar.";
        const primerInvalido = campos.find((campo) => !campo.elemento.validity.valid);
        if (primerInvalido) {
          primerInvalido.elemento.focus();
          primerInvalido.elemento.reportValidity();
        }
        return;
      }

      evento.preventDefault();
      if (resultado) {
        resultado.textContent = "¡Perfecto! La publicación está lista para enviarse.";
      }
    });
  }

  const botonVistaPrevia = document.querySelector("#vista-previa");
  const modal = document.querySelector("#modal-publicacion");

  if (botonVistaPrevia && modal && formulario) {
    const nombre = document.querySelector("#nombre-plato");
    const descripcion = document.querySelector("#descripcion-plato");
    const categoria = document.querySelector("#categoria");
    const imagen = document.querySelector("#imagen-plato");

    botonVistaPrevia.addEventListener("click", () => {
      document.querySelector("#vista-nombre").textContent = nombre.value.trim() || "Nombre del plato";
      document.querySelector("#vista-descripcion").textContent = descripcion.value.trim() || "Aquí aparecerá la descripción de tu plato.";
      document.querySelector("#vista-categoria").textContent = categoria.value || "Sin categoría seleccionada";
      document.querySelector("#vista-imagen-nombre").textContent = imagen.files.length ? `Imagen seleccionada: ${imagen.files[0].name}` : "Todavía no has seleccionado una imagen.";
      if (typeof modal.showModal === "function") modal.showModal();
    });

    document.querySelector("#cerrar-modal").addEventListener("click", () => {
      modal.close();
      botonVistaPrevia.focus();
    });

    modal.addEventListener("click", (evento) => {
      if (evento.target === modal) modal.close();
    });
  }
});