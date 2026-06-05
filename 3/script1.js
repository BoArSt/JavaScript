a = prompt("Input number","0");
x = parseInt(a);
f = 1;
for(i=1; i<=x; i++){
  f = f * i;
}
document.write(x+"!=" + f);