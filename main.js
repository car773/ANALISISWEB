const auditData = {
    performance: { score: 72, label: "Necesita Mejora", color: "text-orange-500" },
    accessibility: { score: 85, label: "Buena", color: "text-green-500" },
    bestPractices: { score: 60, label: "Mala", color: "text-red-500" },
    seo: { score: 90, label: "Buena", color: "text-green-500" }
};

function runAudit() {
    const resultsArea = document.getElementById('resultsArea');
    const detailsArea = document.getElementById('detailsArea');

    // Simulación de carga y renderizado de métricas principales
    resultsArea.innerHTML = Object.entries(auditData).map(([key, data]) => `
        <div class="bg-white p-6 rounded-xl shadow-md border-b-4 ${data.color.replace('text', 'border')}">
            <h3 class="capitalize font-bold text-slate-500">${key}</h3>
            <div class="text-4xl font-black ${data.color} my-2">${data.score}</div>
            <p class="text-sm font-medium">${data.label}</p>
        </div>
    `).join('');

    // Detalle Técnico basado en tus especificaciones
    detailsArea.innerHTML = `
        <div class="bg-white p-6 rounded-xl shadow-md">
            <h3 class="text-lg font-bold mb-4 border-b pb-2">Análisis de Performance</h3>
            <ul class="space-y-3">
                <li class="flex justify-between"><span>Reducción ejecución JS:</span> <span class="text-red-500 font-mono">Alta</span></li>
                <li class="flex justify-between"><span>Trabajo hilo principal:</span> <span class="font-mono">4.9s</span></li>
                <li class="bg-blue-50 p-3 rounded text-sm text-blue-800 italic">
                    Tip: Mejora el tiempo de bloqueo total reduciendo scripts de terceros.
                </li>
            </ul>
        </div>
        <div class="bg-white p-6 rounded-xl shadow-md">
            <h3 class="text-lg font-bold mb-4 border-b pb-2">Seguridad y Mejores Prácticas</h3>
            <ul class="space-y-3 text-sm">
                <li class="text-red-600 font-bold">⚠️ CSP no segura contra ataques XSS.</li>
                <li class="text-orange-600 italic">⚠️ Contraste insuficiente entre fondo y texto.</li>
                <li class="text-green-600">✓ Meta tags SEO configurados correctamente.</li>
            </ul>
        </div>
    `;
}