let chave = "ce64170e421ea60983249de560ffb131";

function clique(){

    let cidade = document.querySelector('.input-cidade').value
    buscarCidade(cidade);
}

//https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}


async function buscarCidade(cidade) {
    let dados = await fetch(
        "https://api.openweathermap.org/data/2.5/weather?q="+
        cidade+
        "&appid="+
        chave +
        "&lang=pt-br" +
        "&units=metric")
        .then(res => res.json())

    colocaTela(dados);

    console.log(dados);
}

function colocaTela(dados){
    document.querySelector ('.nome-cidade').innerHTML = dados.name;
    document.querySelector(".temp").innerHTML = dados.main.temp + " °C";
    document.querySelector(".descricao").innerHTML = 'descricao' + dados.weather[0].descrition;
    document.querySelector(".umidade").innerHTML = 'umidade' + dados.main.humidty + "%";
    document.querySelector('img').src = "https//opneweather.org/img/wn/"

}