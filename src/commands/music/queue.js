const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { useQueue } = require('discord-player');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('queue')
        .setDescription('Mostra as músicas que estão na fila.'),
    async execute(interaction) {
        const queue = useQueue(interaction.guild.id);
        
        if (!queue || !queue.isPlaying()) {
            return interaction.reply({ content: 'Não há nenhuma música tocando no momento.', ephemeral: true });
        }

        const currentTrack = queue.currentTrack;
        const tracks = queue.tracks.toArray().slice(0, 10).map((t, i) => `${i + 1}. **${t.title}** - ${t.author}`);

        const embed = new EmbedBuilder()
            .setTitle(`Fila de Reprodução - ${interaction.guild.name}`)
            .setDescription(`**Tocando agora:**\n${currentTrack.title} - ${currentTrack.author}\n\n**Próximas:**\n${tracks.join('\n') || 'Nenhuma música na fila.'}`)
            .setColor('#2C2F33');

        return interaction.reply({ embeds: [embed] });
    },
};
