size = parseInt(prompt("Enter the size of the array:"), 10);
if (isNaN(size) || size <= 0) {
  document.write("Invalid array size. Please reload and enter a positive number.");
} else {
  const numbers = [];
  for (i = 0; i < size; i++) {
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
    document.write("Original array: " + numbers.join(", ") + "<br>");
    for (i = 0; i < Math.floor(numbers.length / 2); i++) {
      temp = numbers[i];
      numbers[i] = numbers[numbers.length - 1 - i];
      numbers[numbers.length - 1 - i] = temp;
    }
    document.write("Reversed array: " + numbers.join(", "));
  }
}
