// Año dinámico
document.getElementById("year").textContent = new Date().getFullYear();

// Validación Bootstrap
(() => {
  "use strict";
  const forms = document.querySelectorAll(".needs-validation");
  Array.from(forms).forEach((form) => {
    form.addEventListener(
      "submit",
      (event) => {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        } else {
          event.preventDefault(); // demo
          alert("¡Gracias! Tu solicitud ha sido enviada.");
          const modal =
            bootstrap.Modal.getInstance(form.closest(".modal")) || null;
          modal && modal.hide();
          form.reset();
        }
        form.classList.add("was-validated");
      },
      false
    );
  });
})();