import { calcularMedia, definirStatus } from "./opc.js";
//seleciona todas as linhas da tabela dentro do tbody
const linhas = document.querySelectorAll("tbody tr");

linhas.forEach(function(linha) {
  //pega todas colunas td da linha atual
  const colunas = linha.querySelectorAll("td");
//le as notas
  let n1 = Number(colunas[1].textContent);
  let n2 = Number(colunas[2].textContent);
  let n3 = Number(colunas[3].textContent);
//calcula a media
  let media = calcularMedia(n1, n2, n3);
//vai mostrar a media na quinta columa
  colunas[4].textContent = media.toFixed(2);
  //mostra se o aluno foi aprovado ou nao
  colunas[5].textContent = definirStatus(media);
});