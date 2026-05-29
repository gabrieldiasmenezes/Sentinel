function addLog(type,text){
    const container=getElement('log-container');
    const entry=createElement('div');
    const now=new Date();
    entry.className='log-entry';
    entry.innerHTML=`<span class="log-time">${getTime(now)}</span><span class="log-msg ${type}">${text}</span>`;

    container.appendChild(entry);
    container.scrollTop = container.scrollHeight;
}

function inicializateLogs(){
    logs.forEach((l)=>{
        addLog(l.type,l.message);
    })
}
inicializateLogs();