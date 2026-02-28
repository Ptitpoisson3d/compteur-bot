const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('progression')
        .setDescription('Pourcentage écoulé jusqu’au 1er septembre'),
    async execute(interaction) {

        const today = new Date();
        const start = new Date(today.getFullYear(), 0, 1);
        const target = new Date(today.getFullYear(), 8, 1);

        const total = target - start;
        const passed = today - start;
        const percent = ((passed / total) * 100).toFixed(2);

        const embed = new EmbedBuilder()
            .setTitle("📊 Progression")
            .setDescription(`**${percent}%** de l’année écoulée`)
            .setColor("#FFD700")
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    }
};