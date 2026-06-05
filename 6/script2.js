const topRectangle = document.getElementById('topRectangle');
const redRect = document.getElementById('redRect');
const blueRect = document.getElementById('blueRect');
const greenRect = document.getElementById('greenRect');
redRect.addEventListener('click', function() {
  topRectangle.style.borderColor = 'red';
});

blueRect.addEventListener('click', function() {
  topRectangle.style.borderColor = 'blue';
});

greenRect.addEventListener('click', function() {
  topRectangle.style.borderColor = 'green';
});