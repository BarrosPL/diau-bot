const fs = require('fs');
const path = require('path');
const { REST, Routes } = require('discord.js');

module.exports = (client) => {
    const commands = [];
    const commandsPath = path.join(__dirname, '../commands');

    if(fs.existsSync(commandsPath)) {
        const commandFolders = fs.readdirSync(commandsPath);

        for (const folder of commandFolders) {
            const folderPath = path.join(commandsPath, folder);
            if (fs.statSync(folderPath).isDirectory()) {
                const commandFiles = fs.readdirSync(folderPath).filter(file => file.endsWith('.js'));
                for (const file of commandFiles) {
                    const filePath = path.join(folderPath, file);
                    const command = require(filePath);
                    
                    if ('data' in command && 'execute' in command) {
                        client.commands.set(command.data.name, command);
                        commands.push(command.data.toJSON());
                        console.log(`[COMANDO] Carregado: ${command.data.name}`);
                    } else {
                        console.log(`[AVISO] Comando em ${filePath} inválido (falta 'data' ou 'execute').`);
                    }
                }
            }
        }
    }

    client.once('ready', async () => {
        const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);
        try {
            console.log(`Registrando ${commands.length} comandos (/) globais...`);
            
            await rest.put(
                Routes.applicationCommands(client.user.id),
                { body: commands },
            );

            console.log(`[SUCESSO] Comandos (/) sincronizados globalmente!`);
        } catch (error) {
            console.error(`[ERRO] Falha ao registrar comandos:`, error);
        }
    });
};
