text = "  This is   an example string with  multiple spaces.  ";
wordCount = 0;
inWord = false;
for (i = 0; i < text.length; i++) {
  if (text[i] !== ' ') {
    if (!inWord) {
      wordCount++;
      inWord = true;
    }
  } else {
    inWord = false;
  }
}
document.write("Number of words:" + wordCount);
