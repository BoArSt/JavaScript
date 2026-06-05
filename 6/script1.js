var galleryImages = [
  { thumb: "1.jpg", large: "1.jpg" },
  { thumb: "2.jpg", large: "2.jpg" },
  { thumb: "3.jpg", large: "3.jpg" }
];
function openPhoto(index) {
  var newWindow = window.open("", "_blank");
  newWindow.document.write(generateWindowHTML(index));
}
document.addEventListener("DOMContentLoaded", function() {
  var thumbnails = document.querySelectorAll(".thumbnail");
  thumbnails.forEach(function(img) {
    img.style.filter = "grayscale(100%)";
    img.addEventListener("mouseenter", function() {
      this.style.filter = "grayscale(0%)";
    });
    img.addEventListener("mouseleave", function() {
      this.style.filter = "grayscale(100%)";
    });
  });
});
function generateWindowHTML(index) {
  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <title>Photo Gallery</title>
        <style>
          body {
            margin: 0;
            background-color: black;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            color: white;
            min-height: 100vh;
          }
          img {
            max-width: 100%;
            max-height: 80vh;
            display: block;
            margin: auto;
          }
          .controls {
            margin-top: 10px;
          }
          button {
            margin: 0 10px;
            padding: 10px 20px;
            font-size: 16px;
            cursor: pointer;
          }
        </style>
      </head>
      <body>
        <img id="largePhoto" src="${galleryImages[index].large}" alt="Large Photo" />
        <div class="controls">
          <button onclick="prevPhoto()">Previous</button>
          <button onclick="nextPhoto()">Next</button>
        </div>
        <script>
          var galleryImages = ${JSON.stringify(galleryImages)};
          var currentIndex = ${index};

          function updatePhoto() {
            document.getElementById('largePhoto').src = galleryImages[currentIndex].large;
          }

          function prevPhoto() {
            currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
            updatePhoto();
          }

          function nextPhoto() {
            currentIndex = (currentIndex + 1) % galleryImages.length;
            updatePhoto();
          }

          // Close the window on clicking the image
          document.getElementById('largePhoto').addEventListener('click', function() {
            window.close();
          });
        </script>
      </body>
    </html>
  `;
}

