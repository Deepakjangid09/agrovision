document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const uploadArea = document.getElementById('uploadArea');
    const imageInput = document.getElementById('imageInput');
    const previewArea = document.getElementById('previewArea');
    const imagePreview = document.getElementById('imagePreview');
    const resultArea = document.getElementById('resultArea');
    const processingStatus = document.getElementById('processingStatus');
    const scanOverlay = document.getElementById('scanOverlay');
    const resetBtn = document.getElementById('resetBtn');

    // Result Elements
    const diseaseNameEl = document.getElementById('diseaseName');
    const confidenceScoreEl = document.getElementById('confidenceScore');
    const severityFillEl = document.getElementById('severityFill');
    const severityTextEl = document.getElementById('severityText');
    const organicRemedyEl = document.getElementById('organicRemedy');
    const chemicalRemedyEl = document.getElementById('chemicalRemedy');

    // Simulation Data
    const diseases = [
        {
            name: "Cowpea Leaf Spot",
            confidence: "94%",
            severity: "High",
            severityVal: "80%",
            organic: "Remove infected leaves immediately. Spray Neem oil (3%).",
            chemical: "Spray Mancozeb (2.5g/liter) or Carbendazim."
        },
        {
            name: "Cluster Bean Powdery Mildew",
            confidence: "92%",
            severity: "Medium",
            severityVal: "50%",
            organic: "Spray mixture of baking soda and water. Maintain air circulation.",
            chemical: "Apply Sulfur dust or Wettable Sulfur spray."
        },
        {
            name: "Healthy Leaf",
            confidence: "98%",
            severity: "None",
            severityVal: "0%",
            organic: "Maintain regular watering and balanced nutrients.",
            chemical: "No chemical treatment required. Continue monitoring."
        }
    ];

    // Event Listeners
    uploadArea.addEventListener('click', () => imageInput.click());
    
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--primary)';
        uploadArea.style.backgroundColor = '#F0FDF4';
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = '#D1D5DB';
        uploadArea.style.backgroundColor = 'transparent';
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file) handleFile(file);
    });

    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleFile(file);
    });

    resetBtn.addEventListener('click', resetApp);

    function handleFile(file) {
        if (!file.type.startsWith('image/')) {
            alert('Please upload a valid image file.');
            return;
        }

        // Show Preview
        const reader = new FileReader();
        reader.onload = (e) => {
            imagePreview.src = e.target.result;
            startSimulation();
        };
        reader.readAsDataURL(file);
    }

    function startSimulation() {
        // UI Transitions
        uploadArea.classList.add('hidden');
        previewArea.classList.remove('hidden');
        resultArea.classList.add('hidden');
        
        // Scroll to demo section
        document.getElementById('demo').scrollIntoView({ behavior: 'smooth' });

        // Simulate Processing
        setTimeout(() => {
            // Stop scanning animation
            scanOverlay.style.display = 'none';
            processingStatus.innerHTML = '<div class="spinner" style="border-top-color: var(--secondary)"></div><p>Identifying disease patterns...</p>';
            
            setTimeout(() => {
                showResults();
            }, 1500); // Step 2 delay
        }, 2000); // Step 1 delay
    }

    function showResults() {
        // Pick random disease for demo purposes (or logic based on filename if needed)
        // For now, random selection to show variety
        const result = diseases[Math.floor(Math.random() * diseases.length)];

        // Update DOM
        diseaseNameEl.textContent = result.name;
        confidenceScoreEl.textContent = `${result.confidence} Confidence`;
        severityFillEl.style.width = result.severityVal;
        severityTextEl.textContent = result.severity;
        organicRemedyEl.textContent = result.organic;
        chemicalRemedyEl.textContent = result.chemical;

        // Color coding for healthy vs disease
        if (result.name.includes("Healthy")) {
            diseaseNameEl.style.color = "var(--primary)";
            severityFillEl.style.backgroundColor = "var(--primary)";
        } else {
            diseaseNameEl.style.color = "var(--danger)";
            severityFillEl.style.backgroundColor = "var(--danger)";
        }

        // Show Results
        previewArea.classList.add('hidden');
        resultArea.classList.remove('hidden');
    }

    function resetApp() {
        imageInput.value = '';
        uploadArea.classList.remove('hidden');
        resultArea.classList.add('hidden');
        previewArea.classList.add('hidden');
        scanOverlay.style.display = 'block'; // Reset scan overlay
        processingStatus.innerHTML = '<div class="spinner"></div><p>Analyzing leaf patterns...</p>'; // Reset status text
    }
});
