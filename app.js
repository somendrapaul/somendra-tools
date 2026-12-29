'use strict';
/* Somendra Paul Studio Tools — Hero 10. All processing is client-side. */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const WA_NUMBER='917209733998';
const PORTFOLIO='https://somendrapaul.vercel.app';

const ICONS={
 compress:'<path d="M8 3v5H3M16 3v5h5M8 21v-5H3M16 21v-5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
 passport:'<circle cx="12" cy="8" r="3.4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 20c1.4-3.2 4-4.6 7-4.6S17.6 16.8 19 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 convert:'<path d="M4 7h13M13 3l4 4-4 4M20 17H7M11 13l-4 4 4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
 album:'<path d="M4 4a2 2 0 0 1 2-2h14v18H6a2 2 0 0 0-2 2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M4 20a2 2 0 0 1 2-2h14" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="10" cy="8" r="1.6" fill="currentColor"/><path d="M7 15l3.5-3.5L13 14l2-2 3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
 split:'<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 5v14" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"/>',
 banner:'<rect x="3" y="6" width="18" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 20h18M7 18v2M12 18v2M17 18v2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 imgpdf:'<rect x="3" y="4" width="13" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8" cy="9" r="1.6" fill="currentColor"/><path d="M4 18l4.5-4.5L12 17l2.5-2.5L19 19" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M19 4v6M16.5 7.5L19 10l2.5-2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
 pdfmerge:'<path d="M7 3h7l4 4v14H7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 3v4h4M4 7v13h3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
 wa:'<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2.5-1-1 .8a6.6 6.6 0 0 1-1.7-1.7l.8-1-1-2.5L9 9.5z" fill="currentColor"/>',
 qr:'<rect x="4" y="4" width="6" height="6" fill="none" stroke="currentColor" stroke-width="2"/><rect x="14" y="4" width="6" height="6" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="14" width="6" height="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 14h3v3h-3zM20 14v.01M14 20v.01M17 17h3v3h-3z" fill="currentColor"/>',
 greeting:'<path d="M12 21c-4-3.2-7-5.9-7-9.4C5 8.6 7 6.5 9.5 6.5c1.1 0 2 .5 2.5 1.2.5-.7 1.4-1.2 2.5-1.2C17 6.5 19 8.6 19 11.6c0 3.5-3 6.2-7 9.4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 3v2M4.5 5l1.4 1.4M19.5 5L18.1 6.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
};
const icon=n=>`<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">${ICONS[n]||''}</svg>`;

const TOOLS=[
 {id:'album',cat:'Print & Album',icon:'album',name:'Wedding Album Maker',desc:'Auto-build 12×36 wedding album spreads from your photos, edit layouts and export print-ready JPG, PDF or ZIP.',kw:'album maker wedding album design software 12x36 auto layout spreads print'},
 {id:'compress',cat:'Image',icon:'compress',name:'Image Compressor to KB',desc:'Shrink any photo to 20KB, 50KB, 100KB or your own size for forms and uploads.',kw:'compress kb size reduce photo form upload'},
 {id:'passport',cat:'Photo',icon:'passport',name:'Passport Photo Maker',desc:'Crop your photo to passport size and download a print sheet with multiple copies.',kw:'passport photo print sheet id size'},
 {id:'convert',cat:'Image',icon:'convert',name:'JPG / PNG / WebP Converter',desc:'Convert one or many images between JPG, PNG and WebP. Bulk ZIP download included.',kw:'convert jpg png webp format bulk'},
 {id:'split',cat:'Print & Album',icon:'split',name:'Album Spread Splitter',desc:'Split a 12×36 wedding album spread at the exact centre into left and right 12×18 pages.',kw:'album spread split 12x36 12x18 wedding page'},
 {id:'banner',cat:'Print & Album',icon:'banner',name:'Banner Size & DPI Calculator',desc:'Enter banner size and viewing distance — get the right DPI and pixel size for sharp print.',kw:'banner flex dpi pixel size print calculator'},
 {id:'imgpdf',cat:'PDF',icon:'imgpdf',name:'Image to PDF',desc:'Turn multiple photos into one PDF. Reorder pages, choose A4 or fit-to-image.',kw:'image jpg photo to pdf make'},
 {id:'pdfmerge',cat:'PDF',icon:'pdfmerge',name:'PDF Merge',desc:'Join multiple PDF files into one. Reorder or remove files before merging.',kw:'merge join combine pdf'},
 {id:'walink',cat:'Business',icon:'wa',name:'WhatsApp Link Generator',desc:'Create a wa.me link with a ready message for your shop, poster or bio.',kw:'whatsapp link wa.me message generator shop'},
 {id:'qr',cat:'Business',icon:'qr',name:'QR Code Generator',desc:'Make a QR code for any link or text, in your colours, download as PNG.',kw:'qr code generator link upi shop'},
 {id:'greeting',cat:'Social',icon:'greeting',name:'Festival Greeting Maker',desc:'Beautiful festival greeting cards with your name and message. Download and share.',kw:'festival greeting card durga puja diwali eid new year wishes'}
];
const CATS=['All',...new Set(TOOLS.map(t=>t.cat))];

function toast(msg){const t=$('#toast');t.textContent=msg;t.hidden=false;clearTimeout(t._h);t._h=setTimeout(()=>t.hidden=true,3400);}
function fmtBytes(b){if(b<1024)return b+' B';if(b<1048576)return (b/1024).toFixed(1)+' KB';return (b/1048576).toFixed(2)+' MB';}
function baseName(name){return name.replace(/\.[^.]+$/,'')||'image';}
function downloadBlob(blob,filename){
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;
  document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},800);
}
function canvasBlob(canvas,type='image/jpeg',q=0.92){
  return new Promise((res,rej)=>canvas.toBlob(b=>b?res(b):rej(new Error('Could not create the file. Try a smaller image.')),type,q));
}
function loadImageFile(file){
  return new Promise((res,rej)=>{
    if(!file.type.startsWith('image/'))return rej(new Error('“'+file.name+'” is not an image file.'));
    const url=URL.createObjectURL(file);const img=new Image();
    img.onload=()=>res({img,url});
    img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('Could not read “'+file.name+'”. Try JPG or PNG.'));};
    img.src=url;
  });
}
function makeCanvas(w,h){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c;}
async function shareFileOrLink(blob,filename,title){
  try{
    if(blob&&navigator.canShare){
      const f=new File([blob],filename,{type:blob.type});
      if(navigator.canShare({files:[f]})){await navigator.share({files:[f],title});return;}
    }
    if(navigator.share){await navigator.share({title,url:location.href});return;}
    throw new Error('no-share');
  }catch(e){
    if(e&&e.name==='AbortError')return;
    try{await navigator.clipboard.writeText(location.href);toast('Link copied — paste it anywhere to share.');}
    catch(_){toast('Copy this link to share: '+location.href);}
  }
}
function needLib(name,label){
  if(window[name])return true;
  toast(label+' library could not load. Check your internet and reload the page.');
  return false;
}
/* Pure logic (also unit-tested in Node) */
function buildWaLink(number,message){
  const digits=String(number||'').replace(/\D/g,'');
  if(digits.length<10||digits.length>15)return null;
  const full=digits.length===10?'91'+digits:digits;
  return 'https://wa.me/'+full+(message?'?text='+encodeURIComponent(message):'');
}
function bannerCalc(w,h,unit,distanceFt){
  const toInch={ft:12,inch:1,cm:1/2.54};
  const wi=w*toInch[unit],hi=h*toInch[unit];
  let dpi;
  if(distanceFt<=3)dpi=300;else if(distanceFt<=6)dpi=200;else if(distanceFt<=12)dpi=150;
  else if(distanceFt<=25)dpi=100;else if(distanceFt<=50)dpi=72;else dpi=50;
  /* Very large banners do not need high DPI even up close */
  const areaSqFt=(wi*hi)/144;
  if(areaSqFt>200)dpi=Math.min(dpi,72);else if(areaSqFt>80)dpi=Math.min(dpi,100);
  return{widthIn:wi,heightIn:hi,dpi,pixelW:Math.round(wi*dpi),pixelH:Math.round(hi*dpi),areaSqFt};
}
if(typeof module!=='undefined'&&module.exports){module.exports={buildWaLink,bannerCalc,fmtBytes};}

