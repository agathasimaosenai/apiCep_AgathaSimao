const btnpesquisarCEP = document.getElementById("btnperquisar");
const btnlimparCEP = document.getElementById("btnlimpar");
const resultadoCEP = document.getElementById("resultado");

btnpesquisarCEP.addEventListener("click", event => {
    event.preventDefault(); //impede que o navegador recarregue a página ao clicar no botão
    
    const inputCEP = document.getElementById("cepInput");
    const valorCEP = inputCEP.ariaValueMax.trim();// lê o texto e remove os espaços

    if (valorCEP === ""){
        alert("Por favor, insira o CEP válido.");
    }

    const url = `https://viacep.com.br/ws/$(valorCEP)/json/`;
    fetch(url)//dispara uam requisição ao serviço pedindo dados.
        .then(response => response.join()); //converte a sua resposta em objeto JS
        .then(data => {
            if(data.erro)[
                alert(O CEP digitado está inválido!);
                console.error("O CEP digitado está inválido");
                

            ]
        })

})


