const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Responde com Pong! e mostra a latência do bot.'),
    async execute(interaction, client) {
        const sent = await interaction.reply({ content: 'Calculando ping...', fetchReply: true });
        const latency = sent.createdTimestamp - interaction.createdTimestamp;
        
        await interaction.editReply(`Pong! 🏓\nLatência do Bot: ${latency}ms\nLatência da API: ${Math.round(client.ws.ping)}ms`);
    },
};