/* ---------- Home ---------- */
let activeCat='All';
function toolCard(t){
  const b=document.createElement('button');b.type='button';b.className='tool-card';
  b.innerHTML=`<span class="tool-ico">${icon(t.icon)}</span><span class="tool-tag">${t.cat}</span>
    <h3>${t.name}</h3><p>${t.desc}</p><strong>Open tool →</strong>`;
  b.addEventListener('click',()=>{location.hash='#tool/'+t.id;});
  return b;
}
function renderHome(){
  const q=($('#toolSearch').value||'').trim().toLowerCase();
  const grid=$('#toolGrid');grid.innerHTML='';
  const list=TOOLS.filter(t=>(activeCat==='All'||t.cat===activeCat)&&
    (!q||(t.name+' '+t.desc+' '+t.kw).toLowerCase().includes(q)));
  list.forEach(t=>grid.appendChild(toolCard(t)));
  $('#noResults').hidden=list.length>0;
  const chips=$('#catChips');chips.innerHTML='';
  CATS.forEach(c=>{
    const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=c;
    b.setAttribute('aria-pressed',String(c===activeCat));
    b.addEventListener('click',()=>{activeCat=c;renderHome();});
    chips.appendChild(b);
  });
  let recent=[];try{recent=JSON.parse(localStorage.getItem('spt-recent')||'[]');}catch(_){}
  const rec=recent.map(id=>TOOLS.find(t=>t.id===id)).filter(Boolean).slice(0,3);
  $('#recentWrap').hidden=rec.length===0||!!q;
  const rg=$('#recentGrid');rg.innerHTML='';rec.forEach(t=>rg.appendChild(toolCard(t)));
}
function rememberTool(id){
  try{
    let r=JSON.parse(localStorage.getItem('spt-recent')||'[]');
    r=[id,...r.filter(x=>x!==id)].slice(0,5);
    localStorage.setItem('spt-recent',JSON.stringify(r));
  }catch(_){}
}

/* ---------- Routing ---------- */
function route(){
  const m=location.hash.match(/^#tool\/([\w-]+)/);
  const tool=m&&TOOLS.find(t=>t.id===m[1]);
  if(tool){
    $('#view-home').hidden=true;$('#view-tool').hidden=false;
    rememberTool(tool.id);
    document.title=tool.name+' — Somendra Paul Studio Tools';
    mountTool(tool);
    window.scrollTo({top:0});
  }else{
    $('#view-tool').hidden=true;$('#view-home').hidden=false;
    document.title='Somendra Paul Studio Tools — Free Designer & Print Tools';
    renderHome();
  }
}
function toolShell(tool,steps,bodyHtml){
  return `<div class="tool-head"><h1>${tool.name}</h1><p>${tool.desc}</p></div>
  <ol class="steps">${steps.map((s,i)=>`<li><b>${i+1}.</b> ${s}</li>`).join('')}</ol>
  <div class="panel">${bodyHtml}</div>
  <p class="muted" style="color:var(--muted)">Private: this tool runs fully in your browser. Your file is never uploaded.</p>`;
}
function dropHtml(id,label,accept,multiple){
  return `<div class="drop" id="${id}Drop" role="button" tabindex="0" aria-label="${label}">
    <strong>${label}</strong><span>Tap to choose ${multiple?'files':'a file'} or drag &amp; drop here</span>
    <input type="file" id="${id}Input" accept="${accept}" ${multiple?'multiple':''} class="sr-only" aria-label="${label}"></div>`;
}
function wireDrop(id,onFiles){
  const drop=$('#'+id+'Drop'),input=$('#'+id+'Input');
  drop.addEventListener('click',e=>{if(e.target!==input)input.click();});
  drop.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click();}});
  input.addEventListener('change',()=>{if(input.files.length)onFiles([...input.files]);input.value='';});
  ['dragenter','dragover'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('drag');}));
  ['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('drag');}));
  drop.addEventListener('drop',e=>{const f=[...e.dataTransfer.files];if(f.length)onFiles(f);});
}
function setMsg(id,text,kind){
  const el=$('#'+id);if(!el)return;
  el.hidden=!text;el.textContent=text||'';el.className='msg '+(kind||'err');
}
function segWire(containerId,onPick){
  const box=$('#'+containerId);
  box.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    $$('button',box).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    onPick(b.dataset.value);
  });
}

