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
    first = -Infinity, second = -Infinity, third = -Infinity;
    for (i = 0; i < numbers.length; i++) {
      current = numbers[i];
      if (current > first) {
        third = second;
        second = first;
        first = current;
      } else if (current > second) {
        third = second;
        second = current;
      } else if (current > third) {
        third = current;
      }
    }
    document.write("The three largest values are: " + first + ", " + second + ", " + third);
  }
}
