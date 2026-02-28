const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('heures')
        .setDescription('Affiche le nombre d’heures restantes'),
    async execute(interaction) {

        const today = new Date();
        const target = new Date(today.getFullYear(), 8, 1);
        if (today > target) target.setFullYear(today.getFullYear() + 1);

        const diff = target - today;
        const hoursLeft = Math.floor(diff / (1000 * 60 * 60));

        const embed = new EmbedBuilder()
            .setTitle("⏰ Heures restantes")
            .setDescription(`Il reste **${hoursLeft} heures** avant le 1er septembre.`)
            .setColor("#1E90FF")
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    }
};