function cridaSubmit(event) {
  event.preventDefault();
  
  const nom = document.getElementById("nom").value;
  const dataNaixement = new Date(document.getElementById("dataNaixement").value);
  const avui = new Date();

  let edat = avui.getFullYear() - dataNaixement.getFullYear();
  const mes = avui.getMonth() - dataNaixement.getMonth();

  if (mes < 0 || (mes === 0 && avui.getDate() < dataNaixement.getDate())) {
    edat--;
  }

  if (edat < 18) {
    alert("Ets menor d'edat. No pots continuar.");
    return;
  }
  alert("Hola " + nom);
}