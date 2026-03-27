const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Mostra a lista de comandos do bot.'),
    async execute(interaction, client) {
        const commands = client.commands.map(cmd => `**/${cmd.data.name}**: ${cmd.data.description}`);
        const embed = new EmbedBuilder()
            .setTitle('Menu de Ajuda do Bot')
            .setDescription(commands.join('\n'))
            .setColor('#2C2F33');

        await interaction.reply({ embeds: [embed] });
    },
};
