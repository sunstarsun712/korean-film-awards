import fs from 'fs';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { pathToFileURL } from 'url';

async function run() {
    console.log('Starting people fetch...');
    const awardsPath = './src/data/awards.js';

    // Read current file
    let content = fs.readFileSync(awardsPath, 'utf-8');

    // Create a temporary module to import the data
    const tmpPath = './src/data/awards_tmp2.js';
    fs.writeFileSync(tmpPath, content.replace('export const festivals =', 'export const festivals ='));

    const { festivals } = await import(pathToFileURL(tmpPath).href);
    fs.unlinkSync(tmpPath);

    const peopleCache = {}; // name -> { image, filmography }

    // Extract all unique people
    for (const festival of festivals) {
        for (const award of festival.awards) {
            if (award.bestDirector && award.bestDirector !== '해당없음') {
                const nameMatch = award.bestDirector.match(/^([^(]+)/);
                if (nameMatch) {
                    const name = nameMatch[1].trim();
                    if (!peopleCache[name]) peopleCache[name] = { role: '감독' };
                }
            }
            if (award.bestActor && award.bestActor !== '해당없음') {
                const nameMatch = award.bestActor.match(/^([^(]+)/);
                if (nameMatch) {
                    const names = nameMatch[1].split(/[,\/]/).map(n => n.trim());
                    for (const name of names) {
                        if (!peopleCache[name]) peopleCache[name] = { role: '배우' };
                    }
                }
            }
            if (award.bestActress && award.bestActress !== '해당없음') {
                const nameMatch = award.bestActress.match(/^([^(]+)/);
                if (nameMatch) {
                    const name = nameMatch[1].trim();
                    if (!peopleCache[name]) peopleCache[name] = { role: '배우' };
                }
            }
        }
    }

    const resultData = {};

    const names = Object.keys(peopleCache);
    console.log(`Found ${names.length} unique people.`);

    for (const name of names) {
        console.log(`Fetching details for: ${name} (${peopleCache[name].role})`);
        try {
            const searchRole = peopleCache[name].role === '감독' ? '영화감독' : '배우';
            const searchUrl = `https://search.naver.com/search.naver?where=nexearch&query=${encodeURIComponent(searchRole + ' ' + name)}`;

            const { data } = await axios.get(searchUrl, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
                }
            });

            const $ = cheerio.load(data);
            // Try multiple selectors for profile image
            let imgUrl = $('.detail_profile img').attr('src') ||
                $('.profile_wrap img').attr('src') ||
                $('.detail_info .thumb img').attr('src') ||
                $('.cm_info_box .detail_info img').attr('src');

            // Try to find filmography (recent works)
            const filmography = [];
            // Look for list items that look like works
            $('.work_list._panel_list li').each((i, el) => {
                const title = $(el).find('.title').text().trim() || $(el).find('.text').text().trim();
                if (title && filmography.length < 5) filmography.push(title);
            });
            if (filmography.length === 0) {
                $('.record_wrap .record_list li').each((i, el) => {
                    const title = $(el).find('.title').text().trim() || $(el).text().trim();
                    if (title && filmography.length < 5) filmography.push(title);
                });
            }
            if (filmography.length === 0) {
                // Fallback for some other layouts
                $('.list_info li').each((i, el) => {
                    const title = $(el).find('a').text().trim();
                    if (title && title.length > 0 && filmography.length < 5) filmography.push(title);
                });
            }

            // If nothing found, provide a fallback image and dummy filmography
            if (!imgUrl) {
                imgUrl = `https://via.placeholder.com/200x200/4f46e5/ffffff?text=${encodeURIComponent(name)}`;
            }

            resultData[name] = {
                name,
                role: peopleCache[name].role,
                image: imgUrl,
                filmography: filmography.length > 0 ? filmography : ['정보를 가져오는데 실패했습니다.', '실제 페이지에서 확인 필요']
            };

            console.log(`Found: ${imgUrl ? 'Image Yes' : 'No Image'}, ${filmography.length} works`);
        } catch (err) {
            console.error(`Error fetching ${name}: ${err.message}`);
            resultData[name] = {
                name,
                role: peopleCache[name].role,
                image: `https://via.placeholder.com/200x200/ef4444/ffffff?text=${encodeURIComponent(name)}`,
                filmography: ['정보 없음']
            };
        }

        // Delay to avoid rate limiting
        await new Promise(r => setTimeout(r, 400));
    }

    const newContent = `export const peopleData = ${JSON.stringify(resultData, null, 2)};\n`;
    fs.writeFileSync('./src/data/people.js', newContent);
    console.log('Finished updating people.js');
}

run();
