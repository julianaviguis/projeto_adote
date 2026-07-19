const campoCep = document.querySelector('#cep')
const campoCidade = document.querySelector('#cidade')


campoCep.addEventListener('blur', async() =>{
    let cep = campoCep.value.replace(/\D/g, '')


    if(cep.length ===8){
        campoCidade.value = 'Buscando...'

        try{
            const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
            const dados = await resposta.json()


            if(!dados.erro){
                campoCidade.value = `${dados.localidade} / ${dados.uf}`
            }else{
                campoCidade.value = `CEP não encontrado`
            }
        }catch{
            campoCidade.value = `Erro ao buscar CEP`
        }
    }
});



