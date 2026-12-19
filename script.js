const canvas = document.getElementById('drawingCanvas');
const ctx = canvas.getContext('2d');
const toolButtons = document.querySelectorAll('.tool-btn');
const colorPicker = document.getElementById('colorPicker');
const brushSize = document.getElementById('brushSize');
const sizeDisplay = document.getElementById('sizeDisplay');
const clearBtn = document.getElementById('clearBtn');
const saveBtn = document.getElementById('saveBtn');

let isDrawing = false;
let currentTool = 'brush';
let startX = 0;
let startY = 0;
let snapshot = null;

// Initialize white background for clean PNG export
ctx.fillStyle = '#ffffff';
ctx.fillRect(0, 0, canvas.width, canvas.height);

// Switch active tool
toolButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.tool-btn.active').classList.remove('active');
        btn.classList.add('active');
        currentTool = btn.dataset.tool;
    });
});

// Update brush size label
brushSize.addEventListener('input', () => {
    sizeDisplay.textContent = `${brushSize.value}px`;
});

function getMousePos(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY
    };
}

canvas.addEventListener('mousedown', (e) => {
    isDrawing = true;
    const pos = getMousePos(e);
    startX = pos.x;
    startY = pos.y;

    ctx.beginPath();
    ctx.lineWidth = brushSize.value;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = currentTool === 'eraser' ? '#ffffff' : colorPicker.value;

    snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    if (currentTool === 'brush' || currentTool === 'eraser') {
        ctx.moveTo(startX, startY);
    }
});

canvas.addEventListener('mousemove', (e) => {
    if (!isDrawing) return;
    const pos = getMousePos(e);

    if (currentTool === 'brush' || currentTool === 'eraser') {
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
    } else {
        ctx.putImageData(snapshot, 0, 0);
        ctx.beginPath();

        if (currentTool === 'line') {
            ctx.moveTo(startX, startY);
            ctx.lineTo(pos.x, pos.y);
        } else if (currentTool === 'rectangle') {
            ctx.rect(startX, startY, pos.x - startX, pos.y - startY);
        } else if (currentTool === 'circle') {
            const radius = Math.hypot(pos.x - startX, pos.y - startY);
            ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        }
        ctx.stroke();
    }
});

canvas.addEventListener('mouseup', () => {
    isDrawing = false;
});

canvas.addEventListener('mouseleave', () => {
    isDrawing = false;
});

// Clear canvas
clearBtn.addEventListener('click', () => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
});

// Download canvas as PNG
saveBtn.addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = 'Rakshana_Priya_Drawing.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
});
