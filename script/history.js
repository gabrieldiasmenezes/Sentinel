function defineClasses(history){
    const classes = {
        temperature: '',
        energy: '',
        communication: '',
        status: ''
    };

    // =========================
    // TEMPERATURA
    // =========================

    if(history.temperature < 0 || history.temperature > 100){

        classes.temperature = 'danger';

    }else if(

        (history.temperature >= 0 && history.temperature <= 10) ||

        (history.temperature >= 80 && history.temperature <= 100)

    ){

        classes.temperature = 'warn';

    }else{

        classes.temperature = 'ok';

    }

    // =========================
    // ENERGIA
    // =========================

    if(history.energy < 20){

        classes.energy = 'danger';

    }else if(

        history.energy >= 20 &&
        history.energy <= 40

    ){

        classes.energy = 'warn';

    }else{

        classes.energy = 'ok';

    }

    // =========================
    // COMUNICAÇÃO
    // =========================
    if(history.communication === 0){

        classes.communication = 'danger';

    }else{

        classes.communication = 'ok';

    }

    // =========================
    // STATUS
    // =========================
    classes.status=getStatus(history.status).status.replace('--','');

    return classes;
}

function getHist(id){
    return getElement('hist-'+id);
}
function setDisplay(tableDisplay,emptyDisplay){
    const table=getHist('table');
    const empty=getHist('empty');
    table.style.display = tableDisplay;
    empty.style.display = emptyDisplay;
}

function initializeHistory(){

    const body = getHist('body');

    body.innerHTML = '';

    if(history.length === 0){

        setDisplay('none','block');

        return;
    }

    setDisplay('table','none');

    history.forEach((reading,index)=>{

        const row = document.createElement('tr');

        const classes = defineClasses(reading);

        const communication =
            reading.communication === 1
                ? 'ONLINE'
                : 'OFFLINE';

        row.innerHTML = `
        
            <td>${index + 1}</td>

            <td>${getTime(reading.timestamp)}</td>

            <td>
                <span class="tag ${classes.temperature}">
                    ${reading.temperature}°C
                </span>
            </td>

            <td>
                <span class="tag ${classes.energy}">
                    ${reading.energy}%
                </span>
            </td>

            <td>
                <span class="tag ${classes.communication}">
                    ${communication}
                </span>
            </td>

            <td>
                <span class="tag ${classes.status}">
                    ${reading.status}
                </span>
            </td>
        
        `;

        body.appendChild(row);

    });

}

initializeHistory();