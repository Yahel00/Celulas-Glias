const {chromium}=require('/opt/node-tools/node_modules/playwright');
const {spawn}=require('child_process');
(async()=>{
  const [,,html,out]=process.argv,FPS=30;
  const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
  await p.addInitScript(()=>{window.__noLoop=true});
  await p.goto('file://'+html,{waitUntil:'networkidle'});
  await p.addStyleTag({content:'.wrap>*:not(.stage){display:none!important}.wrap{max-width:none;padding:0!important}.stage{position:fixed;inset:0;border:0;border-radius:0;aspect-ratio:auto}body{overflow:hidden}'});
  await p.evaluate(()=>document.fonts.ready);
  const T=await p.evaluate(()=>getTotal()),N=Math.ceil(T*FPS);
  const ff=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate',''+FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});
  for(let i=0;i<N;i++){await p.evaluate(x=>renderAt(x),i/FPS);const buf=await p.screenshot({type:'jpeg',quality:94});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(i%300===0)console.log(i,'/',N)}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',T);
})();
