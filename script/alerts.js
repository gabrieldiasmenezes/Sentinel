function addAlert(type, message){

    const alert = createElement('div');

    alert.className = `alert-item ${type}`;

    alert.textContent = message;

    getElement('alert-list').appendChild(alert);

}


function showAlert(){

    const alertList = getElement('alert-list');

    alertList.innerHTML = '';

    if(
        currentReading.status === 'NOMINAL' ||
        currentReading.status === 'RECUPERAÇÃO'
    ){

        alertList.innerHTML = `
            <div class="no-alerts">
                STATUS NOMINAL — TODOS OS MÓDULOS OPERACIONAIS
            </div>
        `;

        return;
    }


    if(currentReading.temperature < 0){

        addAlert(
            'danger',
            'Congelamento crítico detectado.'
        );

    }else if(currentReading.temperature <= 10){

        addAlert(
            'warn',
            'Temperatura abaixo do limite operacional.'
        );

    }else if(currentReading.temperature > 100){

        addAlert(
            'danger',
            'Superaquecimento crítico detectado.'
        );

    }else if(currentReading.temperature >= 80){

        addAlert(
            'warn',
            'Temperatura acima do limite operacional.'
        );

    }


    if(currentReading.energy < 20){

        addAlert(
            'danger',
            'Energia crítica da nave.'
        );

    }else if(currentReading.energy <= 40){

        addAlert(
            'warn',
            'Nível de energia reduzido.'
        );

    }


    if(currentReading.communication === 0){

        addAlert(
            'danger',
            'Falha de comunicação detectada.'
        );

    }

}
showAlert()