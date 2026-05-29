//Variaveis 
const missaoInicio=Date.now();
//Funções globais
function getElement(id) {
    return document.getElementById(id);
}
function setContent(id,text){
    return getElement(id).innerHTML=text;
}

function createElement(element){
    return document.createElement(element);
}

function padZero(unitTime){
    return String(unitTime).padStart(2,'0');
}

function getTime(time = new Date()){
    const date = new Date(time);
    const hour = padZero(date.getHours());
    const min = padZero(date.getMinutes());
    const sec = padZero(date.getSeconds());
    return `${hour}:${min}:${sec}`;
}

function getStatus(status){

    let data = {
        color: '--ok',
        status: 'NOMINAL',
        systemStatus: 'SISTEMA OPERACIONAL'
    };

    switch(status){

        case 'ALERTA':

            data.color = '--warn';
            data.status = 'ALERTA';
            data.systemStatus = 'SISTEMA EM ALERTA';

            break;

        case 'ECONOMIA DE ENERGIA':

            data.color = '--economy';
            data.status = 'ECONOMIA';
            data.systemStatus = 'SISTEMA EM ECONOMIA DE ENERGIA';

            break;

        case 'FALHA DE COMUNICAÇÃO':

            data.color = '--warn';
            data.status = 'OFFLINE';
            data.systemStatus = 'COMUNICAÇÃO PERDIDA';

            break;

        case 'CRÍTICO':

            data.color = '--danger';
            data.status = 'CRÍTICO';
            data.systemStatus = 'ESTADO CRÍTICO';

            break;

        case 'RECUPERAÇÃO':

            data.color = '--accent';
            data.status = 'RECUPERAÇÃO';
            data.systemStatus = 'SISTEMA EM RECUPERAÇÃO';

            break;

    }
    return data;

}

function updateCounts(history){
    const counter={
        totalReadings: history.length,

        alerts: history.filter(reading =>

            reading.status === 'ALERTA' ||
            reading.status === 'ECONOMIA DE ENERGIA' ||
            reading.status === 'FALHA DE COMUNICAÇÃO'

        ).length,

        danger: history.filter(reading =>

            reading.status === 'CRÍTICO'

        ).length
    };
    return counter;
}
const counters = updateCounts(history);

//Funções de interface do usuário não ligadas aos dados

function setClock(){
    const now=new Date();
    getElement('clock').innerHTML=getTime(now);

    const elapsed = Date.now() - missaoInicio;
    const getInteger=(dividend,divisor=1) => Math.floor(dividend / divisor);
    const ts = getInteger(elapsed,1000);
    const th = padZero(getInteger(ts,3600));
    const tm = padZero(getInteger((ts % 3600),60));
    const tsc = padZero(ts % 60);
    getElement('mission-time').innerHTML = `T+ ${th}:${tm}:${tsc}`;
}
setInterval(setClock,1000);
setClock();


function showView(nome) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    getElement('view-' + nome).classList.add('active');
    getElement('btn-' + nome).classList.add('active');
}

function inicializateCounts(counts){
    const cnt=(type,text)=>setContent(`cnt-${type}`,text);
    const countReading=counts.totalReadings;
    cnt('total',countReading);
    cnt('alertas',counts.alerts);
    cnt('criticos',counts.danger);

    setContent('leituras-footer',`${countReading} LEITURAS`);
}

inicializateCounts(counters);



function changeFooterStatus(){
    const footer=(f)=>getElement('footer-'+f);

    const statusData = getStatus(currentReading.status);

    footer('status-text').innerHTML = statusData.systemStatus;

    footer('circle').style.background = `var(${statusData.color})`;

}

changeFooterStatus();