/* ---------- 1. Image Compressor ---------- */
function toolCompress(tool,mount){
  mount.innerHTML=toolShell(tool,['Choose photo','Pick target size','Download'],`
    ${dropHtml('cmp','Choose a photo to compress','image/*',false)}
    <div class="field"><label>Target size</label>
      <div class="seg" id="cmpSeg" role="group" aria-label="Target size">
        <button type="button" data-value="20" aria-pressed="false">20 KB</button>
        <button type="button" data-value="50" aria-pressed="true">50 KB</button>
        <button type="button" data-value="100" aria-pressed="false">100 KB</button>
        <button type="button" data-value="200" aria-pressed="false">200 KB</button>
      </div></div>
    <div class="field"><label for="cmpCustom">Or custom size (KB)</label>
      <input id="cmpCustom" type="number" min="5" max="5000" placeholder="e.g. 75"></div>
    <div id="cmpMsg" class="msg err" hidden></div>
    <div id="cmpOut" hidden>
      <img id="cmpPreview" class="preview" alt="Compressed photo preview" style="max-height:340px">
      <div class="stat"><div>Before: <b id="cmpBefore"></b></div><div>After: <b id="cmpAfter"></b></div><div>Size: <b id="cmpDims"></b></div></div>
      <div class="btn-row" style="justify-content:flex-start">
        <button class="btn btn-red" id="cmpDownload" type="button">Download JPG</button>
        <button class="btn btn-outline" id="cmpShare" type="button">Share</button>
        <button class="btn btn-outline" id="cmpReset" type="button">Reset</button>
      </div>
    </div>`);
  let targetKB=50,currentFile=null,resultBlob=null;
  segWire('cmpSeg',v=>{targetKB=+v;$('#cmpCustom').value='';if(currentFile)run();});
  $('#cmpCustom').addEventListener('change',e=>{
    const v=+e.target.value;
    if(v>=5){targetKB=v;$$('#cmpSeg button').forEach(b=>b.setAttribute('aria-pressed','false'));if(currentFile)run();}
  });
  wireDrop('cmp',files=>{currentFile=files[0];run();});
  async function run(){
    setMsg('cmpMsg','');
    try{
      const {img,url}=await loadImageFile(currentFile);
      const target=targetKB*1024;
      let scale=1,blob=null;
      for(let attempt=0;attempt<14;attempt++){
        const c=makeCanvas(img.naturalWidth*scale,img.naturalHeight*scale);
        const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
        ctx.drawImage(img,0,0,c.width,c.height);
        let lo=0.25,hi=0.95,best=null;
        for(let i=0;i<8;i++){
          const q=(lo+hi)/2;const b=await canvasBlob(c,'image/jpeg',q);
          if(b.size<=target){best=b;lo=q;}else hi=q;
        }
        if(best){blob=best;break;}
        const smallest=await canvasBlob(c,'image/jpeg',0.25);
        if(smallest.size<=target){blob=smallest;break;}
        scale*=Math.sqrt(target/smallest.size)*0.92;
        if(c.width<80)break;
      }
      URL.revokeObjectURL(url);
      if(!blob)throw new Error('This photo cannot reach '+targetKB+' KB without becoming too small. Try a larger target size.');
      resultBlob=blob;
      $('#cmpPreview').src=URL.createObjectURL(blob);
      $('#cmpBefore').textContent=fmtBytes(currentFile.size);
      $('#cmpAfter').textContent=fmtBytes(blob.size);
      const dims=await createImageBitmap(blob).catch(()=>null);
      $('#cmpDims').textContent=dims?dims.width+' × '+dims.height+' px':'JPG';
      $('#cmpOut').hidden=false;
      if(blob.size>target)setMsg('cmpMsg','Closest possible size is '+fmtBytes(blob.size)+' (target '+targetKB+' KB).','ok');
    }catch(e){setMsg('cmpMsg',e.message);}
  }
  $('#cmpDownload').addEventListener('click',()=>{
    if(resultBlob)downloadBlob(resultBlob,baseName(currentFile.name)+'-'+targetKB+'kb.jpg');
  });
  $('#cmpShare').addEventListener('click',()=>shareFileOrLink(resultBlob,baseName(currentFile.name)+'-compressed.jpg','Compressed photo'));
  $('#cmpReset').addEventListener('click',()=>{currentFile=null;resultBlob=null;$('#cmpOut').hidden=true;setMsg('cmpMsg','');});
}

/* ---------- 2. Passport Photo Maker ---------- */
function toolPassport(tool,mount){
  mount.innerHTML=toolShell(tool,['Choose photo','Adjust position & zoom','Download photo / print sheet'],`
    ${dropHtml('pp','Choose your photo','image/*',false)}
    <div id="ppMsg" class="msg err" hidden></div>
    <div id="ppWork" hidden>
      <canvas id="ppCanvas" class="preview" width="413" height="531" style="width:min(280px,80vw)" aria-label="Passport photo preview"></canvas>
      <div class="row">
        <div class="field"><label for="ppZoom">Zoom</label><input id="ppZoom" type="range" min="50" max="300" value="100"></div>
        <div class="field"><label for="ppX">Move left / right</label><input id="ppX" type="range" min="-100" max="100" value="0"></div>
        <div class="field"><label for="ppY">Move up / down</label><input id="ppY" type="range" min="-100" max="100" value="0"></div>
      </div>
      <div class="row">
        <div class="field"><label for="ppBg">Backdrop / frame colour</label>
          <input id="ppBg" type="color" value="#ffffff"></div>
        <div class="field"><label for="ppCopies">Copies on print sheet</label>
          <select id="ppCopies"><option>4</option><option selected>8</option><option>12</option><option>16</option></select></div>
      </div>
      <p style="color:var(--muted)">Standard Indian passport size 35 × 45 mm. Tip: face the camera, plain background, head and shoulders inside the frame. The colour fills the frame edge — it does not remove your photo background.</p>
      <div class="btn-row" style="justify-content:flex-start">
        <button class="btn btn-red" id="ppDownload" type="button">Download Photo JPG</button>
        <button class="btn btn-gold" id="ppSheet" type="button">Download Print Sheet</button>
        <button class="btn btn-outline" id="ppPrint" type="button">Print Sheet</button>
        <button class="btn btn-outline" id="ppReset" type="button">Reset</button>
      </div>
      <div id="ppSheetWrap" hidden>
        <h3>Print sheet preview (A4)</h3>
        <canvas id="ppSheetCanvas" class="preview" width="1240" height="1754" style="width:min(420px,92vw)" aria-label="Passport print sheet preview"></canvas>
      </div>
    </div>`);
  let img=null;
  const W=413,H=531; /* 35x45mm @300dpi */
  function draw(target){
    const c=target||$('#ppCanvas'),ctx=c.getContext('2d');
    const sx=c.width/W,sy=c.height/H;
    ctx.save();ctx.scale(sx,sy);
    ctx.fillStyle=$('#ppBg').value;ctx.fillRect(0,0,W,H);
    if(img){
      const zoom=$('#ppZoom').value/100;
      const base=Math.max(W/img.naturalWidth,H/img.naturalHeight)*zoom;
      const dw=img.naturalWidth*base,dh=img.naturalHeight*base;
      const dx=(W-dw)/2+($('#ppX').value/100)*(W/2);
      const dy=(H-dh)/2+($('#ppY').value/100)*(H/2);
      ctx.drawImage(img,dx,dy,dw,dh);
    }
    ctx.strokeStyle=$('#ppBg').value;ctx.lineWidth=10;ctx.strokeRect(5,5,W-10,H-10);
    ctx.restore();
  }
  function drawSheet(){
    const sheet=$('#ppSheetCanvas'),ctx=sheet.getContext('2d');
    ctx.fillStyle='#fff';ctx.fillRect(0,0,sheet.width,sheet.height);
    const single=makeCanvas(W,H);draw(single);
    const copies=+$('#ppCopies').value;
    const cols=copies<=4?2:copies<=8?4:4;
    const gap=36,margin=70;
    const cellW=(sheet.width-margin*2-gap*(cols-1))/cols;
    const cellH=cellW*(H/W);
    for(let i=0;i<copies;i++){
      const col=i%cols,row=Math.floor(i/cols);
      const x=margin+col*(cellW+gap),y=margin+row*(cellH+gap);
      ctx.drawImage(single,x,y,cellW,cellH);
      ctx.strokeStyle='#bbb';ctx.lineWidth=2;ctx.strokeRect(x,y,cellW,cellH);
    }
    $('#ppSheetWrap').hidden=false;
    return sheet;
  }
  wireDrop('pp',async files=>{
    setMsg('ppMsg','');
    try{
      const loaded=await loadImageFile(files[0]);img=loaded.img;
      $('#ppWork').hidden=false;draw();drawSheet();
    }catch(e){setMsg('ppMsg',e.message);}
  });
  ['ppZoom','ppX','ppY','ppBg','ppCopies'].forEach(id=>
    $('#'+id).addEventListener('input',()=>{draw();if(!$('#ppSheetWrap').hidden)drawSheet();}));
  $('#ppDownload').addEventListener('click',async()=>{
    const c=makeCanvas(W,H);draw(c);
    downloadBlob(await canvasBlob(c,'image/jpeg',0.95),'passport-photo.jpg');
  });
  $('#ppSheet').addEventListener('click',async()=>{
    downloadBlob(await canvasBlob(drawSheet(),'image/jpeg',0.95),'passport-print-sheet.jpg');
  });
  $('#ppPrint').addEventListener('click',async()=>{
    const blob=await canvasBlob(drawSheet(),'image/jpeg',0.95);
    const w=window.open(URL.createObjectURL(blob),'_blank');
    if(!w)toast('Popup blocked — download the print sheet instead.');
    else w.addEventListener('load',()=>setTimeout(()=>w.print(),400));
  });
  $('#ppReset').addEventListener('click',()=>{img=null;$('#ppWork').hidden=true;setMsg('ppMsg','');});
}

