num = prompt("Enter a number:", "0");
result = "";
while (num > 0) {
    ltd = num % 1000;
    num = Math.floor(num / 1000);
    if (num > 0) {
        result = " " + ltd.toString().padStart(3, "0") + result;
    } else {
        result = ltd + result;
    }
}
document.write(result);
