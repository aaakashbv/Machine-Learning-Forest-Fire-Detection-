
const MODEL_URL = "https://teachablemachine.withgoogle.com/models/fejn-0RjN/";

let model;
let selectedImage = null;

const upload = document.getElementById("imageUpload");
const preview = document.getElementById("preview");
const button = document.getElementById("predictBtn");
const prediction = document.getElementById("prediction");

async function loadModel() {
    try {
        model = await tmImage.load(
            MODEL_URL + "model.json",
            MODEL_URL + "metadata.json"
        );
        console.log("Model loaded successfully");
    } catch (error) {
        prediction.textContent = "Model loading failed. Check your model URL.";
        console.error(error);
    }
}

upload.addEventListener("change", function(event) {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        prediction.textContent = "Please select an image.";
        return;
    }

    selectedImage = new Image();

    selectedImage.onload = function() {
        preview.src = selectedImage.src;
        preview.style.display = "block";
        button.disabled = false;
        prediction.textContent = "Image ready for analysis.";
    };

    selectedImage.src = URL.createObjectURL(file);
});

button.addEventListener("click", async function() {
    if (!model || !selectedImage) return;

    prediction.textContent = "Analyzing image...";

    const results = await model.predict(selectedImage);

    results.sort((a, b) => b.probability - a.probability);

    const best = results[0];

    prediction.innerHTML =
        "Prediction: <strong>" + best.className +
        "</strong><br>Confidence: " +
        (best.probability * 100).toFixed(2) + "%";
});

loadModel();
