const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('clear')
        .setDescription('Apaga mensagens do canal.')
        .addIntegerOption(option => 
            option.setName('quantidade')
                .setDescription('Número de mensagens para apagar (1-100)')
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
    async execute(interaction) {
        const amount = interaction.options.getInteger('quantidade');

        if (amount < 1 || amount > 100) {
            return interaction.reply({ content: 'Você precisa inserir um número entre 1 e 100.', ephemeral: true });
        }

        await interaction.channel.bulkDelete(amount, true).catch(error => {
            console.error(error);
            interaction.reply({ content: 'Ocorreu um erro ao tentar apagar as mensagens neste canal!', ephemeral: true });
        });

        await interaction.reply({ content: `Foram apagadas ${amount} mensagens com sucesso.`, ephemeral: true });
    },
};
