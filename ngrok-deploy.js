const axios = require('axios');
const { PORT } = require('./variables');
const { exec } = require('child_process');
require('dotenv').config();

async function startNgrok() {
    console.log('Start ngrok: start process')
    exec(`start cmd /k "cd /d C:\\Program Files && ngrok http ${PORT}`, (error, stdout, stderr) => {
        if (error) {
            console.error(`Error ngrok: ${error.message}`);
            return;
        }
        if (stderr) {
            console.error(`stderr: ${stderr}`);
            return;
        }
        console.log(`stdout: ${stdout}`);
    });
    console.log('Start ngrok: end process')
}

async function getNgrokUrl() {
    console.log("Start getting ngrok's URL")
    try {
        const res = await axios.get(`http://127.0.0.1:4040/api/tunnels`);
        const publicUrl = res.data.tunnels[0].public_url;
        console.log('NGROK URL:', publicUrl);
        return publicUrl;
    } catch (error) {
        console.error('Failed to get ngrok URL:', error.message);
    }
}

async function setPublicUrlToBot (url) {
    console.log("Setting url to BOT")
    return await axios.get(`https://api.telegram.org/bot${process.env.TOKEN}/setWebhook?url=${url}`);
}

startNgrok()

setTimeout(async () => {
    const url = await getNgrokUrl();
    const result = await setPublicUrlToBot(url)
    console.log('Result of setting public URL', result.data)
}, 3000)
