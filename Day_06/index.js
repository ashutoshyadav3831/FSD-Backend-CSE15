const os = require("os")
console.log("free memory : ", os.freemem());
console.log("total memory : ",os.totalmem());
console.log("platform : ",os.platform());
console.log("architecure : ",os.arch());
console.log("cpu info : ",os.cpus());