/* ---------- 3. Image Converter ---------- */
function toolConvert(tool,mount){
  mount.innerHTML=toolShell(tool,['Choose images','Pick format','Download'],`
    ${dropHtml('cv','Choose images to convert','image/*',true)}
    <div class="field"><label>Convert to</label>
      <div class="seg" id="cvSeg" role="group" aria-label="Output format">
        <button type="button" data-value="image/jpeg" aria-pressed="true">JPG</button>
        <button type="button" data-value="image/png" aria-pressed="false">PNG</button>
        <button type="button" data-value="image/webp" aria-pressed="false">WebP</button>
      </div></div>
    <div id="cvMsg" class="msg err" hidden></div>
    <ul class="filelist" id="cvList"></ul>
    <div class="btn-row" style="justify-content:flex-start" id="cvActions" hidden>
      <button class="btn btn-red" id="cvZip" type="button">Download All (ZIP)</button>
      <button class="btn btn-outline" id="cvReset" type="button">Reset</button>
    </div>`);
  let format='image/jpeg',items=[];
  const ext=()=>({'image/jpeg':'jpg','image/png':'png','image/webp':'webp'})[format];
  segWire('cvSeg',v=>{format=v;if(items.length)convertAll();});
  wireDrop('cv',async files=>{
    setMsg('cvMsg','');items=[];
    for(const f of files){
      try{const {img,url}=await loadImageFile(f);items.push({file:f,img,url,blob:null});}
      catch(e){setMsg('cvMsg',e.message);}
    }
    if(items.length)convertAll();
  });
  async function convertAll(){
    const list=$('#cvList');list.innerHTML='';
    for(const it of items){
      const c=makeCanvas(it.img.naturalWidth,it.img.naturalHeight);
      const ctx=c.getContext('2d');
      if(format==='image/jpeg'){ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);}
      ctx.drawImage(it.img,0,0);
      it.blob=await canvasBlob(c,format,0.92);
      it.outName=baseName(it.file.name)+'.'+ext();
      const li=document.createElement('li');
      li.innerHTML=`<img alt=""><span class="fname">${it.outName}<br><span class="fmeta">${fmtBytes(it.file.size)} → ${fmtBytes(it.blob.size)}</span></span>`;
      li.querySelector('img').src=URL.createObjectURL(it.blob);
      const b=document.createElement('button');b.type='button';b.className='mini-btn';b.textContent='Download';
      b.setAttribute('aria-label','Download '+it.outName);
      b.addEventListener('click',()=>downloadBlob(it.blob,it.outName));
      li.appendChild(b);list.appendChild(li);
    }
    $('#cvActions').hidden=items.length===0;
    $('#cvZip').disabled=items.length<2;
  }
  $('#cvZip').addEventListener('click',async()=>{
    if(!needLib('JSZip','ZIP'))return;
    const zip=new JSZip();
    items.forEach(it=>zip.file(it.outName,it.blob));
    downloadBlob(await zip.generateAsync({type:'blob'}),'converted-images.zip');
  });
  $('#cvReset').addEventListener('click',()=>{
    items=[];$('#cvList').innerHTML='';$('#cvActions').hidden=true;setMsg('cvMsg','');
  });
}

