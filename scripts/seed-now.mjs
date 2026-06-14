// Run with: node scripts/seed-now.mjs
const res = await fetch('http://localhost:3000/api/foods?seed=true', { method: 'POST' });
const data = await res.json();
console.log('Seed result:', JSON.stringify(data, null, 2));
