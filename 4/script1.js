size = parseInt(prompt("Enter the size of the array:"), 10);
if (isNaN(size) || size <= 0) {
  document.write("Invalid array size. Please reload and enter a positive number.");
} else {
  const numbers = [];
  for (i = 0; i < size; i++) {
    input = prompt("Enter number [" + (i + 1) + "]:");
    num = parseFloat(input);
    if (isNaN(num)) {
      document.write("Invalid number entered at position [" + (i + 1) + "]. Reload the page and try again.");
    }
    numbers.push(num);
  }
  if (numbers.length === 0) {
    document.write("Array is empty");
  } else {
    let maxIndex = 0;
    for (i = 1; i < numbers.length; i++) {
      if (numbers[i] > numbers[maxIndex]) {
        maxIndex = i;
      }
    }
    document.write("The index of the largest element is: " + maxIndex + "<br>");
    document.write("The largest element is: " + numbers[maxIndex]);
  }
}


