const fs = require('node:fs');
const readline = require('node:readline');

async function processBanner() {
  const inputFile = '../banner.txt';
  const outputFile = 'modules.json';

  try {
    const fileStream = fs.createReadStream(inputFile);
    const rl = readline.createInterface({
      input: fileStream,
      crlfDelay: Infinity
    });

    const modules = [];

    for await (const line of rl) {
      modules.push({
        type: "custom",
        format: line
      });
    }

    const jsonOutput = { modules };

    fs.writeFileSync(outputFile, JSON.stringify(jsonOutput, null, 2));
    console.log(`✅ Archivo procesado con éxito. Revisa el archivo '${outputFile}'`);
    
  } catch (error) {
    console.error(`❌ Error procesando el archivo: ${error.message}`);
  }
}

processBanner();