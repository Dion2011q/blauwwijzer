
function downloadLocalData() {
    const data = {};

    // Collect all localStorage data
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        data[key] = localStorage.getItem(key);
    }

    // Create JSON backup
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], {
        type: 'application/json;charset=utf-8'
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `backup-${new Date().toISOString().split('T')[0]}.json`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Give the browser time to process the download
    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);
}
