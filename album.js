'use strict';
/* Wedding Album Maker for Somendra Paul Studio Tools.
   Photos are processed only in the user's browser. Nothing is uploaded.
   Depends on helpers from app.js ($, $$, toast, downloadBlob, canvasBlob,
   loadImageFile, makeCanvas, toolShell, dropHtml, wireDrop, setMsg, needLib),
   which are called at runtime after both scripts have loaded. */

/* Layout rectangles are [x, y, width, height] in 0..1 of the content area. */
const ALB_LAYOUTS={
 1:[
  [[0,0,1,1]],
  [[0,0,.68,1]],
  [[.16,.06,.68,.88]]
 ],
 2:[
  [[0,0,.5,1],[.5,0,.5,1]],
  [[0,0,.64,1],[.64,0,.36,1]],
  [[0,0,.36,1],[.36,0,.64,1]]
 ],
 3:[
  [[0,0,1/3,1],[1/3,0,1/3,1],[2/3,0,1/3,1]],
  [[0,0,.58,1],[.58,0,.42,.5],[.58,.5,.42,.5]],
  [[0,0,.42,.5],[0,.5,.42,.5],[.42,0,.58,1]],
  [[0,0,1,.56],[0,.56,.5,.44],[.5,.56,.5,.44]]
 ],
 4:[
  [[0,0,.25,1],[.25,0,.25,1],[.5,0,.25,1],[.75,0,.25,1]],
  [[0,0,.52,1],[.52,0,.48,1/3],[.52,1/3,.48,1/3],[.52,2/3,.48,1/3]],
  [[.14,0,.36,.5],[.5,0,.36,.5],[.14,.5,.36,.5],[.5,.5,.36,.5]],
  [[0,0,.5,.62],[.5,0,.5,.62],[0,.62,.5,.38],[.5,.62,.5,.38]]
 ],
 5:[
  [[0,0,.44,1],[.44,0,.28,.5],[.72,0,.28,.5],[.44,.5,.28,.5],[.72,.5,.28,.5]],
  [[0,0,.2,1],[.2,0,.2,1],[.4,0,.2,1],[.6,0,.2,1],[.8,0,.2,1]],
  [[0,0,.5,.55],[.5,0,.5,.55],[0,.55,1/3,.45],[1/3,.55,1/3,.45],[2/3,.55,1/3,.45]]
 ],
 6:[
  [[0,0,1/6,1],[1/6,0,1/6,1],[2/6,0,1/6,1],[3/6,0,1/6,1],[4/6,0,1/6,1],[5/6,0,1/6,1]],
  [[0,0,1/3,.5],[1/3,0,1/3,.5],[2/3,0,1/3,.5],[0,.5,1/3,.5],[1/3,.5,1/3,.5],[2/3,.5,1/3,.5]],
  [[0,0,.4,1],[.4,0,.3,.5],[.7,0,.3,.5],[.4,.5,.2,.5],[.6,.5,.2,.5],[.8,.5,.2,.5]]
 ]
};
const ALB_COVER_LAYOUTS=[
 [[0,0,1,1]],
 [[.42,0,.58,1]],
 [[.09,.07,.82,.68]]
];
const ALB_STYLES={
 white:{label:'Clean White',bg:'#ffffff',fg:'#111111'},
 black:{label:'Black Premium',bg:'#000000',fg:'#ffffff'},
 grey:{label:'Soft Grey',bg:'#eeeeee',fg:'#111111'},
 ivory:{label:'Warm Ivory',bg:'#f7f0e3',fg:'#3a2a1a'}
};

function albGroupCounts(total,per){
  if(total<=0)return[];
  if(per!=='auto'){
    const n=Math.max(1,Math.min(6,parseInt(per,10)||3));
    const out=[];let left=total;
    while(left>0){const c=Math.min(n,left);out.push(c);left-=c;}
    return out;
  }
  const pattern=[3,2,4,3,1,4,2,3,4,2];
  const out=[];let left=total,i=0;
  while(left>0){
    let c;
    if(left<=4)c=left;
    else{
      c=pattern[i%pattern.length];i++;
      if(left-c===1)c-=1; /* never leave a single orphan photo at the end */
    }
    out.push(c);left-=c;
  }
  return out;
}
function albSanitize(name){
  return (String(name||'album').trim().toLowerCase().replace(/[^a-z0-9]+/g,'-')
    .replace(/^-+|-+$/g,'')||'album');
}
if(typeof module!=='undefined'&&module.exports){
  module.exports={ALB_LAYOUTS,ALB_COVER_LAYOUTS,albGroupCounts,albSanitize};
}

function albWrap(ctx,text,x,y,maxW,lineH,maxLines){
  const words=String(text||'').split(/\s+/).filter(Boolean);
  if(!words.length)return y;
  const lines=[];let line='';
  for(const w of words){
    const test=line?line+' '+w:w;
    if(ctx.measureText(test).width>maxW&&line){lines.push(line);line=w;}
    else line=test;
  }
  if(line)lines.push(line);
  lines.slice(0,maxLines||3).forEach((l,i)=>ctx.fillText(l,x,y+i*lineH));
  return y+Math.min(lines.length,maxLines||3)*lineH;
}

