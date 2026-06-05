input = "Input a string. Then create a new string consisting of last characters of each word. Print it on the page.";
output = "";
inWord = false;
function isLetter(ch) {
  return (ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z');
}
for (let i = 0; i < input.length; i++) {
  if (isLetter(input[i])) {
    inWord = true;
  } else {
    if (inWord) {
      output += input[i - 1];
      inWord = false;
    }
  }
}
if (inWord) {
  output += input[input.length - 1];
}
document.write("Output string:", output);
