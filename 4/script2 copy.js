const numbers = [12, 45, 67, 23, 89, 34, 56, 78, 90, 11];
    sum = 0;
    for (i = 0; i < numbers.length; i++) {
      if (numbers[i] % 3 === 0) {
        sum += numbers[i];
      }
    }
    document.write("The sum of the elements that are divisible by 3 is: " + sum);
