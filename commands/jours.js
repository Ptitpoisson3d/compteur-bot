const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('jours')
        .setDescription('Affiche le nombre de jours restants'),
    async execute(interaction) {

        const today = new Date();
        const target = new Date(today.getFullYear(), 8, 1);
        if (today > target) target.setFullYear(today.getFullYear() + 1);

        const diff = target - today;
        const daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));

        const embed = new EmbedBuilder()
            .setTitle("📅 Jours restants")
            .setDescription(`Il reste **${daysLeft} jours** avant le 1er septembre.`)
            .setColor("#00FF00")
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    }
};