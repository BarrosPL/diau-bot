const { SlashCommandBuilder } = require('discord.js');
const { useMainPlayer, QueryType } = require('discord-player');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('play')
        .setDescription('Toca uma música no canal de voz.')
        .addStringOption(option => 
            option.setName('musica')
                .setDescription('O nome ou link da música que você quer tocar')
                .setRequired(true)
        )
        .addStringOption(option => 
            option.setName('plataforma')
                .setDescription('Forçar busca em outra plataforma se der erro de copyright (Opcional)')
                .addChoices(
                    { name: 'Pesquisa YouTube', value: 'youtube' },
                    { name: 'Pesquisa SoundCloud', value: 'soundcloud' },
                    { name: 'Pesquisa Spotify', value: 'spotify' }
                )
                .setRequired(false)
        ),
    async execute(interaction) {
        const player = useMainPlayer();
        const channel = interaction.member?.voice?.channel;
        
        if (!channel) {
            return interaction.reply({ content: 'Você precisa estar em um canal de voz para tocar música!', ephemeral: true });
        }

        const query = interaction.options.getString('musica', true);
        const plataforma = interaction.options.getString('plataforma');

        const engineOpts = {
            'youtube': QueryType.YOUTUBE_SEARCH,
            'soundcloud': QueryType.SOUNDCLOUD_SEARCH,
            'spotify': QueryType.SPOTIFY_SEARCH
        };

        // ALTERAÇÃO DE OURO: Usamos o SoundCloud como padrão em vez do AUTO (YouTube)
        const searchEngine = plataforma ? engineOpts[plataforma] : QueryType.SOUNDCLOUD_SEARCH;

        // O processo pode demorar alguns segundos, então deferimos a resposta
        await interaction.deferReply();

        try {
            const { track } = await player.play(channel, query, {
                nodeOptions: {
                    metadata: interaction
                },
                searchEngine: searchEngine
            });

            return interaction.followUp(`**${track.title}** foi adicionada à fila! 🎶`);
        } catch (e) {
            console.error(e);
            return interaction.followUp(`Algo deu errado ao tentar tocar a música: ${e.message}`);
        }
    },
};
