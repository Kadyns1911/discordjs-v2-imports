const fs = require('node:fs');
const path = require('node:path');
const { Client, Events, GatewayIntentBits, MessageFlags } = require('discord.js');

const envFile = path.join(__dirname, '.env');
if (fs.existsSync(envFile)) process.loadEnvFile(envFile);

if (!process.env.TOKEN) {
    console.error("Token hasn't been configured in the .env file, add in the .env file (token=) for this to be configured.");
    process.exit(1);
}

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
const commands = new Map();

const commandsDir = path.join(__dirname, 'commands');
for (const file of fs.readdirSync(commandsDir)) {
    if (!file.endsWith('.js')) continue;
    const command = require(path.join(commandsDir, file));
    commands.set(command.data.name, command);
}

async function register(guild) {
    try {
        await guild.commands.set([...commands.values()].map((command) => command.data));
    } catch (error) {
        console.error(`Couldn't register commands in ${guild.name}:`, error);
    }
}

client.once(Events.ClientReady, async () => {
    console.log(`Logged in as ${client.user.tag}`);
    for (const guild of client.guilds.cache.values()) await register(guild);
});

client.on(Events.GuildCreate, register);

client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

    const command = commands.get(interaction.commandName);
    if (!command) return;

    try {
        await command.execute(interaction);
    } catch (error) {
        console.error(`/${interaction.commandName} failed:`, error);
        const reply = { content: 'Something went wrong, check the console.', flags: MessageFlags.Ephemeral };
        const send = interaction.replied || interaction.deferred ? 'followUp' : 'reply';
        await interaction[send](reply).catch(console.error);
    }
});

client.login(process.env.TOKEN);