const { SlashCommandBuilder } = require('discord.js');
const { useQueue } = require('discord-player');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('skip')
        .setDescription('Pula a música que está tocando agora.'),
    async execute(interaction) {
        const queue = useQueue(interaction.guild.id);
        
        if (!queue || !queue.isPlaying()) {
            return interaction.reply({ content: 'Não há nenhuma música tocando no momento para pular.', ephemeral: true });
        }

        queue.node.skip();
        return interaction.reply('Música pulada! ⏭️');
    },
};
