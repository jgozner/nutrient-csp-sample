document.addEventListener("DOMContentLoaded", function () {
  window.NutrientViewer.load({
    container: "#nutrient",
    document: "/files/Sample.pdf",
    baseUrl: `${window.location.protocol}//${window.location.host}/nutrient/`,
  })
    .then((instance) => {
      console.log("Nutrient loaded", instance);
    })
    .catch((error) => {
      console.error(error.message);
    });
});
