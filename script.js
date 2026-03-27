function entrar() {
  document.getElementById("intro").style.display = "none";
  document.getElementById("conteudo").style.display = "block";

  let musica = document.getElementById("musica");
  musica.play();
}