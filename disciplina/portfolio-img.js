let aboutImg = document.querySelector("#about-img");
let fileInput = document.querySelector("#file-input");

aboutImg.addEventListener("click", function () {
  fileInput.click();
});

fileInput.addEventListener("change", function () {
  let fayl = fileInput.files[0];

  if (!fayl) {
    return;
  }

  aboutImg.src = URL.createObjectURL(fayl);
});
