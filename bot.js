const { Client, LocalAuth } = require('whatsapp-web.js');

// Using LocalAuth so session persists after restarts
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: { 
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
        headless: true 
    }
});

// When QR code is needed
client.on('qr', (qr) => {
    // Railway logs will show this - we'll check it later
    console.log('QR RECEIVED - Scan this with WhatsApp:');
    console.log(qr);
});

client.on('ready', () => {
    console.log('✅ Bot is online and ready!');
});

// Message handler
client.on('message', async (message) => {
    const msg = message.body.toLowerCase();
    
    if (msg === '!ping') {
        await message.reply('pong! 🏓');
    }
    else if (msg === '!hello') {
        await message.reply('Hey there! How can I help you? 👋');
    }
    else if (msg === '!time') {
        await message.reply(`🕐 Current time: ${new Date().toLocaleString()}`);
    }
    else if (msg === '!help') {
        await message.reply(
            '📋 *Commands:*\n' +
            '!ping - Check if bot is alive\n' +
            '!hello - Get a greeting\n' +
            '!time - See current time\n' +
            '!help - Show this menu'
        );
    }
});

client.initialize();
