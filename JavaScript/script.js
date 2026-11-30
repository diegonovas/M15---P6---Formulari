const municipisPerProvincia = {
  Barcelona: ["Barcelona", "Badalona", "L'Hospitalet", "Sabadell"],
  Girona: ["Girona", "Figueres", "Blanes", "Olot"],
  Lleida: ["Lleida", "Balaguer", "Tàrrega", "Mollerussa"],
  Tarragona: ["Tarragona", "Reus", "Tortosa", "Salou"]
};

const formulari = document.getElementById("formulari");
const nom = document.getElementById("nom");
const cognoms = document.getElementById("cognom");
const dni = document.getElementById("dni");
const dataNaixement = document.getElementById("dataNaixement");
const provincia = document.getElementById("provincia");
const municipi = document.getElementById("municipi");
const email = document.getElementById("email");
const password = document.getElementById("contrasenya");
const confirmPassword = document.getElementById("confirmarcontrasenya");
const condicions = document.getElementById("termes");

function validarCamp(camp, esValid) {
  if (esValid) {
    camp.classList.remove("is-invalid");
    camp.classList.add("is-valid");
  } else {
    camp.classList.remove("is-valid");
    camp.classList.add("is-invalid");
  }
  return esValid;
}

function validarData() {
  const errorData = document.getElementById("errorData");
  if (!dataNaixement.value) {
    errorData.textContent = "La data de naixement és obligatòria.";
    return validarCamp(dataNaixement, false);
  }

  const avui = new Date();
  const naixement = new Date(dataNaixement.value);

  if (naixement > avui) {
    errorData.textContent = "La data no pot ser futura.";
    return validarCamp(dataNaixement, false);
  }

  let edat = avui.getFullYear() - naixement.getFullYear();
  const mes = avui.getMonth() - naixement.getMonth();
  if (mes < 0 || (mes === 0 && avui.getDate() < naixement.getDate())) {
    edat--;
  }

  if (edat < 18) {
    errorData.textContent = "Has de ser major d'edat (≥ 18 anys).";
    return validarCamp(dataNaixement, false);
  }

  return validarCamp(dataNaixement, true);
}

function validarDni() {
  const valor = dni.value.trim().toUpperCase();
  const lletres = "TRWAGMYFPDXBNJZSQVHLCKE";
  const formatCorrecte = /^([0-9]{8}|[XYZ][0-9]{7})[A-Z]$/.test(valor);

  if (!formatCorrecte) {
    return validarCamp(dni, false);
  }

  const numStr = valor.slice(0, -1).replace("X", "0").replace("Y", "1").replace("Z", "2");
  const lletraCalculada = lletres[parseInt(numStr, 10) % 23];

  return validarCamp(dni, valor.slice(-1) === lletraCalculada);
}

provincia.addEventListener("change", () => {
  const provSeleccionada = provincia.value;
  validarCamp(provincia, provSeleccionada !== "");

  municipi.innerHTML = '<option value="">Selecciona un municipi</option>';
  municipi.classList.remove("is-valid", "is-invalid");

  if (provSeleccionada && municipisPerProvincia[provSeleccionada]) {
    municipi.disabled = false;
    municipisPerProvincia[provSeleccionada].forEach(m => {
      const option = document.createElement("option");
      option.value = m;
      option.textContent = m;
      municipi.appendChild(option);
    });
  } else {
    municipi.disabled = true;
  }
});

function validarPassword() {
  const esValid = /^(?=.*[A-Z])(?=.*\d).{8,}$/.test(password.value);
  if (confirmPassword.value !== "") {
    validarConfirmPassword();
  }
  return validarCamp(password, esValid);
}

function validarConfirmPassword() {
  const coincideix = confirmPassword.value !== "" && confirmPassword.value === password.value;
  return validarCamp(confirmPassword, coincideix);
}

function validarText(camp) {
  return validarCamp(camp, camp.value.trim() !== "");
}

function validarEmail() {
  return validarCamp(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()));
}

function validarCondicions() {
  return validarCamp(condicions, condicions.checked);
}

nom.addEventListener("input", () => validarText(nom));
cognoms.addEventListener("input", () => validarText(cognoms));
dni.addEventListener("input", validarDni);
dataNaixement.addEventListener("change", validarData);
municipi.addEventListener("change", () => validarCamp(municipi, municipi.value !== ""));
email.addEventListener("input", validarEmail);
password.addEventListener("input", validarPassword);
confirmPassword.addEventListener("input", validarConfirmPassword);
condicions.addEventListener("change", validarCondicions);

formulari.addEventListener("submit", (e) => {
  e.preventDefault();

  const vNom = validarText(nom);
  const vCognoms = validarText(cognoms);
  const vDni = validarDni();
  const vData = validarData();
  const vProv = validarCamp(provincia, provincia.value !== "");
  const vMun = validarCamp(municipi, municipi.value !== "");
  const vEmail = validarEmail();
  const vPass = validarPassword();
  const vConf = validarConfirmPassword();
  const vCond = validarCondicions();

  if (!vNom || !vCognoms || !vDni || !vData || !vProv || !vMun || !vEmail || !vPass || !vConf || !vCond) {
    return;
  }

  formulari.style.display = "none";

  const targeta = document.getElementById("targetaResum");
  targeta.innerHTML = `
    <div class="card">
      <div class="card-header">Confirmació d'Usuari</div>
      <div class="card-body">
        <p><strong>Nom:</strong> ${nom.value}</p>
        <p><strong>Cognoms:</strong> ${cognoms.value}</p>
        <p><strong>DNI/NIE:</strong> ${dni.value.toUpperCase()}</p>
        <p><strong>Data de Naixement:</strong> ${dataNaixement.value}</p>
        <p><strong>Província:</strong> ${provincia.options[provincia.selectedIndex].text}</p>
        <p><strong>Municipi:</strong> ${municipi.value}</p>
        <p><strong>Correu electrònic:</strong> ${email.value}</p>
      </div>
    </div>
  `;
});