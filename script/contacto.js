/* validaciones para formulario */

const validators = {
  nombre: (val) => val.trim().length >= 2 || "Ingresa al menos 2 caracteres.",
  apellido: (val) => val.trim().length >= 2 || "Ingresa al menos 2 caracteres.",
  email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) || "Correo no válido.",
  telefono: (val) => val.trim() === "" || /^[0-9+\-\s()]{7,20}$/.test(val.trim()) || "Teléfono no válido.",
  mensaje: (val) => val.trim().length >= 5 || "Escriba un mensaje màs largo y màs claro."
};

/* valido contenido del nombre */
const validarNombre = (val) => {
  // Normaliza espacios múltiples y recorta extremos
  const limpio = val.replace(/\s+/g, " ").trim();

  if (limpio.length < 2) {
    return "Ingresa al menos 2 caracteres.";
  }

  // Letras (incluye acentos y ñ), espacios simples, guiones o apóstrofes
  const regexNombre = /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ]+(?:[ '\-][A-Za-zÁÉÍÓÚÜáéíóúüÑñ]+)*$/;

  if (!regexNombre.test(limpio)) {
    return "Ingresa un nombre válido sin números ni símbolos.";
  }

  return true;
};


function validarCampo(input) {
  const key = input.name || input.id;
  const check = validators[key];
  if (!check) return true;

  const resultado = check(input.value);
  const errorMsg = resultado === true ? "" : resultado;
  input.setCustomValidity(errorMsg);

  let msgEl = input.parentElement.querySelector(".error-msg");
  if (!msgEl) {
    msgEl = document.createElement("small");
    msgEl.className = "error-msg";
    input.parentElement.appendChild(msgEl);
  }
  msgEl.textContent = errorMsg;
  return resultado === true;
}



if (form) {
  const inputs = form.querySelectorAll("input");

  inputs.forEach((input) => {
    input.addEventListener("input", () => validarCampo(input));
    input.addEventListener("blur", () => validarCampo(input));
  });

  nombreInput.addEventListener("input", () => {
  nombreInput.value = nombreInput.value.replace(/^\s+/, "").replace(/\s{2,}/g, " ");
  validarCampo(nombreInput);
});

  form.addEventListener("submit", (e) => {
    const valido = Array.from(inputs).every((input) => validarCampo(input));
    if (!valido) {
      e.preventDefault();
    }
  });
}