a = prompt("Input number","0");
x = parseInt(a);
if(x <= 1){
   document.write("Number is not prime");
} else{
    isPrime = true;
for(i = 2;i <= Math.sqrt(x);i++){
    if(x % i == 0){
        isPrime = false;
        break;
    }
}
if (isPrime) {
    document.write("Number is prime");
}else document.write("Number is not prime");
}