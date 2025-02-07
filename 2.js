function Update(){
    var target = document.querySelector("input").value;
    var now = new Date();
    var t = new Date(target);
    var last = t.getTime() - now.getTime();
    var year = Math.floor(last / (1000*60*60*24*365));
    var day = Math.floor(last / (1000*60*60*24) - year * 365);
    var hour = Math.floor(last / (1000*60*60) - year * 365 * 24 - day * 24);
    var min = Math.floor(last / (1000*60) - year * 365 * 24 * 60 - day * 24 * 60 - hour * 60);
    var sec = Math.floor(last / 1000 - year * 365 * 24 * 60 * 60 - day * 24 * 3600 - hour * 3600 - min * 60);
    var ms = last % 1000;

    if (day<10){
        day = "00" + day;
    }else if (day>10 && day<100){
        day = "0" + day;
    }
    if (hour<10){
        hour = "0" + hour;
    }
    if (min<10){
        min = "0" + min;
    }
    if (sec<10){
        sec = "0" + sec;
    }
    if (ms<10){
        ms = "00" + ms;
    }else if (ms>10 && ms<100){
        ms = "0" + ms;
    }
    document.querySelector(".year").innerHTML = year;
    document.querySelector(".day").innerHTML = day;
    document.querySelector(".hour").innerHTML = hour;
    document.querySelector(".min").innerHTML = min;
    document.querySelector(".sec").innerHTML = sec;
    document.querySelector(".ms").innerHTML = ms;
}


function Check(){
    setInterval(Update,1);
}