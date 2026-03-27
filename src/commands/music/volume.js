const { SlashCommandBuilder } = require('discord.js');
const { useQueue } = require('discord-player');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('volume')
        .setDescription('Altera o volume do bot musical (1 a 100).')
        .addIntegerOption(option => 
            option.setName('nivel')
                .setDescription('Nível do volume ideal (1 a 100)')
                .setRequired(true)
        ),
    async execute(interaction) {
        const queue = useQueue(interaction.guild.id);
        
        if (!queue || !queue.isPlaying()) {
            return interaction.reply({ content: 'Não há nenhuma música tocando no momento!', ephemeral: true });
        }

        const vol = interaction.options.getInteger('nivel');

        if (vol < 1 || vol > 100) {
            return interaction.reply({ content: 'O volume precisa ser um número entre 1 e 100.', ephemeral: true });
        }

        const success = queue.node.setVolume(vol);

        return interaction.reply({ content: success ? `🔊 Volume musical alterado para **${vol}%** com sucesso!` : '❌ Houve um problema interno ao tentar mudar o volume.', ephemeral: false });
    },
};
