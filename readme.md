# v2builder

Import the discord.js Components V2 builders with one line instead of listing them at the top of every file.

```js
require('#v2builder');

const container = new ContainerBuilder()
    .addTextDisplayComponents((text) => text.setContent('## Hello'));
```

## Add it to your bot

You need discord.js v14 with Components V2 support. I use 14.29.

1. Copy `lib/v2builder.js` into a `lib` folder in your bot.
2. Run this in your bot's folder:

   ```
   npm pkg set "imports.#v2builder=./lib/v2builder.js"
   ```

3. Put `require('#v2builder');` at the top of any file that needs it. The path is the same from every folder.

If your bot uses `import` instead of `require`, name the file `v2builder.cjs`, use that name in step 2, and write `import '#v2builder';`.

## What you get

- `SlashCommandBuilder`
- `ContainerBuilder`
- `TextDisplayBuilder`
- `SectionBuilder`
- `SeparatorBuilder`
- `MediaGalleryBuilder`
- `ButtonBuilder`
- `ButtonStyle`
- `MessageFlags`
- `PermissionFlagsBits`

To add another one, put its name in both lists in `lib/v2builder.js`.

## How it works

The file imports the builders and puts them on `globalThis`, so they work without a variable. The `#v2builder` name comes from `imports` in `package.json`, which is built into Node.

Because they're globals, your editor may not autocomplete them and ESLint may call them undefined.

## Try the example bot

You need Node 20.12 or newer.

```
git clone https://github.com/Kadyns1911/v2builder.git
cd v2builder
npm install
```

Rename `.env.example` to `.env`, put your bot token after `token=`, then run `node index.js` and try `/ping`.

Use a test bot. It replaces that bot's server commands when it starts.

## License

MIT