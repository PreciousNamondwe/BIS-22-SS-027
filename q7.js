function getLanguage(lang){
    if(lang==="Chichewa"){
      console.log("muli bwanj");
    }else if(lang === "Tumbuka"){
        console.log("muli wuli");
    }else if(lang ==="Yao"){
        console.log("muli uli");
    }

    switch(lang){
         case "Chichewa":
            console.log("muli bwanj");
        case "Tumbuka":
            console.log("muli Wuli");
        case "Yao":
            console.log("muli uli");
    }
}

console.log(getLanguage("Chichewa"));