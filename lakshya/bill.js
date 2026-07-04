let prices=[200,300,150,400]
let total=0;
for (i=0;i<=3;i++)
{
    total=total+prices[i];
}
let discount=0;
if(total >1000){
    discount=total*0.10;
}
let finalamount=total-discount;
console.log("Total:",total);
console.log("Discount:",discount);
console.log("FinalAmount:",finalamount);