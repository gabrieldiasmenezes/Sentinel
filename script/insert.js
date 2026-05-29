function cleanInput(){
    const inp=((i)=>getElement('inp-'+i).value='');
    inp('temp');
    inp('energia');
    inp('comm');
}

function getInp(content){
    return getElement('inp-'+content).value;
}
function getNumber(content){
    return Number(getInp(content));
}

function validate(){

    const temperature = getInp('temp').trim();
    const energy = getInp('energia').trim();
    const communication = getInp('comm').trim();

    if(temperature == '' || energy == '' || communication == ''){
        alert('Preencha todos os campos.');
        return false;
    }

    return true;
}

function defineStatus(temperature, energy, communication){
    if(
        temperature > 100 ||temperature < 0 ||
        energy < 20 ||communication === 0
    ){
        return 'CRÍTICO';
    }

    if(
        (temperature >= 80 && temperature <= 100) ||
        (temperature >= 0 && temperature <= 10) ||
        energy <= 40
    ){
        return 'ALERTA';
    }

    return 'NOMINAL';
}

function addInformations(temperature,energy,communication,status){
    addLog(
        'info',
        `Nova leitura registrada | TEMP: ${temperature}°C | ENERGIA: ${energy}%`
    );

    if(temperature < 0){

        addLog(
            'danger',
            'CONGELAMENTO CRÍTICO DETECTADO.'
        );

    }

    // TEMPERATURA BAIXA
    else if(temperature <= 10){

        addLog(
            'warn',
            'TEMPERATURA ABAIXO DO LIMITE OPERACIONAL.'
        );

    }

    if(temperature > 100){

        addLog(
            'danger',
            'SUPERAQUECIMENTO CRÍTICO DETECTADO.'
        );


    }

    else if(temperature >= 80){

        addLog(
            'warn',
            'Temperatura acima do limite operacional.'
        );


    }



    if(energy < 20){

        addLog(
            'danger',
            'ENERGIA CRÍTICA DA NAVE.'
        );


    }

    else if(energy <= 40){

        addLog(
            'warn',
            'Modo de economia de energia recomendado.'
        );


    }



    if(communication === 0){

        addLog(
            'danger',
            'FALHA DE COMUNICAÇÃO DETECTADA.'
        );

    }

    if(status === 'NOMINAL'){

        addLog(
            'info',
            'Sistema operando dentro dos parâmetros normais.'
        );

    }

}

function updateData(newReading){
    history.push(newReading);
    currentReading.temperature = newReading.temperature;

    currentReading.energy = newReading.energy;

    currentReading.communication = newReading.communication;

    currentReading.status = newReading.status;

    currentReading.timestamp = newReading.timestamp;

    const newCounter=updateCounts(history);

    addInformations(
        newReading.temperature,
        newReading.energy,
        newReading.communication,
        newReading.status
    );

    initializeHistory();

    inicializateCounts(newCounter);

    showStatus();

    showAlert();
}

function registerReading(){
    const temperature = getNumber('temp');
    const energy = getNumber('energia');
    const communication = getNumber('comm');

    if (!validate()) return;


    const status=defineStatus(temperature,energy,communication);

    const newReading = {
        temperature,
        energy,
        communication,
        status,
        timestamp: Date.now()
    };
    updateData(newReading);

    cleanInput();

}