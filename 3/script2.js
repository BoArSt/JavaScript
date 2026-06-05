a = prompt("Input number","0");
x = parseInt(a);
sum=0;
while(x>0){
b=x%10;
sum+=b;
x = Math.floor(x/10);
}
document.write("Sum of digits:"+sum);