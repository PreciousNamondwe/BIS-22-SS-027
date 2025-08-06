const traficColors = ["red", "yellow", "green"];

switch(traficColors){
    case traficColors[0]:
        console.log("stop");
    case traficColors[1]:
        console.log("get ready");
    case traficColors[2]:
        console.log("go");
    default:
    console.log("stop");
}

if(traficColors[0]){
    console.log("stop");
}else if(traficColors[1]){
    console.log("get ready");
}
else if(traficColors[2]){
    console.log("go");
}else{
    console.log("stop");
}