import fs from 'fs';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { pathToFileURL } from 'url';

// Helper function to extract festivals data safely
async function run() {
    console.log('Starting poster fetch...');
    const awardsPath = './src/data/awards.js';

    // Read current file
    let content = fs.readFileSync(awardsPath, 'utf-8');

    // Create a temporary module to import the data
    const tmpPath = './src/data/awards_tmp.js';
    fs.writeFileSync(tmpPath, content.replace('export const festivals =', 'export const festivals ='));

    const { festivals } = await import(pathToFileURL(tmpPath).href);
    fs.unlinkSync(tmpPath);

    // Map to store found posters to avoid duplicate searches
    const posterCache = {};

    for (const festival of festivals) {
        for (const award of festival.awards) {
            if (award.bestPicture === '해당없음') continue;

            const title = award.bestPicture;
            if (posterCache[title]) {
                award.posterUrl = posterCache[title];
                continue;
            }

            console.log(`Fetching poster for: ${title}`);
            try {
                // Scrape Naver Search
                const searchUrl = `https://search.naver.com/search.naver?where=nexearch&query=영화+${encodeURIComponent(title)}+정보`;
                const { data } = await axios.get(searchUrl, {
                    headers: {
                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
                    }
                });

                const $ = cheerio.load(data);
                // Naver movie poster selector usually: list_image, detail_info image etc
                let imgUrl = $('.detail_info .thumb img').attr('src') ||
                    $('.cm_info_box .detail_info img').attr('src') ||
                    $('.api_subject_bx .thumb img').attr('src') ||
                    $('._img').attr('src');

                if (imgUrl) {
                    // If it's a proxy link or data URI, we accept it as long as it works, but usually it's a search.pstatic.net url
                    award.posterUrl = imgUrl;
                    posterCache[title] = imgUrl;
                    console.log(`Found: ${imgUrl.substring(0, 50)}...`);
                } else {
                    console.log(`Not found for ${title}. Assigning fallback.`);
                    award.posterUrl = `https://via.placeholder.com/400x600/1e293b/ffffff?text=${encodeURIComponent(title)}`;
                }
            } catch (err) {
                console.error(`Error fetching ${title}: ${err.message}`);
                award.posterUrl = `https://via.placeholder.com/400x600/1e293b/ffffff?text=${encodeURIComponent(title)}`;
            }

            // Delay to avoid rate limiting
            await new Promise(r => setTimeout(r, 500));
        }
    }

    // Write back to awards.js
    const newContent = `export const festivals = ${JSON.stringify(festivals, null, 2)};\n`;
    fs.writeFileSync(awardsPath, newContent);
    console.log('Finished updating awards.js');
}

run();