/* ---------- 4. Album Spread Splitter ---------- */
function toolSplit(tool,mount){
  mount.innerHTML=toolShell(tool,['Choose spread image(s)','Check centre split','Download left + right'],`
    ${dropHtml('sp','Choose album spread image(s)','image/*',true)}
    <div class="field"><label>Page type</label>
      <div class="seg" id="spSeg" role="group" aria-label="Page type">
        <button type="button" data-value="spread" aria-pressed="true">12×36 Spread → split</button>
        <button type="button" data-value="cover" aria-pressed="false">12×18 Cover → keep single</button>
      </div></div>
    <p style="color:var(--muted)">A 12×36 spread folds at the centre into two 12×18 leaves. This tool cuts at the exact centre pixel — no crop, no stretch. Covers stay single, just re-downloaded as JPG.</p>
    <div id="spMsg" class="msg err" hidden></div>
    <div id="spOut"></div>
    <div class="btn-row" style="justify-content:flex-start" id="spActions" hidden>
      <button class="btn btn-red" id="spZip" type="button">Download All Pages (ZIP)</button>
      <button class="btn btn-outline" id="spReset" type="button">Reset</button>
    </div>`);
  let mode='spread',pages=[];
  segWire('spSeg',v=>{mode=v;});
  wireDrop('sp',async files=>{
    setMsg('spMsg','');pages=[];const out=$('#spOut');out.innerHTML='';
    let n=0;
    for(const f of files){
      try{
        const {img}=await loadImageFile(f);n++;
        const W=img.naturalWidth,H=img.naturalHeight;
        const ratio=(W/H).toFixed(2);
        const wrap=document.createElement('div');
        if(mode==='cover'||W<=H){
          const c=makeCanvas(W,H);c.getContext('2d').drawImage(img,0,0);
          const blob=await canvasBlob(c,'image/jpeg',0.95);
          const name=baseName(f.name)+'-cover.jpg';
          pages.push({blob,name});
          wrap.innerHTML=`<h3>${f.name}</h3><p class="fmeta" style="color:var(--muted)">${W} × ${H} px · kept as single page</p>`;
          const imgEl=document.createElement('img');imgEl.className='preview';imgEl.alt='Cover page preview';
          imgEl.src=URL.createObjectURL(blob);imgEl.style.maxHeight='300px';wrap.appendChild(imgEl);
          wrap.appendChild(dlBtn(blob,name,'Download cover JPG'));
        }else{
          const half=Math.floor(W/2);
          const mk=(sx,w)=>{
            const c=makeCanvas(w,H);
            c.getContext('2d').drawImage(img,sx,0,w,H,0,0,w,H);
            return c;
          };
          const leftBlob=await canvasBlob(mk(0,half),'image/jpeg',0.95);
          const rightBlob=await canvasBlob(mk(half,W-half),'image/jpeg',0.95);
          const ln=baseName(f.name)+'-left.jpg',rn=baseName(f.name)+'-right.jpg';
          pages.push({blob:leftBlob,name:ln},{blob:rightBlob,name:rn});
          wrap.innerHTML=`<h3>${f.name}</h3><p style="color:var(--muted)">${W} × ${H} px · ratio ${ratio}:1 ${Math.abs(W/H-3)<0.15?'(12×36 spread ✓)':'(not exactly 3:1 — still split at centre)'} · left ${half}px + right ${W-half}px</p>`;
          const row=document.createElement('div');row.className='row';
          [['Left page',leftBlob,ln],['Right page',rightBlob,rn]].forEach(([label,blob,name])=>{
            const d=document.createElement('div');d.className='field';
            d.innerHTML=`<label>${label}</label>`;
            const imgEl=document.createElement('img');imgEl.className='preview';imgEl.alt=label+' preview';
            imgEl.src=URL.createObjectURL(blob);d.appendChild(imgEl);
            d.appendChild(dlBtn(blob,name,'Download '+label));
            row.appendChild(d);
          });
          wrap.appendChild(row);
        }
        out.appendChild(wrap);
      }catch(e){setMsg('spMsg',e.message);}
    }
    $('#spActions').hidden=pages.length===0;
    $('#spZip').disabled=pages.length<2;
    if(n)toast(pages.length+' page(s) ready.');
  });
  function dlBtn(blob,name,label){
    const b=document.createElement('button');b.type='button';b.className='btn btn-red btn-small';b.textContent=label;
    b.addEventListener('click',()=>downloadBlob(blob,name));return b;
  }
  $('#spZip').addEventListener('click',async()=>{
    if(!needLib('JSZip','ZIP'))return;
    const zip=new JSZip();pages.forEach(p=>zip.file(p.name,p.blob));
    downloadBlob(await zip.generateAsync({type:'blob'}),'album-pages.zip');
  });
  $('#spReset').addEventListener('click',()=>{
    pages=[];$('#spOut').innerHTML='';$('#spActions').hidden=true;setMsg('spMsg','');
  });
}

/* ---------- 5. Banner Size & DPI Calculator ---------- */
function toolBanner(tool,mount){
  mount.innerHTML=toolShell(tool,['Enter banner size','Choose viewing distance','Use this pixel size in your design'],`
    <div class="row">
      <div class="field"><label for="bnW">Width</label><input id="bnW" type="number" min="0.1" step="0.1" value="6"></div>
      <div class="field"><label for="bnH">Height</label><input id="bnH" type="number" min="0.1" step="0.1" value="3"></div>
      <div class="field"><label for="bnUnit">Unit</label>
        <select id="bnUnit"><option value="ft" selected>Feet (ft)</option><option value="inch">Inch</option><option value="cm">Centimetre</option></select></div>
    </div>
    <div class="field"><label for="bnDist">Viewing distance: <span id="bnDistLabel">10 feet</span></label>
      <input id="bnDist" type="range" min="2" max="100" value="10">
      <span style="color:var(--muted)">How far will people stand? Shop board ≈ 10–25 ft · Hoarding ≈ 50+ ft · Indoor poster ≈ 3–6 ft</span></div>
    <div id="bnMsg" class="msg err" hidden></div>
    <div id="bnOut">
      <p class="result-big" id="bnPixels"></p>
      <div class="stat" style="justify-content:center">
        <div>Recommended DPI: <b id="bnDpi"></b></div>
        <div>Print size: <b id="bnSize"></b></div>
        <div>Area: <b id="bnArea"></b></div>
      </div>
      <ul class="tips">
        <li>Create your design file at this pixel size (Photoshop / CorelDRAW / Canva custom size).</li>
        <li>Keep important text at least 2 inches away from every edge for folding/eyelet space.</li>
        <li>Export as high-quality JPG or PDF in CMYK if your printer asks.</li>
        <li>Need the banner designed? <a href="https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Hello Somendra Paul Studio, I need a banner design.')}" target="_blank" rel="noopener">WhatsApp Somendra Paul Studio</a>.</li>
      </ul>
      <div class="btn-row" style="justify-content:flex-start">
        <button class="btn btn-red" id="bnCopy" type="button">Copy Result</button>
        <button class="btn btn-outline" id="bnShare" type="button">Share</button>
      </div>
    </div>`);
  function calc(){
    const w=+$('#bnW').value,h=+$('#bnH').value,unit=$('#bnUnit').value,dist=+$('#bnDist').value;
    $('#bnDistLabel').textContent=dist+' feet';
    if(!(w>0&&h>0)){setMsg('bnMsg','Enter a valid width and height.');$('#bnOut').hidden=true;return;}
    setMsg('bnMsg','');$('#bnOut').hidden=false;
    const r=bannerCalc(w,h,unit,dist);
    $('#bnPixels').textContent=r.pixelW.toLocaleString('en-IN')+' × '+r.pixelH.toLocaleString('en-IN')+' px';
    $('#bnDpi').textContent=r.dpi+' DPI';
    $('#bnSize').textContent=r.widthIn.toFixed(1)+' × '+r.heightIn.toFixed(1)+' inch';
    $('#bnArea').textContent=r.areaSqFt.toFixed(1)+' sq ft';
    return r;
  }
  ['bnW','bnH','bnUnit','bnDist'].forEach(id=>$('#'+id).addEventListener('input',calc));
  calc();
  const resultText=()=>{
    const r=calc();if(!r)return '';
    return `Banner ${$('#bnW').value}×${$('#bnH').value} ${$('#bnUnit').value}: design at ${r.pixelW}×${r.pixelH} px (${r.dpi} DPI). — Somendra Paul Studio Tools`;
  };
  $('#bnCopy').addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(resultText());toast('Result copied.');}
    catch(_){toast(resultText());}
  });
  $('#bnShare').addEventListener('click',()=>shareFileOrLink(null,'','Banner size result'));
}

