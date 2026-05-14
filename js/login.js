(function () {
  const form = document.getElementById("login-form");
  const msg = document.querySelector("[data-login-msg]");
  if (!form || !msg) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;

    msg.textContent = "Acceso de demostración: sesión simulada correcta.";
    form.reset();

    setTimeout(function () {
      window.location.href = "index.html#contacto";
    }, 1200);
  });
})();
