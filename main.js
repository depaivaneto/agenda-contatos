const form = document.getElementById('contactform');
const nome = [];
const telefone = [];

let linhas = '';

form.addEventListener('submit', function(e) {

    e.preventDefault();

    adicionaLinha();
    atualizaTotal();
});

function adicionaLinha() {
    const inputNome = document.getElementById('inputNome');
    const inputTelefone = document.getElementById ('inputTelefone');

    if (nome.includes(inputNome.value)){
        alert(`o nome ${inputNome.value} ja foi inserido`);
    return;
    }

    nome.push(inputNome.value);
    telefone.push(inputTelefone.value);

    let linha = '<tr>';
    linha += `<td>${inputNome.value}</td>`;
    linha += `<td>${inputTelefone.value}</td>`;
    linha += `</tr>`;

    linhas  += linha;

    const corpoTabela = document.querySelector('table tbody');
    corpoTabela.innerHTML = linhas;

    inputNome.value= '';
    inputTelefone.value= '';

}

function atualizaTotal() {
    const total= document.getElementById('contatos');
    total.textContent = nome.length;
}
