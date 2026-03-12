document.getElementById('downloadForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const link = document.getElementById('videoLink').value;
    const loading = document.getElementById('loading');
    const result = document.getElementById('result');
    const btn = document.getElementById('submitBtn');

    loading.classList.remove('hidden');
    result.classList.add('hidden');
    btn.disabled = true;

    try {
        // Nembak ke API backend Python
        const response = await fetch('http://127.0.0.1:5000/api/download', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: link })
        });

        const data = await response.json();

        if (data.success) {
            result.innerHTML = `
                <h3>Sukses!</h3>
                <p style="color: #94a3b8; font-size: 0.85rem;">${data.title}</p>
                <a href="${data.download_url}" target="_blank" class="download-btn">Unduh MP4</a>
            `;
        } else {
            result.innerHTML = `<p style="color: #ef4444;">Gagal: ${data.message}</p>`;
        }
    } catch (error) {
        result.innerHTML = `<p style="color: #ef4444;">Error Server. Pastikan backend Python sudah berjalan, tuan.</p>`;
    } finally {
        loading.classList.add('hidden');
        result.classList.remove('hidden');
        btn.disabled = false;
    }
});