function drawChart(canvas, chart) {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(320, rect.width) * dpr;
    canvas.height = Math.max(240, rect.height) * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;
    const padding = { top: 26, right: 20, bottom: 52, left: 58 };
    const innerW = width - padding.left - padding.right;
    const innerH = height - padding.top - padding.bottom;
    const allValues = chart.series.flatMap(s => s.data);
    const max = Math.max(...allValues) * 1.18;

    ctx.clearRect(0, 0, width, height);
    ctx.font = '12px Segoe UI, Arial';
    ctx.strokeStyle = 'rgba(255,255,255,.12)';
    ctx.fillStyle = 'rgba(238,244,255,.7)';
    ctx.lineWidth = 1;

    for (let i = 0; i <= 4; i++) {
        const y = padding.top + innerH - (innerH * i / 4);
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(width - padding.right, y);
        ctx.stroke();
        const value = Math.round(max * i / 4);
        ctx.fillText(`${value} ${chart.unit}`, 8, y + 4);
    }

    const colors = ['#82c7ff', '#b9f3d4', '#ffb38a'];
    if (chart.type === 'line') {
        chart.series.forEach((series, si) => {
            ctx.strokeStyle = colors[si % colors.length];
            ctx.fillStyle = colors[si % colors.length];
            ctx.lineWidth = 3;
            ctx.beginPath();
            series.data.forEach((value, i) => {
                const x = padding.left + innerW * (i / Math.max(1, chart.labels.length - 1));
                const y = padding.top + innerH - (value / max) * innerH;
                if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            });
            ctx.stroke();
            series.data.forEach((value, i) => {
                const x = padding.left + innerW * (i / Math.max(1, chart.labels.length - 1));
                const y = padding.top + innerH - (value / max) * innerH;
                ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
                ctx.fillText(value.toString(), x - 8, y - 12);
            });
        });
    } else {
        const groups = chart.labels.length;
        const seriesCount = chart.series.length;
        const groupW = innerW / groups;
        const barW = Math.min(52, groupW / (seriesCount + 1.6));
        chart.labels.forEach((label, i) => {
            chart.series.forEach((series, si) => {
                const value = series.data[i];
                const x = padding.left + i * groupW + groupW / 2 - (barW * seriesCount) / 2 + si * barW;
                const y = padding.top + innerH - (value / max) * innerH;
                const h = (value / max) * innerH;
                ctx.fillStyle = colors[si % colors.length];
                roundRect(ctx, x, y, barW * .78, h, 8);
                ctx.fill();
                ctx.fillStyle = 'rgba(238,244,255,.86)';
                ctx.fillText(value.toString(), x - 2, y - 8);
            });
        });
    }

    ctx.fillStyle = 'rgba(238,244,255,.72)';
    ctx.textAlign = 'center';
    chart.labels.forEach((label, i) => {
        const x = padding.left + innerW * ((i + .5) / chart.labels.length);
        wrapText(ctx, label, x, height - 34, Math.min(150, innerW / chart.labels.length), 13);
    });
    ctx.textAlign = 'left';

    let legendX = padding.left;
    chart.series.forEach((series, si) => {
        ctx.fillStyle = colors[si % colors.length];
        ctx.fillRect(legendX, 4, 12, 12);
        ctx.fillStyle = 'rgba(238,244,255,.82)';
        ctx.fillText(series.name, legendX + 18, 15);
        legendX += ctx.measureText(series.name).width + 52;
    });
}

function roundRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let offset = 0;
    for (const word of words) {
        const test = line + word + ' ';
        if (ctx.measureText(test).width > maxWidth && line.length > 0) {
            ctx.fillText(line.trim(), x, y + offset);
            line = word + ' ';
            offset += lineHeight;
        } else {
            line = test;
        }
    }
    ctx.fillText(line.trim(), x, y + offset);
}
