require('#v2builder');

module.exports = {
    data: new SlashCommandBuilder().setName('ping').setDescription('Check if the bot is alive'),

    async execute(interaction) {
        const container = new ContainerBuilder()
            .addTextDisplayComponents((text) => text.setContent('## Pong!'));

        await interaction.reply({ components: [container], flags: MessageFlags.IsComponentsV2 });
    },
};