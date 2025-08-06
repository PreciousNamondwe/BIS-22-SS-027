let isHoliday=true;
custType=["Regular", "Member", "Vip"];
let newNrice= 0;
function calcDiscount(price, custType, isHoliday){
      if(price<5000){
        console.log("no discount");
        newNrice=price;
      }else if(custType[0]){
        newNrice=price-(price*0.05)
      }else if(custType[1]){
        newNrice=price-(price*0.1);
      }else if(custType[2]){
        newNrice=price-(price*0.20);
        if(isHoliday==true){
            newNrice=price-(price*0.25);
        }
      }
}

console.log(calcDiscount(20000,custType[2], isHoliday))

