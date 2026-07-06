const dns = require("dns");

dns.resolveSrv("_mongodb._tcp.cluster0.9k36sg6.mongodb.net", (err, records) => {
  console.log("Error:", err);
  console.log("Records:", records);
});