function toolAlbum(tool,mount){
  mount.innerHTML=toolShell(tool,['Add photos','Auto build & edit spreads','Export print files'],`
  <div class="alb">
    <section class="alb-card" aria-label="Album setup">
      <div class="alb-head"><h2>1. Album setup</h2>
        <span class="muted">Best on PC. Photos stay in your browser.</span></div>
      <div class="alb-grid">
        <div class="field"><label for="albTitle">Album title / couple name</label>
          <input type="text" id="albTitle" placeholder="e.g. Couple Name" autocomplete="off"></div>
        <div class="field"><label for="albSubtitle">Date / subtitle</label>
          <input type="text" id="albSubtitle" placeholder="e.g. Wedding Date" autocomplete="off"></div>
        <div class="field"><label for="albSize">Album size (height × width)</label>
          <select id="albSize">
            <option value="36x12" selected>12 × 36 inch spread</option>
            <option value="24x12">12 × 24 inch spread</option>
            <option value="30x12">12 × 30 inch spread</option>
            <option value="20x10">10 × 20 inch spread</option>
            <option value="24x8">8 × 24 inch spread</option>
            <option value="custom">Custom size…</option>
          </select></div>
        <div class="field" id="albCustomWrap" hidden><label>Custom width × height (inch)</label>
          <div class="row" style="gap:.5rem">
            <input type="number" id="albCustomW" value="36" min="6" max="48" step="0.5" aria-label="Custom width in inches">
            <input type="number" id="albCustomH" value="12" min="4" max="24" step="0.5" aria-label="Custom height in inches">
          </div></div>
        <div class="field"><label for="albPer">Photos per spread</label>
          <select id="albPer">
            <option value="auto" selected>Auto mix (1–4)</option>
            <option value="1">1 photo</option><option value="2">2 photos</option>
            <option value="3">3 photos</option><option value="4">4 photos</option>
            <option value="5">5 photos</option><option value="6">6 photos</option>
          </select></div>
        <div class="field"><label for="albFont">Text font</label>
          <select id="albFont">
            <option value="Georgia, 'Times New Roman', serif" selected>Georgia (classic)</option>
            <option value="'Times New Roman', Times, serif">Times New Roman</option>
            <option value="Arial, Helvetica, sans-serif">Arial (clean)</option>
            <option value="Verdana, Geneva, sans-serif">Verdana</option>
          </select></div>
        <label class="alb-check"><input type="checkbox" id="albCover" checked>
          Include cover page (half spread width)</label>
      </div>
      <div class="alb-grid">
        <div class="field"><label>Album style</label>
          <div class="seg" id="albStyleSeg" role="group" aria-label="Album style">
            ${Object.entries(ALB_STYLES).map(([k,v],i)=>
              `<button type="button" data-value="${k}" aria-pressed="${i===0}">${v.label}</button>`).join('')}
          </div></div>
        <div class="field"><label for="albMargin">Page margin <span class="alb-slider-val" id="albMarginVal"></span></label>
          <input type="range" id="albMargin" min="0" max="0.6" step="0.05" value="0.25"></div>
        <div class="field"><label for="albGap">Photo gap <span class="alb-slider-val" id="albGapVal"></span></label>
          <input type="range" id="albGap" min="0" max="0.4" step="0.02" value="0.12"></div>
        <div class="field"><label for="albTextSize">Caption text size <span class="alb-slider-val" id="albTextSizeVal"></span></label>
          <input type="range" id="albTextSize" min="20" max="72" step="2" value="38"></div>
      </div>
      ${dropHtml('alb','Choose album photos','image/*',true)}
      <div class="alb-actions">
        <button class="btn alb-primary" id="albAuto" type="button">Auto Build Album</button>
        <button class="btn btn-outline" id="albSample" type="button">Try Sample Album</button>
        <button class="btn btn-outline" id="albShuffle" type="button">Shuffle Layouts</button>
        <button class="btn btn-outline" id="albSort" type="button">Sort Photos by Name</button>
        <button class="btn btn-outline" id="albClear" type="button">Clear Design</button>
      </div>
      <div class="alb-stats" id="albStats" aria-live="polite"></div>
      <div class="msg err" id="albMsg" hidden></div>
    </section>

    <section class="alb-card" aria-label="Photos">
      <div class="alb-head"><h2>2. Photos</h2>
        <span class="muted" id="albPhotoHint">Select a photo slot in the preview, then tap “Use” on a photo to replace it.</span></div>
      <div class="alb-tray" id="albTray"></div>
    </section>

    <div class="alb-editor">
      <section class="alb-card" aria-label="Spread preview">
        <div class="alb-head"><h2>3. Preview</h2>
          <label class="alb-check" style="min-height:44px"><input type="checkbox" id="albGuides" checked>
            Centre &amp; safe guides</label></div>
        <div class="alb-canvas-wrap"><canvas id="albCanvas" width="1440" height="480"
          aria-label="Album spread preview. Click a photo to select it."></canvas></div>
        <div class="alb-nav">
          <div class="grp">
            <button class="mini-btn" id="albPrev" type="button">‹ Prev</button>
            <strong id="albSpreadLabel">No spreads yet</strong>
            <button class="mini-btn" id="albNext" type="button">Next ›</button>
          </div>
          <div class="grp">
            <button class="mini-btn" id="albLayoutPrev" type="button">‹ Layout</button>
            <span id="albLayoutLabel" class="muted"></span>
            <button class="mini-btn" id="albLayoutNext" type="button">Layout ›</button>
          </div>
        </div>
        <div class="alb-strip" id="albStrip" aria-label="All spreads"></div>
      </section>

      <aside class="alb-card alb-side" aria-label="Edit and export">
        <h3>Selected spread</h3>
        <div class="field"><label for="albCaption">Caption (optional)</label>
          <input type="text" id="albCaption" placeholder="e.g. The Wedding" autocomplete="off"></div>
        <div class="row">
          <div class="field"><label for="albBg">Background</label>
            <input type="color" id="albBg" value="#ffffff"></div>
          <div class="field"><label for="albFg">Text colour</label>
            <input type="color" id="albFg" value="#111111"></div>
        </div>
        <div class="field"><label>Photos on this spread</label>
          <div class="seg alb-count-seg" id="albCountSeg" role="group" aria-label="Photos on this spread">
            ${[1,2,3,4,5,6].map(n=>`<button type="button" data-value="${n}" aria-pressed="false">${n}</button>`).join('')}
          </div></div>
        <div class="alb-btn-grid">
          <button class="btn btn-outline" id="albAddSpread" type="button">Add Spread</button>
          <button class="btn btn-outline" id="albDupSpread" type="button">Duplicate</button>
          <button class="btn btn-outline" id="albMoveUp" type="button">Move Earlier</button>
          <button class="btn btn-outline" id="albMoveDown" type="button">Move Later</button>
        </div>
        <button class="btn btn-outline" id="albDelSpread" type="button">Delete This Spread</button>

        <h3>Selected photo</h3>
        <p class="muted" id="albSlotLabel" style="margin:.2rem 0 .6rem">Click a photo in the preview.</p>
        <div class="field"><label for="albZoom">Zoom <span class="alb-slider-val" id="albZoomVal"></span></label>
          <input type="range" id="albZoom" min="1" max="3" step="0.02" value="1"></div>
        <div class="field"><label for="albOx">Move left / right</label>
          <input type="range" id="albOx" min="-50" max="50" step="1" value="0"></div>
        <div class="field"><label for="albOy">Move up / down</label>
          <input type="range" id="albOy" min="-50" max="50" step="1" value="0"></div>
        <div class="alb-btn-grid">
          <button class="btn btn-outline" id="albRotate" type="button">Rotate 90°</button>
          <button class="btn btn-outline" id="albFlip" type="button">Flip</button>
          <button class="btn btn-outline" id="albSwapL" type="button">Swap Left</button>
          <button class="btn btn-outline" id="albSwapR" type="button">Swap Right</button>
        </div>
        <button class="btn btn-outline" id="albEmptySlot" type="button">Remove Photo From Slot</button>

        <h3>4. Export print files</h3>
        <div class="field"><label for="albDpi">Export quality</label>
          <select id="albDpi">
            <option value="300" selected>300 DPI — print ready</option>
            <option value="200">200 DPI — smaller files</option>
            <option value="150">150 DPI — proof only</option>
          </select></div>
        <button class="btn alb-primary" id="albExportOne" type="button">Download This Spread (JPG)</button>
        <button class="btn btn-outline" id="albExportZip" type="button">Download All Spreads (ZIP of JPG)</button>
        <button class="btn btn-outline" id="albExportPdf" type="button">Download Full Album (PDF)</button>

        <h3>Project on this device</h3>
        <div class="alb-btn-grid">
          <button class="btn btn-outline" id="albSave" type="button">Save Project</button>
          <button class="btn btn-outline" id="albLoad" type="button">Load Saved</button>
        </div>
        <button class="btn btn-outline" id="albDeleteSaved" type="button">Delete Saved Project</button>
        <ul class="alb-tips">
          <li>Keep faces away from the centre fold line.</li>
          <li>Export at 300 DPI for the print lab.</li>
          <li>Saved projects stay in this browser on this device.</li>
        </ul>
      </aside>
    </div>
  </div>`);

  const state={photos:[],spreads:[],sel:0,slot:-1,style:'white',busy:false,
    nextId:1,lastRects:[],guides:true};
  const el=id=>$('#'+id);
  const photoById=id=>state.photos.find(p=>p.id===id);
  const curSpread=()=>state.spreads[state.sel]||null;
  const curSlot=()=>{const s=curSpread();return s&&state.slot>=0?s.slots[state.slot]||null:null;};
  const newSlot=photoId=>({photoId:photoId||null,zoom:1,ox:0,oy:0,rot:0,flip:false});

  function settings(){
    let w=36,h=12;const v=el('albSize').value;
    if(v==='custom'){w=parseFloat(el('albCustomW').value)||36;h=parseFloat(el('albCustomH').value)||12;}
    else{[w,h]=v.split('x').map(Number);}
    w=Math.min(48,Math.max(6,w));h=Math.min(24,Math.max(4,h));
    const st=ALB_STYLES[state.style]||ALB_STYLES.white;
    return{title:el('albTitle').value.trim(),subtitle:el('albSubtitle').value.trim(),
      size:v,w,h,per:el('albPer').value,cover:el('albCover').checked,
      font:el('albFont').value,margin:parseFloat(el('albMargin').value),
      gap:parseFloat(el('albGap').value),textSize:parseFloat(el('albTextSize').value),
      style:state.style,bg:st.bg,fg:st.fg};
  }
  function applySettings(s){
    if(!s)return;
    el('albTitle').value=s.title||'';el('albSubtitle').value=s.subtitle||'';
    el('albSize').value=s.size||'36x12';
    el('albCustomWrap').hidden=el('albSize').value!=='custom';
    if(s.w)el('albCustomW').value=s.w;if(s.h)el('albCustomH').value=s.h;
    el('albPer').value=s.per||'auto';el('albCover').checked=s.cover!==false;
    if(s.font)el('albFont').value=s.font;
    if(s.margin!=null)el('albMargin').value=s.margin;
    if(s.gap!=null)el('albGap').value=s.gap;
    if(s.textSize!=null)el('albTextSize').value=s.textSize;
    if(s.style&&ALB_STYLES[s.style])setStyle(s.style,false);
    syncSliderLabels();
  }
  function saveSettingsLocal(){
    try{localStorage.setItem('spt-album-settings',JSON.stringify(settings()));}catch(_){}
  }
  function setStyle(key,applyToSpreads){
    state.style=key;
    $$('#albStyleSeg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.value===key)));
    if(applyToSpreads&&state.spreads.length){
      const st=ALB_STYLES[key];
      state.spreads.forEach(s=>{s.bg=st.bg;s.fg=st.fg;});
      syncSpreadControls();renderAll();
    }
    saveSettingsLocal();
  }
  function syncSliderLabels(){
    el('albMarginVal').textContent=Number(el('albMargin').value).toFixed(2)+' inch';
    el('albGapVal').textContent=Number(el('albGap').value).toFixed(2)+' inch';
    el('albTextSizeVal').textContent=el('albTextSize').value;
    el('albZoomVal').textContent=Number(el('albZoom').value).toFixed(2)+'×';
  }
  function dims(spread,s){
    return spread&&spread.kind==='cover'?{w:s.w/2,h:s.h}:{w:s.w,h:s.h};
  }
  function layoutRects(spread){
    if(spread.kind==='cover')return ALB_COVER_LAYOUTS[spread.layout%ALB_COVER_LAYOUTS.length];
    const set=ALB_LAYOUTS[spread.slots.length]||ALB_LAYOUTS[1];
    return set[spread.layout%set.length];
  }
  function layoutCount(spread){
    return spread.kind==='cover'?ALB_COVER_LAYOUTS.length
      :(ALB_LAYOUTS[spread.slots.length]||ALB_LAYOUTS[1]).length;
  }

  function drawCoverPhoto(ctx,photo,rect,slot){
    const img=photo.img;
    ctx.save();
    ctx.beginPath();ctx.rect(rect.x,rect.y,rect.w,rect.h);ctx.clip();
    const rot=((slot.rot||0)%360+360)%360;
    const swapped=rot===90||rot===270;
    const tw=swapped?rect.h:rect.w,th=swapped?rect.w:rect.h;
    const scale=Math.max(tw/img.naturalWidth,th/img.naturalHeight)*(slot.zoom||1);
    const dw=img.naturalWidth*scale,dh=img.naturalHeight*scale;
    ctx.translate(rect.x+rect.w/2+(slot.ox||0)/100*rect.w,
                  rect.y+rect.h/2+(slot.oy||0)/100*rect.h);
    ctx.rotate(rot*Math.PI/180);
    if(slot.flip)ctx.scale(-1,1);
    ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    ctx.drawImage(img,-dw/2,-dh/2,dw,dh);
    ctx.restore();
  }

  /* Render one spread/cover onto a canvas at the requested pixel width. */
  function renderSpread(canvas,spread,opts){
    opts=opts||{};
    const s=settings(),d=dims(spread,s);
    const W=opts.widthPx||1440,H=Math.round(W*d.h/d.w);
    canvas.width=W;canvas.height=H;
    const ctx=canvas.getContext('2d');
    const ppi=W/d.w; /* pixels per inch */
    ctx.fillStyle=spread.bg||s.bg;ctx.fillRect(0,0,W,H);
    const rects=[];
    const drawSlot=(slot,rect)=>{
      rects.push(rect);
      const photo=slot.photoId?photoById(slot.photoId):null;
      if(photo)drawCoverPhoto(ctx,photo,rect,slot);
      else{
        ctx.fillStyle='rgba(127,127,127,.18)';ctx.fillRect(rect.x,rect.y,rect.w,rect.h);
        ctx.fillStyle=spread.fg||s.fg;ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.font='600 '+Math.max(14,W*0.018)+'px Arial,sans-serif';
        ctx.fillText('Empty — use a photo from the tray',rect.x+rect.w/2,rect.y+rect.h/2);
      }
      ctx.strokeStyle='rgba(0,0,0,.14)';ctx.lineWidth=Math.max(1,W/900);
      ctx.strokeRect(rect.x,rect.y,rect.w,rect.h);
    };

    if(spread.kind==='cover'){
      const variant=spread.layout%ALB_COVER_LAYOUTS.length;
      const lr=layoutRects(spread)[0];
      const m=s.margin*ppi;
      let rect;
      if(variant===0)rect={x:0,y:0,w:W,h:H};
      else if(variant===1)rect={x:lr[0]*W,y:0,w:lr[2]*W,h:H};
      else rect={x:m+lr[0]*(W-2*m),y:m,w:lr[2]*(W-2*m),h:lr[3]*(H-2*m)};
      drawSlot(spread.slots[0]||newSlot(null),rect);
      const title=s.title||'Couple Name',sub=s.subtitle||'';
      ctx.textAlign='center';ctx.textBaseline='alphabetic';
      if(variant===0){
        const grad=ctx.createLinearGradient(0,H*0.58,0,H);
        grad.addColorStop(0,'rgba(0,0,0,0)');grad.addColorStop(1,'rgba(0,0,0,.72)');
        ctx.fillStyle=grad;ctx.fillRect(0,H*0.58,W,H*0.42);
        ctx.fillStyle='#ffffff';ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowBlur=W*0.012;
        ctx.font='700 '+W*0.082+'px '+s.font;
        albWrap(ctx,title,W/2,H*0.84,W*0.86,W*0.095,2);
        if(sub){ctx.font='400 '+W*0.04+'px '+s.font;ctx.fillText(sub,W/2,H*0.945);}
        ctx.shadowBlur=0;
      }else if(variant===1){
        ctx.fillStyle=spread.fg||s.fg;
        ctx.font='700 '+W*0.07+'px '+s.font;
        const endY=albWrap(ctx,title,W*0.21,H*0.42,W*0.36,W*0.082,3);
        if(sub){ctx.font='400 '+W*0.036+'px '+s.font;albWrap(ctx,sub,W*0.21,endY+W*0.03,W*0.36,W*0.045,2);}
      }else{
        ctx.fillStyle=spread.fg||s.fg;
        ctx.font='700 '+W*0.068+'px '+s.font;
        albWrap(ctx,title,W/2,H*0.87,W*0.86,W*0.078,2);
        if(sub){ctx.font='400 '+W*0.036+'px '+s.font;ctx.fillText(sub,W/2,H*0.95);}
      }
    }else{
      const m=s.margin*ppi,gap=s.gap*ppi;
      const caption=(spread.caption||'').trim();
      const band=caption?Math.max(H*0.1,s.textSize*(W/1440)*1.9):0;
      const cx=m,cy=m,cw=W-2*m,ch=H-2*m-band;
      layoutRects(spread).forEach((lr,i)=>{
        const rect={x:cx+lr[0]*cw+gap/2,y:cy+lr[1]*ch+gap/2,
                    w:Math.max(8,lr[2]*cw-gap),h:Math.max(8,lr[3]*ch-gap)};
        drawSlot(spread.slots[i]||newSlot(null),rect);
      });
      if(caption){
        ctx.fillStyle=spread.fg||s.fg;ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.font='600 '+(s.textSize*(W/1440))+'px '+s.font;
        albWrap(ctx,caption,W/2,H-band/2,W*0.9,s.textSize*(W/1440)*1.15,1);
      }
    }

    if(opts.guides){
      ctx.save();
      ctx.strokeStyle='#e11d48';ctx.lineWidth=Math.max(1.5,W/700);ctx.setLineDash([10,8]);
      if(spread.kind!=='cover'){ctx.beginPath();ctx.moveTo(W/2,0);ctx.lineTo(W/2,H);ctx.stroke();}
      const safe=0.25*ppi;ctx.strokeRect(safe,safe,W-2*safe,H-2*safe);
      ctx.restore();
      if(opts.selectedSlot!=null&&rects[opts.selectedSlot]){
        const r=rects[opts.selectedSlot];
        ctx.strokeStyle='#ffffff';ctx.lineWidth=Math.max(5,W/260);
        ctx.strokeRect(r.x+3,r.y+3,r.w-6,r.h-6);
        ctx.strokeStyle='#000000';ctx.lineWidth=Math.max(2.5,W/520);
        ctx.strokeRect(r.x+3,r.y+3,r.w-6,r.h-6);
      }
    }
    return rects;
  }

  function usedPhotoIds(){
    const set=new Set();
    state.spreads.forEach(s=>s.slots.forEach(sl=>{if(sl.photoId)set.add(sl.photoId);}));
    return set;
  }
  function renderStats(){
    const s=settings(),used=usedPhotoIds();
    const empty=state.spreads.reduce((n,sp)=>n+sp.slots.filter(sl=>!sl.photoId).length,0);
    el('albStats').innerHTML=
      `<span>${state.photos.length} photos</span>`+
      `<span>${state.spreads.length} pages / spreads</span>`+
      `<span>${s.h} × ${s.w} inch</span>`+
      `<span>${Math.round(s.w*300)} × ${Math.round(s.h*300)} px at 300 DPI</span>`+
      (state.photos.length?`<span>${state.photos.length-used.size} unused</span>`:'')+
      (empty?`<span>${empty} empty slot${empty>1?'s':''}</span>`:'');
  }
  function renderTray(){
    const tray=el('albTray'),used=usedPhotoIds();
    tray.innerHTML='';
    if(!state.photos.length){
      tray.innerHTML='<p class="alb-tray-empty">No photos yet. Choose photos above, or tap “Try Sample Album”.</p>';
      return;
    }
    state.photos.forEach(p=>{
      const d=document.createElement('div');
      d.className='alb-photo'+(used.has(p.id)?' used':'');
      d.innerHTML=`<img alt=""><div class="alb-pname"></div>
        <div class="alb-pmeta">${p.img.naturalWidth}×${p.img.naturalHeight}${used.has(p.id)?' · in album':''}</div>
        <div class="alb-pbtns"><button type="button" data-act="use">Use</button>
        <button type="button" data-act="del" aria-label="Remove photo">✕</button></div>`;
      d.querySelector('img').src=p.url;
      d.querySelector('.alb-pname').textContent=p.name;
      d.querySelector('.alb-pname').title=p.name;
      d.querySelector('[data-act="use"]').addEventListener('click',()=>usePhoto(p.id));
      d.querySelector('[data-act="del"]').addEventListener('click',()=>removePhoto(p.id));
      tray.appendChild(d);
    });
  }
  function spreadName(spread,i){
    return spread.kind==='cover'?'Cover':'Spread '+(i+(state.spreads[0]&&state.spreads[0].kind==='cover'?0:1));
  }
  function renderStrip(){
    const strip=el('albStrip');strip.innerHTML='';
    state.spreads.forEach((sp,i)=>{
      const b=document.createElement('button');b.type='button';b.className='alb-thumb';
      b.setAttribute('aria-pressed',String(i===state.sel));
      const c=document.createElement('canvas');
      const label=document.createElement('span');
      label.textContent=(i+1)+'. '+spreadName(sp,i)+(sp.caption?' — '+sp.caption:'');
      b.appendChild(c);b.appendChild(label);
      b.addEventListener('click',()=>selectSpread(i));
      strip.appendChild(b);
      renderSpread(c,sp,{widthPx:360});
    });
  }
  function renderPreview(){
    const canvas=el('albCanvas'),sp=curSpread();
    if(!sp){
      canvas.width=1440;canvas.height=480;
      const ctx=canvas.getContext('2d');
      ctx.fillStyle='#ffffff';ctx.fillRect(0,0,1440,480);
      ctx.fillStyle='#555555';ctx.textAlign='center';
      ctx.font='600 42px Arial,sans-serif';
      ctx.fillText('Add photos, then tap Auto Build Album',720,228);
      ctx.font='400 30px Arial,sans-serif';
      ctx.fillText('Your 12 × 36 spreads will appear here',720,282);
      state.lastRects=[];
      el('albSpreadLabel').textContent='No spreads yet';
      el('albLayoutLabel').textContent='';
      return;
    }
    state.lastRects=renderSpread(canvas,sp,{
      widthPx:sp.kind==='cover'?1080:1440,
      guides:state.guides,selectedSlot:state.slot});
    el('albSpreadLabel').textContent=(state.sel+1)+' / '+state.spreads.length+' · '+spreadName(sp,state.sel);
    el('albLayoutLabel').textContent='Layout '+(sp.layout+1)+' of '+layoutCount(sp);
  }
  function syncSpreadControls(){
    const sp=curSpread(),slot=curSlot();
    el('albCaption').value=sp?sp.caption||'':'';
    el('albCaption').disabled=!sp||sp.kind==='cover';
    el('albCaption').placeholder=sp&&sp.kind==='cover'?'Cover uses album title above':'e.g. The Wedding';
    if(sp){el('albBg').value=sp.bg;el('albFg').value=sp.fg;}
    $$('#albCountSeg button').forEach(b=>
      b.setAttribute('aria-pressed',String(!!sp&&sp.kind!=='cover'&&Number(b.dataset.value)===sp.slots.length)));
    const photo=slot&&slot.photoId?photoById(slot.photoId):null;
    el('albSlotLabel').textContent=!sp?'Build the album first.'
      :state.slot<0?'Click a photo in the preview.'
      :photo?('Slot '+(state.slot+1)+': '+photo.name):('Slot '+(state.slot+1)+': empty');
    el('albZoom').value=slot?slot.zoom:1;
    el('albOx').value=slot?slot.ox:0;
    el('albOy').value=slot?slot.oy:0;
    syncSliderLabels();
  }
  function renderAll(){renderStats();renderTray();renderPreview();renderStrip();syncSpreadControls();}
  function selectSpread(i){
    if(i<0||i>=state.spreads.length)return;
    state.sel=i;state.slot=state.spreads[i].slots.length?0:-1;
    renderPreview();renderStrip();syncSpreadControls();
  }

  async function addFiles(files){
    const images=files.filter(f=>f.type.startsWith('image/'));
    if(!images.length){setMsg('albMsg','Please choose image files (JPG or PNG).');return;}
    setMsg('albMsg','Loading '+images.length+' photo(s)…','ok');
    let added=0,failed=0;
    for(const f of images){
      try{
        const {img,url}=await loadImageFile(f);
        state.photos.push({id:state.nextId++,file:f,name:f.name,img,url});
        added++;
      }catch(_){failed++;}
    }
    setMsg('albMsg',added+' photo(s) added.'+(failed?' '+failed+' could not be read.':'')+
      (state.photos.length>200?' Large album: export may be slow on this PC.':''),'ok');
    renderStats();renderTray();
    if(added&&!state.spreads.length)autoBuild();
  }
  function usePhoto(photoId){
    const sp=curSpread();
    if(!sp){setMsg('albMsg','Tap Auto Build Album first, then use photos in slots.');return;}
    let idx=state.slot;
    if(idx<0||!sp.slots[idx])idx=sp.slots.findIndex(sl=>!sl.photoId);
    if(idx<0){setMsg('albMsg','This spread is full. Select a slot to replace it, or increase photos on this spread.');return;}
    sp.slots[idx]=newSlot(photoId);state.slot=idx;
    setMsg('albMsg','','ok');renderAll();
  }
  function removePhoto(photoId){
    const i=state.photos.findIndex(p=>p.id===photoId);
    if(i<0)return;
    URL.revokeObjectURL(state.photos[i].url);
    state.photos.splice(i,1);
    state.spreads.forEach(sp=>sp.slots.forEach(sl=>{if(sl.photoId===photoId)Object.assign(sl,newSlot(null));}));
    renderAll();
  }
  function autoBuild(){
    if(!state.photos.length){
      setMsg('albMsg','Choose photos first — or tap “Try Sample Album” to test.');return;
    }
    const s=settings();
    const queue=[...state.photos];
    const spreads=[];
    if(s.cover&&queue.length){
      spreads.push({id:state.nextId++,kind:'cover',layout:0,caption:'',
        bg:s.bg,fg:s.fg,slots:[newSlot(queue.shift().id)]});
    }
    let variantSeed=0;
    albGroupCounts(queue.length,s.per).forEach(count=>{
      const slots=[];
      for(let i=0;i<count;i++)slots.push(newSlot(queue.shift().id));
      const variants=(ALB_LAYOUTS[count]||ALB_LAYOUTS[1]).length;
      spreads.push({id:state.nextId++,kind:'spread',layout:variantSeed%variants,
        caption:'',bg:s.bg,fg:s.fg,slots});
      variantSeed++;
    });
    state.spreads=spreads;state.sel=0;state.slot=0;
    setMsg('albMsg','Album built: '+spreads.length+' page(s) / spread(s). Click any photo to edit it.','ok');
    saveSettingsLocal();renderAll();
  }

  async function makeSample(){
    if(state.busy)return;
    state.busy=true;setMsg('albMsg','Creating sample photos…','ok');
    try{
      const palettes=[['#7a1f2b','#d9a441'],['#173f5f','#7fb3d5'],['#14532d','#a7c957'],
        ['#3b2f63','#c77dff'],['#7c2d12','#f4a261'],['#0f4c5c','#e36414'],
        ['#5f0f40','#fb8b24'],['#1d3557','#a8dadc'],['#432818','#dda15e'],['#22223b','#9a8c98']];
      const files=[];
      for(let i=0;i<10;i++){
        const portrait=i%4===2;
        const W=portrait?800:1200,H=portrait?1200:800;
        const [a,b]=palettes[i];
        /* Instant vector sample photos: no slow JPEG encoding on phones. */
        const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'">'
          +'<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">'
          +'<stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs>'
          +'<rect width="'+W+'" height="'+H+'" fill="url(#g)"/>'
          +'<circle cx="'+(W*.72)+'" cy="'+(H*.3)+'" r="'+(W*.2)+'" fill="rgba(255,255,255,.28)"/>'
          +'<circle cx="'+(W*.24)+'" cy="'+(H*.78)+'" r="'+(W*.15)+'" fill="rgba(255,255,255,.28)"/>'
          +'<text x="50%" y="50%" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="'+Math.round(W*.07)+'" fill="rgba(255,255,255,.95)">Sample '+(i+1)+'</text>'
          +'<text x="50%" y="'+(H/2+W*.07)+'" text-anchor="middle" font-family="Arial,sans-serif" font-size="'+Math.round(W*.032)+'" fill="rgba(255,255,255,.9)">Replace with your wedding photos</text>'
          +'</svg>';
        files.push(new File([svg],'sample-'+String(i+1).padStart(2,'0')+'.svg',{type:'image/svg+xml'}));
      }
      if(!el('albTitle').value.trim())el('albTitle').value='Couple Name';
      if(!el('albSubtitle').value.trim())el('albSubtitle').value='Wedding Date';
      const hadSpreads=state.spreads.length>0;
      await addFiles(files);
      if(hadSpreads)autoBuild(); /* addFiles already auto-builds a fresh album */
    }catch(e){setMsg('albMsg','Sample could not be created: '+e.message);}
    state.busy=false;
  }

  function exportCanvas(spread,dpi){
    const s=settings(),d=dims(spread,s);
    const w=Math.round(d.w*dpi),h=Math.round(d.h*dpi);
    if(w>14000||h>14000)throw new Error('Export size is too large. Lower the DPI or album size.');
    const c=makeCanvas(w,h);
    renderSpread(c,spread,{widthPx:w});
    return c;
  }
  function checkExport(){
    if(state.busy)return false;
    if(!state.spreads.length){setMsg('albMsg','Build the album first.');return false;}
    const empty=state.spreads.reduce((n,sp)=>n+sp.slots.filter(sl=>!sl.photoId).length,0);
    if(empty){setMsg('albMsg',empty+' empty slot(s) found. Fill or remove them before export.');return false;}
    return true;
  }
  const tick=()=>new Promise(r=>setTimeout(r,30));
  async function exportOne(){
    if(!checkExport())return;
    const sp=curSpread(),dpi=Number(el('albDpi').value);
    state.busy=true;setMsg('albMsg','Rendering print file at '+dpi+' DPI…','ok');
    try{
      await tick();
      const blob=await canvasBlob(exportCanvas(sp,dpi),'image/jpeg',0.94);
      downloadBlob(blob,albSanitize(settings().title)+'-'+
        String(state.sel+1).padStart(2,'0')+'-'+(sp.kind==='cover'?'cover':'spread')+'.jpg');
      setMsg('albMsg','Downloaded. Check the centre fold and faces before printing.','ok');
    }catch(e){setMsg('albMsg','Export failed: '+e.message);}
    state.busy=false;
  }
  async function exportZip(){
    if(!checkExport()||!needLib('JSZip','ZIP'))return;
    const dpi=Number(el('albDpi').value),zip=new JSZip();
    state.busy=true;
    try{
      for(let i=0;i<state.spreads.length;i++){
        const sp=state.spreads[i];
        setMsg('albMsg','Rendering '+(i+1)+' of '+state.spreads.length+' at '+dpi+' DPI… Keep this tab open.','ok');
        await tick();
        const blob=await canvasBlob(exportCanvas(sp,dpi),'image/jpeg',0.94);
        zip.file(String(i+1).padStart(2,'0')+'-'+(sp.kind==='cover'?'cover':'spread')+'.jpg',blob);
      }
      setMsg('albMsg','Packing ZIP…','ok');
      const out=await zip.generateAsync({type:'blob',compression:'STORE'});
      downloadBlob(out,albSanitize(settings().title)+'-album-'+dpi+'dpi.zip');
      setMsg('albMsg','ZIP downloaded with '+state.spreads.length+' print file(s).','ok');
    }catch(e){setMsg('albMsg','ZIP export failed: '+e.message+' Try 200 DPI for a large album.');}
    state.busy=false;
  }
  async function exportPdf(){
    if(!checkExport()||!needLib('PDFLib','PDF'))return;
    const dpi=Number(el('albDpi').value),s=settings();
    state.busy=true;
    try{
      const pdf=await PDFLib.PDFDocument.create();
      pdf.setTitle(s.title||'Wedding Album');
      pdf.setAuthor('Somendra Paul Studio');
      for(let i=0;i<state.spreads.length;i++){
        const sp=state.spreads[i],d=dims(sp,s);
        setMsg('albMsg','Building PDF page '+(i+1)+' of '+state.spreads.length+'… Keep this tab open.','ok');
        await tick();
        const blob=await canvasBlob(exportCanvas(sp,dpi),'image/jpeg',0.92);
        const img=await pdf.embedJpg(await blob.arrayBuffer());
        const page=pdf.addPage([d.w*72,d.h*72]);
        page.drawImage(img,{x:0,y:0,width:d.w*72,height:d.h*72});
      }
      const bytes=await pdf.save();
      downloadBlob(new Blob([bytes],{type:'application/pdf'}),
        albSanitize(s.title)+'-album.pdf');
      setMsg('albMsg','PDF downloaded. Page size matches your album size.','ok');
    }catch(e){setMsg('albMsg','PDF export failed: '+e.message+' Try 200 DPI for a large album.');}
    state.busy=false;
  }

  /* Saved project in IndexedDB (this browser, this device only). */
  function albDb(){
    return new Promise((res,rej)=>{
      const req=indexedDB.open('somendra-album-maker',1);
      req.onupgradeneeded=()=>req.result.createObjectStore('project');
      req.onsuccess=()=>res(req.result);
      req.onerror=()=>rej(req.error);
    });
  }
  async function albDbOp(mode,value){
    const db=await albDb();
    return new Promise((res,rej)=>{
      const tx=db.transaction('project',mode==='get'?'readonly':'readwrite');
      const store=tx.objectStore('project');
      const req=mode==='get'?store.get('current')
        :mode==='put'?store.put(value,'current'):store.delete('current');
      req.onsuccess=()=>res(req.result);
      req.onerror=()=>rej(req.error);
      tx.oncomplete=()=>db.close();
    });
  }
  async function saveProject(){
    if(!state.photos.length){setMsg('albMsg','Add photos before saving a project.');return;}
    try{
      await albDbOp('put',{
        savedAt:new Date().toISOString(),settings:settings(),sel:state.sel,slot:state.slot,
        photos:state.photos.map(p=>({id:p.id,name:p.name,file:p.file})),
        spreads:state.spreads
      });
      setMsg('albMsg','Project saved in this browser on this device.','ok');
    }catch(e){setMsg('albMsg','Could not save project: '+e.message);}
  }
  async function loadProject(){
    try{
      const data=await albDbOp('get');
      if(!data){setMsg('albMsg','No saved project found in this browser.');return;}
      state.photos.forEach(p=>URL.revokeObjectURL(p.url));
      state.photos=[];state.spreads=[];
      let maxId=0;
      for(const p of data.photos||[]){
        const file=p.file instanceof File?p.file:new File([p.file],p.name,{type:p.file.type||'image/jpeg'});
        const {img,url}=await loadImageFile(file);
        state.photos.push({id:p.id,file,name:p.name,img,url});
        maxId=Math.max(maxId,p.id);
      }
      state.spreads=data.spreads||[];
      state.spreads.forEach(sp=>{maxId=Math.max(maxId,sp.id||0);});
      state.nextId=maxId+1;
      state.sel=Math.min(data.sel||0,Math.max(0,state.spreads.length-1));
      state.slot=data.slot!=null?data.slot:0;
      applySettings(data.settings);
      setMsg('albMsg','Saved project loaded ('+state.photos.length+' photos, '+
        state.spreads.length+' pages / spreads).','ok');
      renderAll();
    }catch(e){setMsg('albMsg','Could not load saved project: '+e.message);}
  }

  /* ---------- Events ---------- */
  let stripTimer=null;
  const scheduleStrip=()=>{clearTimeout(stripTimer);stripTimer=setTimeout(renderStrip,450);};
  wireDrop('alb',addFiles);
  el('albAuto').addEventListener('click',autoBuild);
  el('albSample').addEventListener('click',makeSample);
  el('albShuffle').addEventListener('click',()=>{
    if(!state.spreads.length){setMsg('albMsg','Build the album first.');return;}
    state.spreads.forEach(sp=>{sp.layout=Math.floor(Math.random()*layoutCount(sp));});
    renderAll();toast('Layouts shuffled.');
  });
  el('albSort').addEventListener('click',()=>{
    state.photos.sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));
    if(state.spreads.length)autoBuild();else{renderTray();toast('Photos sorted by name.');}
  });
  el('albClear').addEventListener('click',()=>{
    state.spreads=[];state.sel=0;state.slot=-1;
    setMsg('albMsg','Design cleared. Photos are still in the tray.','ok');renderAll();
  });
  segWire('albStyleSeg',key=>setStyle(key,true));
  el('albSize').addEventListener('change',()=>{
    el('albCustomWrap').hidden=el('albSize').value!=='custom';
    saveSettingsLocal();renderAll();
  });
  ['albTitle','albSubtitle','albCustomW','albCustomH','albPer','albFont'].forEach(id=>
    el(id).addEventListener('input',()=>{saveSettingsLocal();renderStats();renderPreview();scheduleStrip();}));
  el('albCover').addEventListener('change',saveSettingsLocal);
  ['albMargin','albGap','albTextSize'].forEach(id=>
    el(id).addEventListener('input',()=>{syncSliderLabels();saveSettingsLocal();renderPreview();renderStrip();}));
  el('albGuides').addEventListener('change',e=>{state.guides=e.target.checked;renderPreview();});
  el('albPrev').addEventListener('click',()=>selectSpread(state.sel-1));
  el('albNext').addEventListener('click',()=>selectSpread(state.sel+1));
  const stepLayout=dir=>{
    const sp=curSpread();if(!sp)return;
    sp.layout=(sp.layout+dir+layoutCount(sp))%layoutCount(sp);
    renderPreview();renderStrip();
  };
  el('albLayoutPrev').addEventListener('click',()=>stepLayout(-1));
  el('albLayoutNext').addEventListener('click',()=>stepLayout(1));
  el('albCanvas').addEventListener('click',e=>{
    const canvas=el('albCanvas'),r=canvas.getBoundingClientRect();
    const x=(e.clientX-r.left)*canvas.width/r.width;
    const y=(e.clientY-r.top)*canvas.height/r.height;
    const idx=state.lastRects.findIndex(rc=>x>=rc.x&&x<=rc.x+rc.w&&y>=rc.y&&y<=rc.y+rc.h);
    if(idx>=0){state.slot=idx;renderPreview();syncSpreadControls();}
  });
  el('albCaption').addEventListener('input',e=>{
    const sp=curSpread();if(!sp)return;
    sp.caption=e.target.value;renderPreview();scheduleStrip();
  });
  el('albBg').addEventListener('input',e=>{const sp=curSpread();if(sp){sp.bg=e.target.value;renderPreview();scheduleStrip();}});
  el('albFg').addEventListener('input',e=>{const sp=curSpread();if(sp){sp.fg=e.target.value;renderPreview();scheduleStrip();}});
  segWire('albCountSeg',v=>{
    const sp=curSpread();if(!sp||sp.kind==='cover')return;
    const n=Number(v);
    while(sp.slots.length<n)sp.slots.push(newSlot(null));
    sp.slots=sp.slots.slice(0,n);sp.layout=0;
    state.slot=Math.min(Math.max(state.slot,0),n-1);
    renderAll();
  });
  el('albAddSpread').addEventListener('click',()=>{
    const s=settings(),used=usedPhotoIds();
    const free=state.photos.filter(p=>!used.has(p.id)).slice(0,3);
    const slots=[0,1,2].map(i=>newSlot(free[i]?free[i].id:null));
    const insertAt=state.spreads.length?state.sel+1:0;
    state.spreads.splice(insertAt,0,
      {id:state.nextId++,kind:'spread',layout:0,caption:'',bg:s.bg,fg:s.fg,slots});
    state.sel=insertAt;state.slot=0;renderAll();
  });
  el('albDupSpread').addEventListener('click',()=>{
    const sp=curSpread();if(!sp)return;
    const copy=JSON.parse(JSON.stringify(sp));copy.id=state.nextId++;
    if(copy.kind==='cover')copy.kind='spread';
    state.spreads.splice(state.sel+1,0,copy);selectSpread(state.sel+1);renderAll();
  });
  const moveSpread=dir=>{
    const j=state.sel+dir;
    if(j<0||j>=state.spreads.length)return;
    [state.spreads[state.sel],state.spreads[j]]=[state.spreads[j],state.spreads[state.sel]];
    state.sel=j;renderAll();
  };
  el('albMoveUp').addEventListener('click',()=>moveSpread(-1));
  el('albMoveDown').addEventListener('click',()=>moveSpread(1));
  el('albDelSpread').addEventListener('click',()=>{
    if(!curSpread())return;
    state.spreads.splice(state.sel,1);
    state.sel=Math.max(0,Math.min(state.sel,state.spreads.length-1));
    state.slot=state.spreads.length?0:-1;renderAll();
  });
  const slotEdit=fn=>()=>{const sl=curSlot();if(!sl){toast('Select a photo slot first.');return;}fn(sl);renderPreview();renderStrip();syncSpreadControls();};
  el('albZoom').addEventListener('input',e=>{const sl=curSlot();if(sl){sl.zoom=Number(e.target.value);syncSliderLabels();renderPreview();}});
  el('albOx').addEventListener('input',e=>{const sl=curSlot();if(sl){sl.ox=Number(e.target.value);renderPreview();}});
  el('albOy').addEventListener('input',e=>{const sl=curSlot();if(sl){sl.oy=Number(e.target.value);renderPreview();}});
  el('albRotate').addEventListener('click',slotEdit(sl=>{sl.rot=((sl.rot||0)+90)%360;}));
  el('albFlip').addEventListener('click',slotEdit(sl=>{sl.flip=!sl.flip;}));
  const swapSlot=dir=>{
    const sp=curSpread(),j=state.slot+dir;
    if(!sp||state.slot<0||j<0||j>=sp.slots.length)return;
    [sp.slots[state.slot],sp.slots[j]]=[sp.slots[j],sp.slots[state.slot]];
    state.slot=j;renderAll();
  };
  el('albSwapL').addEventListener('click',()=>swapSlot(-1));
  el('albSwapR').addEventListener('click',()=>swapSlot(1));
  el('albEmptySlot').addEventListener('click',slotEdit(sl=>Object.assign(sl,newSlot(null))));
  el('albExportOne').addEventListener('click',exportOne);
  el('albExportZip').addEventListener('click',exportZip);
  el('albExportPdf').addEventListener('click',exportPdf);
  el('albSave').addEventListener('click',saveProject);
  el('albLoad').addEventListener('click',loadProject);
  el('albDeleteSaved').addEventListener('click',async()=>{
    try{await albDbOp('delete');toast('Saved project deleted from this browser.');}
    catch(e){setMsg('albMsg','Could not delete saved project: '+e.message);}
  });

  try{
    const saved=JSON.parse(localStorage.getItem('spt-album-settings')||'null');
    if(saved)applySettings(saved);
  }catch(_){}
  syncSliderLabels();
  renderAll();
}
