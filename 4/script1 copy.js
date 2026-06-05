  const numbers = [12, 45, 67, 23, 89, 34, 56, 78, 90, 11];
    let maxIndex = 0;
    for (i = 1; i < numbers.length; i++) {
      if (numbers[i] > numbers[maxIndex]) {
        maxIndex = i;
      }
    }
    document.write("The index of the largest element is: " + maxIndex + "<br>");
    document.write("The largest element is: " + numbers[maxIndex]);


