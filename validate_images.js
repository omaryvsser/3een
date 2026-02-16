import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Paths
const mockDataPath = path.join(__dirname, 'src/data/mockData.js');
const dbJsonPath = path.join(__dirname, 'db.json');

// Regex to find URLs
const urlRegex = /https?:\/\/[^"'\s]+/g;

// Function to check URL status
const checkUrl = (url) => {
    return new Promise((resolve) => {
        const req = https.request(url, { method: 'HEAD', timeout: 5000 }, (res) => {
            resolve({ url, status: res.statusCode });
        });

        req.on('error', () => {
            // Try GET if HEAD fails
            const reqGet = https.get(url, { timeout: 5000 }, (res) => {
                resolve({ url, status: res.statusCode });
                reqGet.destroy();
            });
            reqGet.on('error', (err) => resolve({ url, status: 'ERROR: ' + err.message }));
        });

        req.on('timeout', () => {
            req.destroy();
            resolve({ url, status: 'TIMEOUT' });
        });

        req.end();
    });
};

async function main() {
    console.log('Starting Image Validation...');

    let allUrls = new Set();

    // 1. Read mockData.js
    try {
        const mockContent = fs.readFileSync(mockDataPath, 'utf8');
        const mockUrls = mockContent.match(urlRegex) || [];
        mockUrls.forEach(url => allUrls.add(url));
        console.log(`Found ${mockUrls.length} URLs in mockData.js`);
    } catch (err) {
        console.error('Error reading mockData.js:', err);
    }

    // 2. Read db.json
    try {
        const dbContent = fs.readFileSync(dbJsonPath, 'utf8');
        const dbUrls = dbContent.match(urlRegex) || [];
        dbUrls.forEach(url => allUrls.add(url));
        console.log(`Found ${dbUrls.length} URLs in db.json`);
    } catch (err) {
        console.error('Error reading db.json:', err);
    }

    const uniqueUrls = [...allUrls];
    console.log(`Total Unique URLs to check: ${uniqueUrls.length}`);

    // 3. Check URLs
    const results = [];
    // Process in chunks to avoid overwhelming network
    const chunkSize = 10;
    for (let i = 0; i < uniqueUrls.length; i += chunkSize) {
        const chunk = uniqueUrls.slice(i, i + chunkSize);
        const chunkResults = await Promise.all(chunk.map(checkUrl));
        results.push(...chunkResults);
        process.stdout.write(`\rChecked ${Math.min(i + chunkSize, uniqueUrls.length)} / ${uniqueUrls.length}`);
    }
    console.log('\nValidation Complete.');

    // 4. Report
    const broken = results.filter(r => r.status !== 200);

    console.log('\n--- BROKEN IMAGES ---');
    if (broken.length === 0) {
        console.log('No broken images found!');
    } else {
        broken.forEach(b => console.log(`[${b.status}] ${b.url}`));
    }
}

main();
