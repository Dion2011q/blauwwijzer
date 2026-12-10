
function importLocalData(file) {
    if (!file) {
        alert("Geen bestand geselecteerd.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
        try {
            const data = JSON.parse(event.target.result);

            if (
                typeof data !== "object" ||
                data === null ||
                Array.isArray(data)
            ) {
                throw new Error("Ongeldig JSON-bestand.");
            }

            // Import new data without clearing everything
            for (const [key, value] of Object.entries(data)) {
                localStorage.setItem(key, 
                    typeof value === "string"
                        ? value
                        : JSON.stringify(value)
                );
            }

            alert("Data successfully imported!");

        } catch (error) {
            alert("Error importing file: " + error.message);
        }
    };

    reader.onerror = function() {
        alert("Het bestand kon niet worden gelezen.");
    };

    reader.readAsText(file, "UTF-8");
}

// File input
document.getElementById("fileInput").addEventListener("change", (e) => {
    importLocalData(e.target.files[0]);
});
