size = parseInt(prompt("Enter the size of the array:"), 10);
if (isNaN(size) || size <= 0) {
  document.write("Invalid array size. Please reload and enter a positive number.");
} else {
  const numbers = [];
  for (let i = 0; i < size; i++) {
    input = prompt("Enter number [" + (i + 1) + "]:");
    num = parseInt(input, 10);
    if (isNaN(num)) {
      document.write("Invalid number entered at position [" + (i + 1) + "]. Reload the page and try again.");
    }
    numbers.push(num);
  }
  if (numbers.length === 0) {
    document.write("Array is empty");
  } else {
    sum = 0;
    for (i = 0; i < numbers.length; i++) {
      if (numbers[i] % 3 === 0) {
        sum += numbers[i];
      }
    }
    document.write("The sum of the elements that are divisible by 3 is: " + sum);
  }
}
