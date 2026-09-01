const EventEmitter = require("events");
const myEmitter = new EventEmitter("events");

myEmitter.on("click",()=>{
    console.log("Button clicked!");
});

myEmitter.emit("click");