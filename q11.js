// literal object
const myobject={
    orderId:'25dhgdgdsj',
    customer:{
        id:"gedhgd", name: 'joe doe', email:'dgdg@gdgd.com'
    },
    address:{
        street:"dhdh",city:"BT", country:"mw", postcode:"ddhh",
    },
    item:[
        {
            productID:"gfgdh", product:"wiless mouse",qty:2, prc:7500
        },
        {
            productID:"gfgdh", product:"keyboard",qty:1, prc:25500
        }
    ],
    payment:{
        method:'mobmoney', phn:"09995645666", transID:'xgdgdsg-st', success:true,
    },
    orderTotal:40500,

}


// Class oject:
class Myclass{
    constructor(orderId, ...updatedAt){
        this.orderId=orderId;
        this.updatedAt=new updatedAt();
    }

}

// function constructor

function Myfunction(orderId, ...updatedAt){
    this.orderId =orderId;
    this.updatedAt = new updatedAt();
}


myobject.item.productID='dgdhdshs-ett'
myobject.item.product='smartphone'
myobject.item.qty=20
myobject.item.prc=4546468;

console.log(myobject.item.productID)
console.log(myobject.item.product)
console.log(myobject.item.qty)
console.log(myobject.item.prc)

myobject.payment.transID='gsfgsg-EWRWRTWTW';
console.log(myobject.payment.transID)

myobject.orderTotal=56667788888998;
console.log(myobject.orderTotal)

const datajson=JSON.stringify(myobject)
const dataobject = parse