/* ---------- shared reorder list ---------- */
function reorderList(listEl,items,render){
  listEl.innerHTML='';
  items.forEach((it,i)=>{
    const li=document.createElement('li');
    li.innerHTML=(it.thumb?`<img alt="">`:'')+`<span class="fname">${it.label}<br><span class="fmeta">${it.meta||''}</span></span>`;
    if(it.thumb)li.querySelector('img').src=it.thumb;
    const mk=(label,fn,aria)=>{
      const b=document.createElement('button');b.type='button';b.className='mini-btn';b.textContent=label;
      b.setAttribute('aria-label',aria);b.addEventListener('click',fn);return b;
    };
    li.appendChild(mk('↑',()=>{if(i>0){[items[i-1],items[i]]=[items[i],items[i-1]];render();}},'Move up'));
    li.appendChild(mk('↓',()=>{if(i<items.length-1){[items[i+1],items[i]]=[items[i],items[i+1]];render();}},'Move down'));
    li.appendChild(mk('✕',()=>{items.splice(i,1);render();},'Remove'));
    listEl.appendChild(li);
  });
}

/* ---------- 6. Image to PDF ---------- */
function toolImgPdf(tool,mount){
  mount.innerHTML=toolShell(tool,['Choose images','Arrange order','Download PDF'],`
    ${dropHtml('ip','Choose images for PDF','image/*',true)}
    <div class="field"><label>Page size</label>
      <div class="seg" id="ipSeg" role="group" aria-label="Page size">
        <button type="button" data-value="a4" aria-pressed="true">A4 page</button>
        <button type="button" data-value="fit" aria-pressed="false">Fit to image</button>
      </div></div>
    <div id="ipMsg" class="msg err" hidden></div>
    <ul class="filelist" id="ipList"></ul>
    <div class="btn-row" style="justify-content:flex-start" id="ipActions" hidden>
      <button class="btn btn-red" id="ipMake" type="button">Make PDF</button>
      <button class="btn btn-outline" id="ipReset" type="button">Reset</button>
    </div>`);
  let pageMode='a4',items=[];
  segWire('ipSeg',v=>{pageMode=v;});
  const render=()=>{
    reorderList($('#ipList'),items,render);
    $('#ipActions').hidden=items.length===0;
  };
  wireDrop('ip',async files=>{
    setMsg('ipMsg','');
    for(const f of files){
      try{
        const {img,url}=await loadImageFile(f);
        items.push({file:f,img,label:f.name,meta:img.naturalWidth+' × '+img.naturalHeight+' px · '+fmtBytes(f.size),thumb:url});
      }catch(e){setMsg('ipMsg',e.message);}
    }
    render();
  });
  $('#ipMake').addEventListener('click',async()=>{
    if(!needLib('PDFLib','PDF'))return;
    const btn=$('#ipMake');btn.disabled=true;btn.textContent='Making PDF…';
    try{
      const {PDFDocument}=PDFLib;
      const doc=await PDFDocument.create();
      for(const it of items){
        const c=makeCanvas(it.img.naturalWidth,it.img.naturalHeight);
        const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
        ctx.drawImage(it.img,0,0);
        const jpg=await canvasBlob(c,'image/jpeg',0.9);
        const embedded=await doc.embedJpg(await jpg.arrayBuffer());
        if(pageMode==='fit'){
          const page=doc.addPage([embedded.width,embedded.height]);
          page.drawImage(embedded,{x:0,y:0,width:embedded.width,height:embedded.height});
        }else{
          const A4=[595.28,841.89];
          const landscape=embedded.width>embedded.height;
          const [pw,ph]=landscape?[A4[1],A4[0]]:A4;
          const page=doc.addPage([pw,ph]);
          const margin=36;
          const scale=Math.min((pw-margin*2)/embedded.width,(ph-margin*2)/embedded.height);
          const w=embedded.width*scale,h=embedded.height*scale;
          page.drawImage(embedded,{x:(pw-w)/2,y:(ph-h)/2,width:w,height:h});
        }
      }
      const bytes=await doc.save();
      downloadBlob(new Blob([bytes],{type:'application/pdf'}),'somendra-studio-images.pdf');
      toast('PDF ready — '+items.length+' page(s).');
    }catch(e){setMsg('ipMsg','Could not make the PDF: '+e.message);}
    btn.disabled=false;btn.textContent='Make PDF';
  });
  $('#ipReset').addEventListener('click',()=>{items=[];render();setMsg('ipMsg','');});
}

/* ---------- 7. PDF Merge ---------- */
function toolPdfMerge(tool,mount){
  mount.innerHTML=toolShell(tool,['Choose PDF files','Arrange order','Download merged PDF'],`
    ${dropHtml('pm','Choose PDF files to merge','application/pdf',true)}
    <div id="pmMsg" class="msg err" hidden></div>
    <ul class="filelist" id="pmList"></ul>
    <div class="btn-row" style="justify-content:flex-start" id="pmActions" hidden>
      <button class="btn btn-red" id="pmMake" type="button">Merge PDFs</button>
      <button class="btn btn-outline" id="pmReset" type="button">Reset</button>
    </div>
    <p style="color:var(--muted)">Password-protected PDFs cannot be merged here — remove the password first.</p>`);
  let items=[];
  const render=()=>{
    reorderList($('#pmList'),items,render);
    $('#pmActions').hidden=items.length===0;
    $('#pmMake').disabled=items.length<2;
  };
  wireDrop('pm',files=>{
    setMsg('pmMsg','');
    files.forEach(f=>{
      if(f.type!=='application/pdf'&&!f.name.toLowerCase().endsWith('.pdf')){
        setMsg('pmMsg','“'+f.name+'” is not a PDF file.');return;
      }
      items.push({file:f,label:f.name,meta:fmtBytes(f.size)});
    });
    render();
  });
  $('#pmMake').addEventListener('click',async()=>{
    if(!needLib('PDFLib','PDF'))return;
    const btn=$('#pmMake');btn.disabled=true;btn.textContent='Merging…';
    try{
      const {PDFDocument}=PDFLib;
      const out=await PDFDocument.create();
      let totalPages=0;
      for(const it of items){
        let src;
        try{src=await PDFDocument.load(await it.file.arrayBuffer());}
        catch(_){throw new Error('“'+it.label+'” could not be opened. It may be password-protected or damaged.');}
        const copied=await out.copyPages(src,src.getPageIndices());
        copied.forEach(p=>out.addPage(p));
        totalPages+=copied.length;
      }
      const bytes=await out.save();
      downloadBlob(new Blob([bytes],{type:'application/pdf'}),'merged.pdf');
      toast('Merged PDF ready — '+totalPages+' pages.');
    }catch(e){setMsg('pmMsg',e.message);}
    btn.disabled=items.length<2;btn.textContent='Merge PDFs';
  });
  $('#pmReset').addEventListener('click',()=>{items=[];render();setMsg('pmMsg','');});
}

