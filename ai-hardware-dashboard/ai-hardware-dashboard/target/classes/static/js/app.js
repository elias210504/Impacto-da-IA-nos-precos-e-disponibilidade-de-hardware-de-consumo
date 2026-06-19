async function loadDashboard() {
    const response = await fetch('/api/dashboard');
    const data = await response.json();

    document.getElementById('page-title').textContent = data.title;
    document.getElementById('hypothesis').textContent = data.hypothesis;

    document.getElementById('cards').innerHTML = data.cards.map(card => `
        <article class="card">
            <div class="label">${card.label}</div>
            <div class="value">${card.value}</div>
            <p class="detail">${card.detail}</p>
        </article>
    `).join('');

    const charts = document.getElementById('charts');
    charts.innerHTML = data.charts.map(chart => `
        <article class="chart-card">
            <h3>${chart.title}</h3>
            <p class="subtitle">${chart.subtitle}</p>
            <div class="chart-wrap"><canvas id="chart-${chart.id}"></canvas></div>
            <p class="source-note">${chart.sourceNote}</p>
        </article>
    `).join('');
    data.charts.forEach(chart => drawChart(document.getElementById(`chart-${chart.id}`), chart));
    window.addEventListener('resize', () => data.charts.forEach(chart => drawChart(document.getElementById(`chart-${chart.id}`), chart)));

    document.getElementById('timeline').innerHTML = data.timeline.map(item => `
        <div class="timeline-item">
            <div class="timeline-date">${item.date}</div>
            <div class="timeline-title">${item.title}</div>
            <div class="timeline-text">${item.text}</div>
        </div>
    `).join('');

    document.getElementById('conclusions').innerHTML = data.conclusions.map(item => `<li>${item}</li>`).join('');

    document.getElementById('sources').innerHTML = data.sources.map(source => `
        <article class="source-card">
            <h3>${source.name}</h3>
            <p>${source.usage}</p>
            <a href="${source.url}" target="_blank" rel="noreferrer">${source.url}</a>
        </article>
    `).join('');
}

async function loadMercadoLivre() {
    const q = document.getElementById('ml-query').value.trim();
    const box = document.getElementById('ml-results');
    box.innerHTML = '<p>Buscando...</p>';
    try {
        const response = await fetch('/api/live/mercadolivre?q=' + encodeURIComponent(q));
        const data = await response.json();
        if (data.error) {
            box.innerHTML = `<p>${data.error}<br><small>${data.detail || ''}</small></p>`;
            return;
        }
        const avg = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(data.averagePrice || 0);
        box.innerHTML = `
            <p><strong>Média dos 10 primeiros resultados:</strong> ${avg}</p>
            ${(data.items || []).map(item => `
                <div class="result-row">
                    <a href="${item.permalink}" target="_blank" rel="noreferrer">${item.title}</a>
                    <strong>${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price)}</strong>
                </div>
            `).join('')}
        `;
    } catch (error) {
        box.innerHTML = '<p>Erro ao consultar API ao vivo.</p>';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadDashboard();
    document.getElementById('ml-button').addEventListener('click', loadMercadoLivre);
});
