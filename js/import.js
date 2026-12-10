function importLocalData(file) {
    if (!file) {
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
        let data;

        try {
            data = JSON.parse(event.target.result);

            if (
                typeof data !== "object" ||
                data === null ||
                Array.isArray(data)
            ) {
                throw new Error("Ongeldig JSON-bestand.");
            }
        } catch (error) {
            alert("Fout bij importeren: " + error.message);
            return;
        }

        // Controleer of localStorage beschikbaar is
        try {
            localStorage.setItem("__bw_test__", "test");
            localStorage.removeItem("__bw_test__");
        } catch (error) {
            alert("LocalStorage is niet beschikbaar: " + error.message);
            return;
        }

        // Bewaar huidige gegevens voor eventueel herstel
        const backup = {};

        for (const key of Object.keys(data)) {
            backup[key] = localStorage.getItem(key);
        }

        try {
            // Importeer alle gegevens
            for (const [key, value] of Object.entries(data)) {
                localStorage.setItem(
                    key,
                    typeof value === "string"
                        ? value
                        : JSON.stringify(value)
                );
            }

            alert("Backup succesvol geïmporteerd!");

            // Herlaad de pagina zodat alle gegevens worden ingeladen
            location.reload();

        } catch (error) {
            // Herstel oude gegevens als importeren mislukt
            try {
                for (const [key, value] of Object.entries(backup)) {
                    if (value === null) {
                        localStorage.removeItem(key);
                    } else {
                        localStorage.setItem(key, value);
                    }
                }
            } catch (restoreError) {
                alert("Let op: niet alle oude gegevens konden worden hersteld.");
            }

            alert("Fout bij importeren: " + error.message);
        }
    };

    reader.onerror = function() {
        alert("Het bestand kon niet worden gelezen. Probeer het opnieuw.");
    };

    reader.readAsText(file, "UTF-8");
}


// Importknop en bestandskiezer
document.addEventListener("DOMContentLoaded", function() {

    const importButton = document.getElementById("import-btn");
    const fileInput = document.getElementById("import-file-input");

    if (!importButton || !fileInput) {
        console.error("Importknop of bestandsinvoer niet gevonden.");
        return;
    }

    // Open bestandskiezer rechtstreeks vanuit gebruikersactie
    importButton.addEventListener("click", function() {
        fileInput.click();
    });

    // Verwerk geselecteerd bestand
    fileInput.addEventListener("change", function(event) {
        const file = event.target.files[0];

        if (file) {
            importLocalData(file);
        }

        // Maakt het mogelijk hetzelfde bestand opnieuw te selecteren
        fileInput.value = "";
    });

});
