// A janelinha em que a pessoa escreve como quer ser chamada. É uma janela à parte porque a dos porquinhos não recebe o teclado.
const campo = document.getElementById('nome'), dados = new URLSearchParams(location.search);
campo.maxLength = dados.get('max');
campo.value = dados.get('nome');
campo.select();
document.querySelector('form').addEventListener('submit', e => { e.preventDefault(); campo.value = campo.value.trim(); if (campo.reportValidity()) window.ponte.nome(campo.value); });
document.getElementById('cancelar').addEventListener('click', () => window.close());
addEventListener('keydown', e => { if (e.key === 'Escape') window.close(); });
