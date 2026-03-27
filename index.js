require('dotenv').config();
process.env.DP_FORCE_YTDL_MOD = 'play-dl'; // Força o motor principal de áudio a usar o play-dl (evita bloqueio de cifra do YouTube)
const { Client, GatewayIntentBits, Collection } = require('discord.js');
const { Player } = require('discord-player');
const { DefaultExtractors } = require('@discord-player/extractor');

// MINI SERVIDOR WEB PARA MANTER O BOT ALIVE (ESSENCIAL PARA HOSPEDAGENS FREE)
const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Bot de Música Online! ✅'));
app.listen(process.env.PORT || 3000, () => console.log('Mini-Servidor Web iniciado! 🚀'));

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildVoiceStates
    ]
});

client.commands = new Collection();

// Setup Player
const player = new Player(client);
player.extractors.loadMulti(DefaultExtractors);

player.events.on('playerError', async (queue, error) => {
    console.log(`[ERRO DO PLAYER] ${error.message}`);
    const track = queue.currentTrack;

    if (!track || queue.deleted) return;

    if (!track.fallbackLevel) track.fallbackLevel = 0;
    track.fallbackLevel++;

    if (track.fallbackLevel === 1) {
        if (queue.metadata && queue.metadata.channel) queue.metadata.channel.send(`🔄 Áudio principal bloqueado ou corrompido. Tentando versão do **SoundCloud**...`);
        
        try {
            const { QueryType } = require('discord-player');
            const result = await player.search(`${track.title} ${track.author}`, {
                requestedBy: track.requestedBy,
                searchEngine: QueryType.SOUNDCLOUD_SEARCH
            });
            
            if (result && result.tracks.length > 0) {
                const newTrack = result.tracks[0];
                newTrack.fallbackLevel = 1; 
                queue.insertTrack(newTrack, 0);
                if (!queue.node.isPlaying()) await queue.node.play();
                return;
            }
        } catch (e) { console.error(e); }
        
        // Se SoundCloud falhou ou não encontrou, forçamos o nível 2 imediatamente
        track.fallbackLevel = 2;
    }
    
    if (track.fallbackLevel === 2) {
        if (queue.metadata && queue.metadata.channel) queue.metadata.channel.send(`🔄 SoundCloud também falhou. Tentando última carta na manga reservada (**Spotify**)...`);
        
        try {
            const { QueryType } = require('discord-player');
            const result = await player.search(`${track.title} ${track.author}`, {
                requestedBy: track.requestedBy,
                searchEngine: QueryType.SPOTIFY_SEARCH
            });
            
            if (result && result.tracks.length > 0) {
                const newTrack = result.tracks[0];
                newTrack.fallbackLevel = 2;
                queue.insertTrack(newTrack, 0);
                if (!queue.node.isPlaying()) await queue.node.play();
                return;
            }
        } catch (e) { console.error(e); }
    }

    // Se chegou aqui, absolutamente nada funcionou
    if (queue.metadata && queue.metadata.channel) {
        queue.metadata.channel.send(`❌ Não foi possível tocar **${track.title}** de lugar nenhum. A música foi definitivamente bloqueada em todas as plataformas.`);
    }
});
player.events.on('error', (queue, error) => {
    console.log(`[ERRO GERAL] ${error.message}`);
});

// Load Handlers
require('./src/handlers/eventHandler')(client);
require('./src/handlers/commandHandler')(client);

client.login(process.env.DISCORD_TOKEN);
