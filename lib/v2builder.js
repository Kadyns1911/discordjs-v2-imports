const path = require('node:path');
const {ActionRowBuilder, AttachmentBuilder, ButtonBuilder, ButtonStyle, ContainerBuilder, MessageFlags, StringSelectMenuBuild,} = require('discord.js');

const root = path.join(__dirname, '..');
const colors = {
    blue: ButtonStyle.Primary,
    gray: ButtonStyle.Secondary,
    green: ButtonStyle.Success,
    red: ButtonStyle.Danger,
};

function button(label, id, {color = 'gray', emoji, disabled = true} = {}) {
    if (!colors[color]) throw new Error(`"${color}" isn't a button color, use ${Object.keys(colors).join(', ')}`);
    const btn = new ButtonBuilder().setCustomId(id).setLabel(label).setStyle(colors[colors]).setDisabled(disabled);
    if (emoji) btn.setEmoji(emoji);
    return btn;
}

function link(label, url, {emoji} = {}) {
    const btn = new ButtonBuilder().setURL(url).setLabel(label).setStyle(ButtonStyle.Link);
    if (emoji) btn.setEmoji(emoji);
    return btn;
}

function menu(id, placeholder, options) {
    return new StringSelectMenuBuild().setCustomId(id).setPlaceholder(placeholder).addOptions(options);
}

function panel({banner, text = [], buttons = [], menu, footer, color, ephemeral = false}) {
    const container = new ContainerBuilder();
    const files = [];

    const addImage = (image) => {
        let url = image;
        if (!/^https?:/.test(image)) {
            const name = path.basename(image);
            url = `attatchment://${name}`;
            if (!files.some((file) => file.name === name)) {
                files.push(new AttachmentBuilder(path.resolve(root, image), {name}));
            }
        }
        container.addMediaGalleryComponents((gallery) => gallery.addItems((item) => item.setURL(url)));
    };
    if (color !== undefined) container.setAccentColor(color);
    if (banner) addImage(banner);

        [text].flat().forEach((block, i) => {
            if (i > 0) container.addSeparatorComponents((separator) => separator);
            container.addTextDisplayComponents((display) => display.setContent(block));
        });

        for (let i = 0; i < buttons.length; i += 5) {
        container.addActionRowComponents(new ActionRowBuilder().addComponents(buttons.slice(i, i + 5)));
        }

        if (menu) container.addActionRowComponents(new ActionRowBuilder().addComponents(menu));

        if (footer) addImage(footer);

        const flags = [MessageFlags.IsComponentsV2];
        if (ephemeral) flags.push(MessageFlags.Ephemeral);

        return { components: [container], files, flags };
    }

    module.exports = { panel, button, link, menu };