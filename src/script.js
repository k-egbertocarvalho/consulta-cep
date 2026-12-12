//
const inpTxt = document.getElementById ('inpTxt')
const btnConsult = document.getElementById ('btnConsult')
const btnLimp = document.getElementById ('btnLimp')
const pRua = document.getElementById ('pRua')
const pBairro = document.getElementById ('pBairro')
const pCidade = document.getElementById ('pCidade')
const pEstado = document.getElementById ('pEstado')
//
const apiCep = axios.create ({
    baseURL: 'https://viacep.com.br/ws/'
});
//
async function buscarcep(cep){
    if(cep.length == 8){
        try {
            const response = await apiCep.get(`${cep}/json/`);
            console.log(response.data);

            if (response.data.erro) {
                alert('CEP não encontrado');
                return;
            }

            pRua.textContent = `Rua: ${response.data.logradouro}`
            pBairro.textContent = `Bairro: ${response.data.bairro}`
            pCidade.textContent = `Cidade: ${response.data.localidade}`
            pEstado.textContent = `Estado: ${response.data.estado}`
        } catch (error) {
            console.error(error);
            alert('Erro ao consultar o CEP');
        }
    }else{
       alert ('CEP inválido');
    }
}

btnConsult.onclick = ()=>{
    buscarcep(inpTxt.value)
}

btnLimp.onclick = ()=>{
    inpTxt.value = '';
    pRua.textContent = 'Rua:'
    pBairro.textContent = 'Bairro:'
    pCidade.textContent = 'Cidade:'
    pEstado.textContent = 'Estado:'
}