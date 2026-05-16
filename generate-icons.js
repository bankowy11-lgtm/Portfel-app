const { createCanvas } = require('canvas');
const fs = require('fs');

function makeIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  
  // Background
  const bg = ctx.createLinearGradient(0, 0, size, size);
  bg.addColorStop(0, '#0c0e1c');
  bg.addColorStop(1, '#060810');
  ctx.fillStyle = bg;
  ctx.roundRect(0, 0, size, size, size * 0.2);
  ctx.fill();
  
  // Border
  ctx.strokeStyle = 'rgba(0,212,170,0.3)';
  ctx.lineWidth = size * 0.02;
  ctx.roundRect(size*0.01, size*0.01, size*0.98, size*0.98, size * 0.2);
  ctx.stroke();
  
  // Chart line
  const pts = [0.15, 0.6, 0.35, 0.45, 0.5, 0.5, 0.65, 0.35, 0.85, 0.25];
  ctx.beginPath();
  ctx.strokeStyle = '#00d4aa';
  ctx.lineWidth = size * 0.04;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  for (let i = 0; i < pts.length; i += 2) {
    const x = pts[i] * size;
    const y = pts[i+1] * size;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();
  
  // P letter
  ctx.font = `bold ${size*0.28}px Arial`;
  ctx.fillStyle = '#e2e8f2';
  ctx.textAlign = 'center';
  ctx.fillText('P', size*0.5, size*0.88);
  
  return canvas.toBuffer('image/png');
}

try {
  fs.writeFileSync('/home/claude/portfel-app/icon-192.png', makeIcon(192));
  fs.writeFileSync('/home/claude/portfel-app/icon-512.png', makeIcon(512));
  console.log('Icons created');
} catch(e) {
  console.log('Canvas not available, using SVG fallback');
}
