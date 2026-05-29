function changeContent(target,id,text=''){
    return getElement(target + id).innerHTML=text;
}

function getTemperatureWidth(temp){
    const min = -20;

    const max = 130;

    const width =
        ((temp - min) / (max - min)) * 100;

    return Math.max(
        0,
        Math.min(width, 100)
    );
}

function getBarFill(content,color,width){
    const bar=getElement('bar-'+content);
    bar.style.background=`var(--${color})`;
    bar.style.width=`${width}%`;
}

function showStatus(){
    if(history.length == 0) return;
    const badge=getElement('mission-badge');
    const statusData=getStatus(currentReading.status);
    const status=statusData.color.replace('--','');

    badge.className='status-badge '+status;
    getElement('mission-status-text').innerHTML=statusData.status;

    const wait=((w)=> changeContent('status-',w))

    wait('temp');
    wait('energia');
    wait('comm');

    const temperature=currentReading.temperature;
    const energy=currentReading.energy;
    const communication=currentReading.communication == 1 ? 'ONLINE' :'OFFLINE';

    const val=((v,content) => changeContent('val-',v,content));
    val('temp',temperature);
    val('energia',energy);
    val('comm',communication);


    const classes=defineClasses(currentReading);

    getBarFill('temp',classes.temperature,getTemperatureWidth(temperature));
    getBarFill('energia',classes.energy,energy);
    getBarFill('comm',classes.communication,100);


}
showStatus()
