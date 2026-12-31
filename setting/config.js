// ASAD - MD — setting/config.js
// Ye file tumhari apni hai — naam, number, channel yahan se badlo.
// Database band hai: bot local files se chalta hai, koi MongoDB nahi chahiye.
const fs = require('fs')

global.owner = "923307062276" // owner ka number, country code ke saath
global.OWNER_NAME = "ASAD - MD"
global.BOT_NAME = "ASAD - MD"
global.botName = "ASAD - MD"
global.botname = "ASAD - MD"
global.creatorName = "ASAD - MD"
global.author = "ASAD - MD"
global.footer = "ASAD - MD"
global.version = "V1"
global.location = "PAKISTAN"

global.logo = "https://kommodo.ai/i/f86eCDdCzXEHu1knHyjH"
global.banner = "https://kommodo.ai/i/f86eCDdCzXEHu1knHyjH"
global.menuImages = ["https://kommodo.ai/i/f86eCDdCzXEHu1knHyjH"]
global.channelJid = "120363413742204682@newsletter"
global.channelName = "ASAD - MD"

// Database OFF — bina database ke chalega, sessions/settings local disk par.
global.database = false
global.mongoUri = ""

global.prefa = ['.', '!', '#', '/', '@']
global.xprefix = '.'
global.status = false // false = self mode, true = public mode

global.link = "https://whatsapp.com/channel/0029VbECze61noz1jznzWg1D"
global.wagc ="https://whatsapp.com/channel/0029VbECze61noz1jznzWg1D"
global.thumbnail = "https://kommodo.ai/i/f86eCDdCzXEHu1knHyjH"
global.packname = "ASAD - MD"
global.themeemoji = "🚩"

global.autoRecording = false
global.autoTyping = false
global.autorecordtype = false
global.autoread = false
global.autobio = true
global.autoswview = false

global.mess = {
  wait: "⏳ ASAD - MD soch raha hai...",
  success: "✔️ Done — ASAD - MD",
  on: "✔️ ASAD - MD ACTIVE",
  off: "❌ OFF",
  query: { text: "Text kahan hai?", link: "Link kahan hai?" },
  error: { fitur: "Sorry, is feature me error aaya. Dobara try karo ya owner se rabta karo." },
  only: {
    group: "Sorry, ye feature sirf group me chalti hai.",
    private: "Sorry, ye feature sirf private chat me chalti hai.",
    owner: "Aap owner nahi hain, is liye ye command use nahi kar sakte. Ye command sirf ASAD - MD ke owner ke liye hai.",
    premium: "👑 Ye premium command hai — premium lene ke liye owner se rabta karein.",
    admin: "Sorry, ye feature sirf group admins ke liye hai.",
    badmin: "Pehle bot ko group admin banao.",
  }
}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
  fs.unwatchFile(file)
  console.log('\x1b[0;32m' + __filename + ' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})