/* ---------- 8. WhatsApp Link Generator ---------- */
function toolWaLink(tool,mount){
  mount.innerHTML=toolShell(tool,['Enter WhatsApp number','Write ready message','Copy link / QR'],`
    <div class="field"><label for="waNum">WhatsApp number (with country code)</label>
      <input id="waNum" type="tel" inputmode="tel" placeholder="e.g. 917209733998 or 7209733998" autocomplete="tel"></div>
    <div class="field"><label for="waMsg">Ready message (optional)</label>
      <textarea id="waMsg" placeholder="Hello, I saw your poster and want to enquire."></textarea></div>
    <div id="waErr" class="msg err" hidden></div>
    <div id="waOut" hidden>
      <label style="font-weight:700">Your link</label>
      <p class="result-link" id="waLink"></p>
      <canvas id="waQr" class="preview" width="260" height="260" style="width:200px" aria-label="QR code for your WhatsApp link"></canvas>
      <div class="btn-row" style="justify-content:flex-start">
        <button class="btn btn-red" id="waCopy" type="button">Copy Link</button>
        <a class="btn btn-wa" id="waOpen" href="#" target="_blank" rel="noopener">Open in WhatsApp</a>
        <button class="btn btn-outline" id="waQrDl" type="button">Download QR PNG</button>
        <button class="btn btn-outline" id="waShare" type="button">Share</button>
      </div>
      <p style="color:var(--muted)">Use this link in your Instagram bio, poster, visiting card QR or shop board.</p>
    </div>`);
  let link=null;
  function update(){
    link=buildWaLink($('#waNum').value,$('#waMsg').value.trim());
    if(!$('#waNum').value.trim()){setMsg('waErr','');$('#waOut').hidden=true;return;}
    if(!link){
      setMsg('waErr','Enter a valid WhatsApp number — 10 digits, or with country code (e.g. 91…).');
      $('#waOut').hidden=true;return;
    }
    setMsg('waErr','');$('#waOut').hidden=false;
    $('#waLink').textContent=link;
    $('#waOpen').href=link;
    if(window.QRious)new QRious({element:$('#waQr'),value:link,size:520,foreground:'#000000',background:'#ffffff',padding:16});
  }
  ['waNum','waMsg'].forEach(id=>$('#'+id).addEventListener('input',update));
  $('#waCopy').addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(link);toast('WhatsApp link copied.');}
    catch(_){toast(link);}
  });
  $('#waQrDl').addEventListener('click',async()=>{
    if(!needLib('QRious','QR'))return;
    downloadBlob(await canvasBlob($('#waQr'),'image/png'),'whatsapp-qr.png');
  });
  $('#waShare').addEventListener('click',()=>shareFileOrLink(null,'','My WhatsApp link'));
}

/* ---------- 9. QR Code Generator ---------- */
function toolQr(tool,mount){
  mount.innerHTML=toolShell(tool,['Enter link or text','Pick colours & size','Download PNG'],`
    <div class="field"><label for="qrText">Link or text</label>
      <textarea id="qrText" placeholder="https://somendrapaul.vercel.app"></textarea></div>
    <div class="row">
      <div class="field"><label for="qrFg">QR colour</label><input id="qrFg" type="color" value="#000000"></div>
      <div class="field"><label for="qrBg">Background</label><input id="qrBg" type="color" value="#ffffff"></div>
      <div class="field"><label for="qrSize">Download size</label>
        <select id="qrSize"><option value="512">512 px</option><option value="1024" selected>1024 px (print)</option><option value="2048">2048 px (large print)</option></select></div>
    </div>
    <div id="qrMsg" class="msg err" hidden></div>
    <div id="qrOut" hidden>
      <canvas id="qrCanvas" class="preview" width="512" height="512" style="width:min(300px,85vw)" aria-label="Generated QR code"></canvas>
      <div class="btn-row" style="justify-content:center">
        <button class="btn btn-red" id="qrDownload" type="button">Download QR PNG</button>
        <button class="btn btn-outline" id="qrShare" type="button">Share</button>
      </div>
      <p style="color:var(--muted);text-align:center">Always test-scan the QR with another phone before printing. Keep strong contrast between QR and background.</p>
    </div>`);
  let blob=null;
  async function update(){
    const text=$('#qrText').value.trim();
    if(!text){$('#qrOut').hidden=true;setMsg('qrMsg','');blob=null;return;}
    if(!window.QRious){setMsg('qrMsg','QR library could not load. Check your internet and reload.');return;}
    setMsg('qrMsg','');
    const size=+$('#qrSize').value;
    const c=$('#qrCanvas');c.width=size;c.height=size;
    new QRious({element:c,value:text,size,foreground:$('#qrFg').value,background:$('#qrBg').value,padding:Math.round(size*0.04)});
    blob=await canvasBlob(c,'image/png');
    $('#qrOut').hidden=false;
  }
  ['qrText','qrFg','qrBg','qrSize'].forEach(id=>$('#'+id).addEventListener('input',update));
  $('#qrDownload').addEventListener('click',()=>{if(blob)downloadBlob(blob,'qr-code.png');});
  $('#qrShare').addEventListener('click',()=>shareFileOrLink(blob,'qr-code.png','QR code'));
}

