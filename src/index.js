const {app, BrowserWindow, ipcMain} = require("electron")
const path = require("path")
const sysinfo = require("systeminformation")

app.whenReady()
.then(function(){
    const win = new BrowserWindow({
        autoHideMenuBar: true,
        backgroundColor: "#fff",
        center: true,
        height: 300,
        icon: path.join(__dirname, "icon.png"),
        resizable: false,
        title: "Packaging",
        width: 300,
        webPreferences: {
            preload: path.join(__dirname, "preload.js")
        }
    })
    win.loadFile(path.join(__dirname, "public", "index.html"))
    ipcMain.handle("getData", async function(){
        return sysinfo.cpu()
    })
})