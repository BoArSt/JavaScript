const numbers = [11, 45, 67, 23, 89, 34, 56, 78, 90, 12];
    maxIndex = 0;
    minIndex = 0;
    
    for (i = 1; i < numbers.length; i++) {
      if (numbers[i] > numbers[maxIndex]) {
        maxIndex = i;
      }
      if (numbers[i] < numbers[minIndex]) {
        minIndex = i;
      }
    }
    document.write("The index of the largest element is: " + maxIndex + "<br>");
    document.write("The largest element is: " + numbers[maxIndex] + "<br>");
    document.write("The index of the smallest element is: " + minIndex + "<br>");
    document.write("The smallest element is: " + numbers[minIndex] + "<br>");
    start = Math.min(maxIndex, minIndex) + 1;
    end = Math.max(maxIndex, minIndex);
    sum = 0;
    for (let i = start; i < end; i++) {
      sum += numbers[i];
    }
    document.write("The sum of elements between the largest and smallest elements is: " + sum);
