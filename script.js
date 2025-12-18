let dragged = null;

const images = document.querySelectorAll(".image");

images.forEach(img => {

  img.addEventListener("dragstart", function () {
    dragged = this;
  });

  img.addEventListener("dragover", function (e) {
    e.preventDefault();
  });

  img.addEventListener("drop", function () {
    if (dragged !== this) {
      const temp = dragged.style.backgroundImage;
      dragged.style.backgroundImage = this.style.backgroundImage;
      this.style.backgroundImage = temp;
    }
  });

});
