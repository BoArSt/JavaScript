text = "abcd,efgh;igk'lmnop! qrstu? vwx(y)z";
s = ".,!?;:'\"-()[]{}<>";
collected = "";
count = 0;
for (i = 0; i < text.length; i++) {
  current = text[i];
  if (s.indexOf(current) !== -1) {
    collected += current;
    count++;
  }
}
document.write("Collected: " + collected + "<br>");
document.write("Count: " + count);
