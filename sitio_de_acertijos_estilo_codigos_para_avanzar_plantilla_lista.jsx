<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Portal de Códigos</title>
  <style>
    body {
      background: black;
      color: #00ff99;
      font-family: monospace;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      min-height: 100vh;
      margin: 0;
      padding: 20px;
    }
    h1 {
      color: #0f0;
      text-align: center;
    }
    .panel {
      background: #111;
      border: 1px solid #0f0;
      border-radius: 12px;
      padding: 20px;
      max-width: 600px;
      width: 100%;
      margin-bottom: 20px;
    }
    input {
      width: 100%;
      padding: 10px;
      border: 1px solid #0f0;
      background: #000;
      color: #0f0;
      font-size: 1rem;
    }
    button {
      margin-top: 10px;
      padding: 10px;
      background: #0f0;
      border: none;
      font-weight: bold;
      cursor: pointer;
    }
    button:hover {
      background: #33ff99;
    }
    .log {
      font-size: 0.8rem;
      max-height: 150px;
      overflow-y: auto;
      background: #000;
      border: 1px solid #0f0;
      padding: 5px;
    }
  </style>
</head>
<body>
  <h1>Portal de Códigos</h1>
  <div class="panel">
    <h2 id="nivelTitulo">Nivel 1</h2>
    <p id="prompt">ZKRR LV WKHUH? UHSÓQGH PH FRQ OD IUDVH GHVFLIUDGD.</p>
    <input id="respuesta" placeholder="Escribe el código aquí">
    <button onclick="comprobar()">Desbloquear</button>
    <p id="estado"></p>
  </div>
  <div class="panel">
    <h3>Bitácora</h3>
    <div id="log" class="log"></div>
  </div>

  <script>
    const niveles = [
      {
        titulo: "El susurro inicial",
        prompt: "ZKRR LV WKHUH? UHSÓQGH PH FRQ OD IUDVH GHVFLIUDGD.",
        solucion: "WHO IS THERE",
        tipo: "caesar",
        shift: -3
      },
      {
        titulo: "Ecos en la señal",
        prompt: "VElQOiBGdXNpw7NuIGRlIHBhc2FqZS4gUmVzcG9uZGUgY29uIGxhIHBhbGFicmEgY29ycmVjdGEu",
        solucion: "PORTAL",
        tipo: "base64"
      },
      {
        titulo: "El umbral final",
        prompt: "No tengo boca y hablo, no tengo oídos y escucho... ¿Qué soy?",
        solucion: "ECO",
        tipo: "plain"
      }
    ];

    let nivelActual = 0;
    const input = document.getElementById('respuesta');
    const estado = document.getElementById('estado');
    const logDiv = document.getElementById('log');

    function normalize(s) {
      return s.toUpperCase().normalize("NFD").replace(/[^A-Z0-9]/g, "");
    }

    function caesarShift(text, shift) {
      const A = "A".charCodeAt(0);
      return text.toUpperCase().replace(/[A-Z]/g, c =>
        String.fromCharCode((c.charCodeAt(0) - A + shift + 26) % 26 + A)
      );
    }

    function decodeBase64(s) {
      try { return atob(s); } catch { return ""; }
    }

    function comprobar() {
      const nivel = niveles[nivelActual];
      let entrada = input.value.trim();
      let correcta = false;

      if (nivel.tipo === "caesar") {
        const descifrado = caesarShift(nivel.prompt, nivel.shift);
        correcta = normalize(entrada) === normalize(nivel.solucion) || normalize(entrada) === normalize(descifrado);
      } else if (nivel.tipo === "base64") {
        const decoded = decodeBase64(nivel.prompt);
        correcta = normalize(entrada) === normalize(nivel.solucion) || normalize(entrada) === normalize(decoded);
      } else {
        correcta = normalize(entrada) === normalize(nivel.solucion);
      }

      const stamp = new Date().toLocaleTimeString();
      logDiv.innerHTML = `[${stamp}] Nivel ${nivelActual+1} → ${entrada} : ${correcta ? '✔️' : '❌'}<br>` + logDiv.innerHTML;

      if (correcta) {
        estado.textContent = "Correcto ✔️";
        nivelActual++;
        if (nivelActual < niveles.length) {
          mostrarNivel();
        } else {
          estado.textContent = "¡Has completado todos los niveles! 🎉";
          document.getElementById('prompt').textContent = "Fin del portal.";
        }
      } else {
        estado.textContent = "Incorrecto ❌";
      }
      input.value = "";
    }

    function mostrarNivel() {
      const nivel = niveles[nivelActual];
      document.getElementById('nivelTitulo').textContent = nivel.titulo;
      document.getElementById('prompt').textContent = nivel.prompt;
      estado.textContent = "";
    }

    mostrarNivel();
  </script>
</body>
</html>
