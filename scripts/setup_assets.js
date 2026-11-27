const fs = require('fs');
const path = require('path');

const dirs = [
  'assets/images',
  'assets/images/ivan',
  'assets/images/trabajos',
  'assets/css',
  'assets/js'
];
dirs.forEach(d => fs.mkdirSync(d, { recursive: true }));

// Copy logo
if (fs.existsSync('logo.webp')) {
  fs.copyFileSync('logo.webp', 'assets/images/logo.webp');
  console.log('Copied logo.webp');
}

// Copy Ivan photos
const ivanDir = 'fotos ivan IA';
if (fs.existsSync(ivanDir)) {
  const files = fs.readdirSync(ivanDir);
  files.forEach((f, idx) => {
    let targetName = `ivan-alarcon-${idx + 1}.jpg`;
    if (f.includes('3bbaf79d')) targetName = 'ivan-alarcon-perfil.jpg';
    else if (f.includes('49405160')) targetName = 'ivan-alarcon-taller.jpg';
    else if (f.includes('be400e44')) targetName = 'ivan-alarcon-maestro.jpg';
    fs.copyFileSync(path.join(ivanDir, f), path.join('assets/images/ivan', targetName));
    console.log(`Copied ${f} -> ${targetName}`);
  });
}

// Copy trabajos
const mapTrabajos = {
  'estante.jfif': 'estante-industrial-madera-fierro.jpg',
  'griferia.jfif': 'instalacion-griferia-gasfiteria.jpg',
  'jardin.jfif': 'mantencion-jardines-paisajismo.jpg',
  'juego niño 1.webp': 'juego-infantil-madera-patio-1.webp',
  'juego niño 2.png': 'juego-infantil-madera-patio-2.png',
  'juego niño 3.jpg': 'juego-infantil-madera-patio-3.jpg',
  'juego niño 4.avif': 'juego-infantil-madera-patio-4.avif',
  'juego niño 5.jpeg': 'juego-infantil-madera-patio-5.jpg',
  'juego niño 6.webp': 'juego-infantil-madera-patio-6.webp',
  'juego niño 7.webp': 'juego-infantil-madera-patio-7.webp',
  'juego niño arenero.jpg': 'juego-infantil-arenero-madera.jpg',
  'poda 2.jfif': 'poda-arboles-altura-2.jpg',
  'poda.jfif': 'poda-arboles-frutales-1.jpg',
  'porton 2.webp': 'porton-corredera-fierro-madera-2.webp',
  'porton 3.jfif': 'porton-fierro-estructura-3.jpg',
  'porton 4.jpeg': 'porton-reja-seguridad-4.jpg',
  'porton 5.jfif': 'porton-corredera-acceso-5.jpg',
  'porton 6.jfif': 'porton-batiente-metalico-6.jpg',
  'porton 7.jpg': 'porton-diseno-moderno-7.jpg',
  'porton.jfif': 'porton-acceso-fierro-1.jpg',
  'proteccion 2.jpg': 'proteccion-ventana-seguridad-2.jpg',
  'proteccion 4.jpg': 'proteccion-ventana-seguridad-4.jpg',
  'proteccion.jfif': 'proteccion-ventana-fierro-1.jpg',
  'protecicon 3.jpg': 'proteccion-ventana-seguridad-3.jpg',
  'puerta.jfif': 'instalacion-puerta-seguridad.jpg',
  'repisa.webp': 'repisa-mueble-madera-1.webp',
  'repisa3.jpg': 'repisa-flotante-madera-3.jpg',
  'repisas.webp': 'repisas-estantes-medida-2.webp'
};

for (const [orig, dest] of Object.entries(mapTrabajos)) {
  const origPath = path.join('trabajos', orig);
  if (fs.existsSync(origPath)) {
    fs.copyFileSync(origPath, path.join('assets/images/trabajos', dest));
    console.log(`Copied ${orig} -> ${dest}`);
  } else {
    console.warn(`File not found: ${origPath}`);
  }
}
console.log('All assets processed successfully.');
