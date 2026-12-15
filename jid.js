// ============================================
// 🌸 JID - MANI MODE
// 👑 Developer: MANI MODE
// 💖 Boys Power Mode: ON
// ============================================

const { mani } = require('../mani');

mani({
    pattern: "jid",
    alias: ["id", "chatid", "gjid"],
    desc: "🌸 Get full JID of current chat (MANI MODE writes Only)",
    category: "owner",
    react: "🌸",
    filename: __filename
}, async (conn, mek, m, { from, isGroup, isOwner, isCreator, reply, sender }) => {
    try {
        if (!isOwner && !isCreator) {
            return reply(`🌸 Only my MANI MODE can use this! 🦁💖`);
        }

        if (isGroup) {
            return reply(`👥 *Group JID:*\n\`\`\`${from}\`\`\``);
        } else {
            return reply(`👤 *User JID:*\n\`\`\`${sender}\`\`\``);
        }

    } catch (e) {
        console.error("🌸 JID Error:", e);
        reply(`⚠️ Error: ${e.message}`);
    }
});

console.log('MANI MODE - JID plugin loaded! 💖');
