const { SlashCommandBuilder } = require('discord.js');
const { useQueue } = require('discord-player');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('stop')
        .setDescription('Para a música atual e limpa a fila do bot.'),
    async execute(interaction) {
        const queue = useQueue(interaction.guild.id);
        
        if (!queue || !queue.isPlaying()) {
            return interaction.reply({ content: 'Não há nenhuma música tocando no momento.', ephemeral: true });
        }

        queue.delete();
        return interaction.reply('A música foi parada e a fila foi limpa. Até mais! 👋');
    },
};