/* ---------- 10. Festival Greeting Maker ---------- */
const GREET_TEMPLATES=[
 {id:'puja',label:'Durga Puja',festival:'Shubho Sharodiya',sub:'Durga Puja Greetings',c1:'#000000',c2:'#333333',accent:'#ffffff'},
 {id:'diwali',label:'Diwali',festival:'Shubh Deepavali',sub:'Happy Diwali',c1:'#111111',c2:'#444444',accent:'#ffffff'},
 {id:'newyear',label:'Bengali New Year',festival:'Shubho Noboborsho',sub:'Poila Boishakh Greetings',c1:'#000000',c2:'#555555',accent:'#ffffff'},
 {id:'eid',label:'Eid',festival:'Eid Mubarak',sub:'Eid Mubarak',c1:'#111111',c2:'#333333',accent:'#ffffff'},
 {id:'christmas',label:'Christmas',festival:'Merry Christmas',sub:'Merry Christmas',c1:'#000000',c2:'#444444',accent:'#ffffff'},
 {id:'birthday',label:'Birthday',festival:'Happy Birthday',sub:'Happy Birthday',c1:'#111111',c2:'#555555',accent:'#ffffff'}
];
function toolGreeting(tool,mount){
  mount.innerHTML=toolShell(tool,['Pick festival template','Write name & message','Download & share'],`
    <div class="field"><label>Template</label>
      <div class="seg" id="grSeg" role="group" aria-label="Festival template">
        ${GREET_TEMPLATES.map((t,i)=>`<button type="button" data-value="${t.id}" aria-pressed="${i===0}">${t.label}</button>`).join('')}
      </div></div>
    <div class="row">
      <div class="field"><label for="grFestival">Festival greeting</label><input id="grFestival" type="text"></div>
      <div class="field"><label for="grName">Your name / shop name</label><input id="grName" type="text" placeholder="e.g. Somendra Paul Studio"></div>
    </div>
    <div class="field"><label for="grMsg">Message (optional)</label>
      <textarea id="grMsg" placeholder="Wishing you and your family happiness, health and prosperity."></textarea></div>
    <canvas id="grCanvas" class="preview" width="1080" height="1080" style="width:min(440px,94vw)" aria-label="Greeting card preview"></canvas>
    <div class="btn-row" style="justify-content:center">
      <button class="btn btn-red" id="grDownload" type="button">Download PNG (1080×1080)</button>
      <button class="btn btn-wa" id="grShare" type="button">Share on WhatsApp</button>
    </div>`);
  let tpl=GREET_TEMPLATES[0],blob=null;
  $('#grFestival').value=tpl.festival;
  function wrapText(ctx,text,x,y,maxW,lineH,maxLines){
    const words=text.split(/\s+/);let line='',lines=0;
    for(const w of words){
      const test=line?line+' '+w:w;
      if(ctx.measureText(test).width>maxW&&line){
        ctx.fillText(line,x,y);y+=lineH;line=w;lines++;
        if(lines>=maxLines)return y;
      }else line=test;
    }
    if(line)ctx.fillText(line,x,y);
    return y+lineH;
  }
  async function draw(){
    const c=$('#grCanvas'),ctx=c.getContext('2d'),S=1080;
    const g=ctx.createLinearGradient(0,0,S,S);
    g.addColorStop(0,tpl.c1);g.addColorStop(1,tpl.c2);
    ctx.fillStyle=g;ctx.fillRect(0,0,S,S);
    /* decorative dots pattern */
    ctx.fillStyle='rgba(255,255,255,0.10)';
    for(let y=60;y<S;y+=90)for(let x=60;x<S;x+=90){
      ctx.beginPath();ctx.arc(x+((y/90)%2)*45,y,7,0,Math.PI*2);ctx.fill();
    }
    /* gold double frame */
    ctx.strokeStyle=tpl.accent;ctx.lineWidth=6;ctx.strokeRect(42,42,S-84,S-84);
    ctx.lineWidth=2;ctx.strokeRect(64,64,S-128,S-128);
    /* corner diamonds */
    [[42,42],[S-42,42],[42,S-42],[S-42,S-42]].forEach(([x,y])=>{
      ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);
      ctx.fillStyle=tpl.accent;ctx.fillRect(-14,-14,28,28);ctx.restore();
    });
    ctx.textAlign='center';ctx.fillStyle=tpl.accent;
    ctx.font='700 44px Georgia, serif';
    ctx.fillText(tpl.sub.toUpperCase(),S/2,215);
    ctx.fillStyle='#ffffff';
    ctx.font='700 118px Georgia,serif';
    const festival=$('#grFestival').value.trim()||tpl.festival;
    wrapText(ctx,festival,S/2,400,S-220,140,2);
    /* divider */
    ctx.strokeStyle=tpl.accent;ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(S/2-180,560);ctx.lineTo(S/2+180,560);ctx.stroke();
    ctx.save();ctx.translate(S/2,560);ctx.rotate(Math.PI/4);
    ctx.fillStyle=tpl.accent;ctx.fillRect(-11,-11,22,22);ctx.restore();
    const msg=$('#grMsg').value.trim();
    if(msg){
      ctx.fillStyle='rgba(255,255,255,0.94)';
      ctx.font='400 42px Georgia,serif';
      wrapText(ctx,msg,S/2,660,S-260,60,4);
    }
    const name=$('#grName').value.trim();
    if(name){
      ctx.fillStyle=tpl.accent;
      ctx.font='700 52px Georgia,serif';
      wrapText(ctx,'— '+name+' —',S/2,950,S-220,64,2);
    }
    blob=await canvasBlob(c,'image/png');
  }
  segWire('grSeg',id=>{
    tpl=GREET_TEMPLATES.find(t=>t.id===id);
    $('#grFestival').value=tpl.festival;draw();
  });
  ['grFestival','grName','grMsg'].forEach(id=>$('#'+id).addEventListener('input',draw));
  draw();
  $('#grDownload').addEventListener('click',()=>{if(blob)downloadBlob(blob,tpl.id+'-greeting.png');});
  $('#grShare').addEventListener('click',()=>shareFileOrLink(blob,tpl.id+'-greeting.png',tpl.label+' greeting'));
}

/* ---------- Mount + init ---------- */
const TOOL_FNS={album:toolAlbum,compress:toolCompress,passport:toolPassport,convert:toolConvert,split:toolSplit,
  banner:toolBanner,imgpdf:toolImgPdf,pdfmerge:toolPdfMerge,walink:toolWaLink,qr:toolQr,greeting:toolGreeting};
function mountTool(tool){
  const mount=$('#toolMount');mount.innerHTML='';
  mount.className=tool.id==='album'?'alb-mount':'';
  TOOL_FNS[tool.id](tool,mount);
}
function init(){
  if(init.done)return;init.done=true;
  /* theme */
  const saved=localStorage.getItem('spt-theme');
  if(saved)document.documentElement.dataset.theme=saved;
  const themeBtn=$('#themeBtn');
  const syncTheme=()=>themeBtn.setAttribute('aria-pressed',String(document.documentElement.dataset.theme==='dark'));
  syncTheme();
  themeBtn.addEventListener('click',()=>{
    const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
    document.documentElement.dataset.theme=next;
    localStorage.setItem('spt-theme',next);syncTheme();
  });
  $('#toolSearch').addEventListener('input',renderHome);
  $('#backBtn').addEventListener('click',()=>{location.hash='#home';});
  $('#shareToolBtn').addEventListener('click',()=>shareFileOrLink(null,'','Somendra Paul Studio Tools'));
  window.addEventListener('hashchange',route);
  route();
  /* PWA install */
  let deferred=null;
  window.addEventListener('beforeinstallprompt',e=>{
    e.preventDefault();deferred=e;$('#installBtn').hidden=false;
  });
  $('#installBtn').addEventListener('click',async()=>{
    if(!deferred)return;
    deferred.prompt();
    const choice=await deferred.userChoice;
    if(choice.outcome==='accepted')$('#installBtn').hidden=true;
    deferred=null;
  });
  if('serviceWorker' in navigator&&location.protocol.startsWith('http')){
    navigator.serviceWorker.register('sw.js').catch(()=>{});
  }
}
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',init);
