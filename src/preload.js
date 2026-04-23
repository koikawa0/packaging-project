const {contextBridge, ipcRenderer} = require("electron")
contextBridge.exposeInMainWorld("electron", {
    getData: function() {
        return ipcRenderer.invoke("getData")
    }
})