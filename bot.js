const mineflayer = require('mineflayer')

const config = {
  host: process.env.MC_HOST || 'localhost',
  port: Number(process.env.MC_PORT || 25565),
  username: process.env.MC_USERNAME || 'MF',
  // Leave version unset for automatic protocol detection.
  // Set MC_VERSION only when your installed Mineflayer version supports it.
  version: process.env.MC_VERSION || undefined,
  auth: process.env.MC_AUTH || 'offline'
}

console.log(`Starting bot ${config.username} -> ${config.host}:${config.port}`)

const bot = mineflayer.createBot(config)

bot.once('spawn', () => {
  console.log('Bot joined the server.')
})

bot.on('chat', (username, message) => {
  if (username !== bot.username) {
    console.log(`<${username}> ${message}`)
  }
})

bot.on('kicked', reason => {
  console.log('Kicked:', reason)
})

bot.on('error', err => {
  console.error('Bot error:', err.message)
})

bot.on('end', () => {
  console.log('Disconnected.')
})
