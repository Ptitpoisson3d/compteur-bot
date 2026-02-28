const { Client, GatewayIntentBits, Collection, Routes, EmbedBuilder } = require('discord.js');
const { REST } = require('@discordjs/rest');
const cron = require('node-cron');
require('dotenv').config();
const fs = require('fs');

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
client.commands = new Collection();

const commandFiles = fs.readdirSync('./commands').filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    const command = require(`./commands/${file}`);
    client.commands.set(command.data.name, command);
}

client.once('ready', async () => {
    console.log(`Connecté en tant que ${client.user.tag}`);

    const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);
    const commands = client.commands.map(cmd => cmd.data.toJSON());

    await rest.put(
        Routes.applicationGuildCommands(client.user.id, process.env.GUILD_ID),
        { body: commands }
    );

    console.log("Commandes enregistrées !");

    cron.schedule('30 10 * * *', async () => {
        const channel = await client.channels.fetch(process.env.CHANNEL_ID);

        const today = new Date();
        const target = new Date(today.getFullYear(), 8, 1);
        if (today > target) target.setFullYear(today.getFullYear() + 1);

        const diff = target - today;
        const daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));

        const embed = new EmbedBuilder()
            .setTitle("📅 Décompte quotidien")
            .setDescription(`J-${daysLeft} avant que Discord soit retiré aux - de 15 ans.`)
            .setColor("#FF4500")
            .setTimestamp();

        await channel.send({ embeds: [embed] });

    }, { timezone: "Europe/Paris" });
});

client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);
    if (!command) return;

    await command.execute(interaction);
});

client.login(process.env.TOKEN);