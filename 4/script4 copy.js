const numbers = [12, 45, 67, 23, 89, 34, 56, 78, 90, 11];
    document.write("Original array: " + numbers.join(", ") + "<br>");
    for (i = 0; i < Math.floor(numbers.length / 2); i++) {
      temp = numbers[i];
      numbers[i] = numbers[numbers.length - 1 - i];
      numbers[numbers.length - 1 - i] = temp;
    }
    document.write("Reversed array: " + numbers.join(", "));
