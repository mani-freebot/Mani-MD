// ============================================================
// patch-baileys.js — runs automatically after every `npm install`
// (package.json "postinstall").
//
// The raza-baileys library ships with its author's OWN channel
// invite hardcoded: every connecting number auto-follows that
// channel and auto-reacts to its posts. The owner ordered that
// the bot must follow ONLY the owner's channel instead.
//
// This patch rewrites that one invite code inside the installed
// library to the owner's channel invite. Fail-safe: any problem
// here must never break the install or the bot.
// ============================================================
try {
    const fs = require('fs');
    const path = require('path');

    const RAZA_INVITE = '0029VbDNJqr47Xe9YIgMKR1O'; // library author's channel
    const OWNER_INVITE = '0029VbEHpir6mYPSxtiCRs2q'; // MANI MODE — owner's channel

    const target = path.join(__dirname, 'node_modules', 'raza-baileys', 'lib', 'Socket', 'index.js');
    if (fs.existsSync(target)) {
        let code = fs.readFileSync(target, 'utf8');
        if (code.includes(RAZA_INVITE)) {
            code = code.split(RAZA_INVITE).join(OWNER_INVITE);
            fs.writeFileSync(target, code);
            console.log('[patch-baileys] auto-follow channel set to the OWNER channel');
        } else if (code.includes(OWNER_INVITE)) {
            console.log('[patch-baileys] already set to the OWNER channel');
        } else {
            console.log('[patch-baileys] invite code not found — library layout changed, nothing patched');
        }
    } else {
        console.log('[patch-baileys] raza-baileys not installed — nothing to patch');
    }
} catch (e) {
    console.log('[patch-baileys] skipped:', e.message);
}
