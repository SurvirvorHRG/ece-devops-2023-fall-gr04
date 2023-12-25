const redis = require("redis")
const configure = require('./configure')

// Environment variables for cache
const cacheHostName = "ece-devops-2023-fall-gr04-lab4.redis.cache.windows.net"
const cachePassword = "8dFhka7VpNVnMrn3srk96eY1GnZNz3bgsAzCaHHvTP0="

if (!cacheHostName) throw Error("AZURE_CACHE_FOR_REDIS_HOST_NAME is empty")
if (!cachePassword) throw Error("AZURE_CACHE_FOR_REDIS_ACCESS_KEY is empty")

const config = configure()
var db = redis.createClient({
  // rediss for TLS
  url: `rediss://${cacheHostName}:6380`,
  password: cachePassword
})

process.on('SIGINT', function () {
  db.quit();
});

module.exports = db