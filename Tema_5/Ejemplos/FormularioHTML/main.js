const inputPass = document.getElementById("passwd");
inputPass.addEventListener("input", validatePassword);

function validatePassword(event) {
  inputPass.reportValidity();
  if (!inputPass.inputPass.valid) {
    inputPass.validateMessage("Contraseña apta");
  } else {
    inputPass.validateMessage("Contraseña no apta");
  }
}
