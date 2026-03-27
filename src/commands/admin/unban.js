const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('unban')
        .setDescription('Desbane um usuário do servidor através do seu ID numérico.')
        .addStringOption(option => 
            option.setName('id')
                .setDescription('O ID da conta do usuário a ser desbanido')
                .setRequired(true)
        )
        .addStringOption(option => 
            option.setName('motivo')
                .setDescription('Motivo do perdão/desbanimento')
                .setRequired(false)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
    async execute(interaction) {
        const userId = interaction.options.getString('id');
        const reason = interaction.options.getString('motivo') ?? 'Nenhum motivo fornecido.';

        try {
            await interaction.guild.bans.remove(userId, reason);
            return interaction.reply({ content: `✅ O usuário com ID **${userId}** foi desbanido com sucesso e já pode voltar ao servidor!\n**Motivo:** ${reason}` });
        } catch (error) {
            console.error(error);
            return interaction.reply({ content: '❌ Não foi possível desbanir o usuário. Verifique se o ID está 100% correto ou se ele(a) de fato está na lista de banidos do servidor.', ephemeral: true });
        }
    },
};
