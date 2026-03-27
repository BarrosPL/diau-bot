const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ban')
        .setDescription('Bane um usuário do servidor.')
        .addUserOption(option => 
            option.setName('usuario')
                .setDescription('Selecione o usuário a ser banido')
                .setRequired(true)
        )
        .addStringOption(option => 
            option.setName('motivo')
                .setDescription('O motivo da punição')
                .setRequired(false)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
    async execute(interaction) {
        const targetUser = interaction.options.getUser('usuario');
        const reason = interaction.options.getString('motivo') ?? 'Nenhum motivo fornecido.';

        const targetMember = await interaction.guild.members.fetch(targetUser.id).catch(() => null);

        if (!targetMember) {
            return interaction.reply({ content: 'O usuário não foi encontrado no servidor.', ephemeral: true });
        }

        if (!targetMember.bannable) {
            return interaction.reply({ content: 'Eu não tenho as permissões necessárias para banir esse usuário (ele pode ter permissões de administrador ou um cargo acima do meu).', ephemeral: true });
        }

        await targetMember.ban({ reason });
        
        return interaction.reply({ content: `🔨 **${targetUser.tag}** foi banido pelo machado da justiça!\n**Motivo:** ${reason}` });
    },
};
