const {app,BrowserWindow,Menu}=require('electron');
const path=require('path');
app.whenReady().then(()=>{
  Menu.setApplicationMenu(process.platform==='darwin'?Menu.buildFromTemplate([{role:'appMenu'},{role:'editMenu'}]):null);
  const w=new BrowserWindow({width:1400,height:900,backgroundColor:'#17202b',title:'Octavo Jugador',webPreferences:{backgroundThrottling:false}});
  w.maximize();
  w.loadFile(path.join(__dirname,'index.html'));
});
app.on('window-all-closed',()=>app.quit());
