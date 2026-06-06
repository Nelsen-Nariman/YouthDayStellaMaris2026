import fs from 'fs';
import path from 'path';

function main() {
  const customPath = path.join(process.cwd(), 'src', 'scraped', 'custom.js');
  if (!fs.existsSync(customPath)) {
    console.error('custom.js not found');
    return;
  }

  const code = fs.readFileSync(customPath, 'utf8');

  // Let's search for patterns like `children:"..."` or `jsx("...", { children: "..." })`
  // We can write a simple regex or script to extract all text strings and JSON structures of elements.
  // Let's find index offsets where "Sebelum memulai" is, or other texts, and print large chunks of code around those hotspots.
  
  const hotspots = [
    { name: 'Welcome Title', pattern: 'Sebelum memulai' },
    { name: 'Apa itu Stella Maris', pattern: 'Apa itu Stella Maris' },
    { name: 'Lokasi dan Waktu', pattern: 'Gereja Stella Maris, Pluit' },
    { name: 'Hubungi Laurentia', pattern: 'Hubungi Laurentia' },
    { name: 'Button Sponsor', pattern: 'btn-sponsor-contact' },
    // Let's add other potential targets or just find sections based on high text density
  ];

  console.log('--- FINDING APP SECTIONS ---');
  for (const h of hotspots) {
    const idx = code.indexOf(h.pattern);
    if (idx !== -1) {
      console.log(`\n===========================================`);
      console.log(`HOTSPOT FOUND: ${h.name} (Index ${idx})`);
      console.log(`===========================================`);
      const start = Math.max(0, idx - 1000);
      const end = Math.min(code.length, idx + 2000);
      console.log(code.slice(start, end));
    } else {
      console.log(`Hotspot NOT found: ${h.name} ("${h.pattern}")`);
    }
  }
}

main();
