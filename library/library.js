/* Galactic Library: browse and search 4,300 poems through history.
 * Browsing and searching run entirely in your browser from the files on this site: free, no key, no server. The raw YAML is always free to download, read and print.
 * If a data file fails to load, the page retries and then shows a plain message with a try-again button. */
(function(){
  "use strict";
  function $(id){return document.getElementById(id);}
  function esc(t){var d=document.createElement("div");d.textContent=t==null?"":String(t);return d.innerHTML;}
  function fold(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();}
  var ERA={"01a":"Deep Time (early)","01b":"Deep Time (later)","02":"First Villages","03a":"Bronze Age (early)","03b":"Bronze Age (later)","04a":"Iron Age (early)","04b":"Iron Age (later)","05":"Classical World","06":"Empires of Faith","07a":"Medieval World (early)","07b":"Medieval World (later)","08a":"Plague and Rebirth (early)","08b":"Plague and Rebirth (later)","09a":"Sail and Gunpowder (early)","09b":"Sail and Gunpowder (later)","10a":"Reason and Revolution (early)","10b":"Reason and Revolution (later)","11a":"Steam and Steel (early)","11b":"Steam and Steel (later)","12":"The Wars","13":"The Cold Peace","14":"The Digital Beyond"};
  var LIST=[],SEARCH=null,VOL={1:"Deep Time to the First Villages",2:"Bronze and Iron",3:"Faiths and the Medieval World",4:"Plague, Sail, and Reason",5:"Steam, Steel, and the Wars",6:"The Cold Peace to Tomorrow"};
  var PAGE=0,SIZE=20,CUR=[];

  async function jget(u){var last;for(var i=0;i<3;i++){try{var r=await fetch(u);if(!r.ok)throw new Error("HTTP "+r.status);return await r.json();}catch(e){last=e;await new Promise(function(ok){setTimeout(ok,1200*(i+1));});}}throw last;}

  function row(e){
    return '<li class="poem-row"><a href="#'+e.n+'" data-n="'+e.n+'"><span class="pn">'+esc(e.n)+'</span><span class="pt">'+esc(e.t)+'</span><span class="pm">'+esc(e.d)+' | '+esc(e.r)+' | '+esc(ERA[e.e]||"")+'</span></a><p>'+esc(e.x)+'</p></li>';
  }
  function show(list){
    CUR=list;PAGE=0;draw();
  }
  function draw(){
    var from=PAGE*SIZE,part=CUR.slice(from,from+SIZE);
    $("count").textContent=CUR.length+" poem"+(CUR.length===1?"":"s")+" shown. Page "+(PAGE+1)+" of "+Math.max(1,Math.ceil(CUR.length/SIZE))+".";
    $("list").innerHTML=part.length?part.map(row).join(""):'<li class="note">Nothing matches that. Try fewer words, or a number like 0044.</li>';
    $("prev").disabled=PAGE===0;$("next").disabled=from+SIZE>=CUR.length;
  }
  function filterBrowse(){
    var v=$("vol").value,q=fold($("q").value).trim();
    var er=$("era").value;var out=LIST.filter(function(e){return (!v||String(e.v)===v)&&(!er||e.e===er);});
    if(/^\d{1,4}$/.test(q)){var n=q.padStart(4,"0");out=out.filter(function(e){return e.n===n;});}
    else if(q){out=out.filter(function(e){return fold(e.t+" "+e.d+" "+e.r+" "+e.x+" "+(ERA[e.e]||"")).indexOf(q)>=0;});}
    show(out);
  }

  /* ----- one poem, fetched from the free YAML (no gate to read a poem you already found) ----- */
  async function openPoem(n){
    var e=LIST.filter(function(x){return x.n===n;})[0];if(!e)return;
    var box=$("poem");box.hidden=false;box.innerHTML='<p class="note">Opening '+esc(n)+'...</p>';
    try{
      var REV=null;try{var rr=await fetch("data/revised-"+e.v+".json");if(rr.ok)REV=await rr.json();}catch(x){REV=null;}
      if(!(REV&&REV[n])){var sfx="bcdefghijklmnopqrstuvwxyz".split("");var miss=0;for(var si=0;si<sfx.length&&!(REV&&REV[n]);si++){try{var r2=await fetch("data/revised-"+e.v+sfx[si]+".json");if(!r2.ok){if(++miss>=2)break;continue;}miss=0;var B=await r2.json();if(B[n]){REV=REV||{};REV[n]=B[n];}}catch(x){if(++miss>=2)break;}}
      if(!(REV&&REV[n])){for(var sj=9;sj<=80&&!(REV&&REV[n]);sj++){try{var r3=await fetch("data/revised-"+e.v+"-"+sj+".json");if(!r3.ok)break;var C=await r3.json();if(C[n]){REV=REV||{};REV[n]=C[n];}}catch(x){break;}}}}
      var rv=REV&&REV[n];var head='<h2 style="margin-top:0">'+esc(e.n)+' | '+esc(e.t)+'</h2><p class="pm">'+esc(e.d)+' | '+esc(e.r)+' | '+esc(ERA[e.e]||"")+' | Volume '+e.v+': '+esc(VOL[e.v])+'</p>';
      var foot='<p class="note">Entry '+esc(e.n)+' keeps this number and this place. The text may be improved over time. Keep a copy of the version you first read.</p><p><button class="btn alt" id="close" type="button">Close</button></p>';
      if(rv){
        var kd=String(rv.kind||"poem").replace(/[^A-Za-z \-]/g,"").toUpperCase();
        var SECT=[["context","The world around it"],["worldview","How people thought"],["figures","Key people, places and sources"],["significance","Why it matters"],["study","For further study"]];
        var more="",spm="";SECT.forEach(function(s){if(rv[s[0]]){more+='<h3 class="evsec" style="margin:18px 0 4px;font-size:1rem;color:#d4af37">'+esc(s[1])+'</h3><p class="evdesc" style="margin:0">'+esc(rv[s[0]])+'</p>';spm+=" ... "+s[1]+". "+String(rv[s[0]]).trim();}});
        var sp=String(rv.event).trim()+spm+" ... ... "+String(rv.announce).trim()+" ... ... "+String(rv.piece).replace(/\s*\n\s*/g,", ").replace(/,\s*,/g,",").replace(/([.!?:]),\s*/g,"$1 ").trim();
        box.innerHTML=head+'<div data-readable data-speech="'+esc(sp).replace(/"/g,"&quot;")+'"><p class="evdesc" style="margin-bottom:0">'+esc(rv.event)+'</p>'+more
          +'<hr style="margin:30px 0 18px;border:0;border-top:2px solid #d4af37;opacity:.65">'
          +'<p aria-hidden="true" style="margin:0 0 4px;font-size:.95rem;font-weight:700;letter-spacing:.14em;color:#d4af37">'+esc(kd)+'</p>'
          +'<p class="evann" style="margin:0 0 22px;font-style:italic">'+esc(rv.announce)+'</p>'
          +'<pre class="poemtext" style="margin-top:0;white-space:pre-wrap;overflow-wrap:anywhere;font-family:Georgia,\'Times New Roman\',serif;font-size:1.12em;line-height:1.55">'+esc(rv.piece)+'</pre></div>'+foot;
      }else{
        var txt=await (await fetch("data/vol-"+e.v+".yaml")).text();
        var i=txt.indexOf('number: "'+n+'"');var j=txt.indexOf('\n  - number:',i+5);if(j<0)j=txt.length;
        var blk=txt.slice(i,j);
        var p=blk.indexOf("poem: |\n");var d=blk.indexOf("\n    description:");
        var poem=blk.slice(p+8,d).split("\n").map(function(l){return l.replace(/^      /,"");}).join("\n").trim();
        /* Same order as revised entries: description first, a clear break, then the poem. The poem text is unchanged. */
        box.innerHTML=head+'<div data-readable data-speech="'+esc(String(e.x).trim()+" ... ... Poem: "+e.t+". ... "+poem.replace(/\s*\n\s*/g,", ")).replace(/"/g,"&quot;")+'"><p class="evdesc" style="margin-bottom:0"><b>About this poem.</b> '+esc(e.x)+'</p>'
          +'<hr style="margin:30px 0 18px;border:0;border-top:2px solid #d4af37;opacity:.65">'
          +'<p aria-hidden="true" style="margin:0 0 4px;font-size:.95rem;font-weight:700;letter-spacing:.14em;color:#d4af37">POEM</p>'
          +'<pre class="poemtext" style="margin-top:0;white-space:pre-wrap;overflow-wrap:anywhere;font-family:Georgia,\'Times New Roman\',serif;font-size:1.12em;line-height:1.55">'+esc(poem)+'</pre></div>'+foot;
      }
      $("close").addEventListener("click",function(){box.hidden=true;history.replaceState(null,"","#");});
      box.scrollIntoView({behavior:"smooth",block:"start"});
    }catch(err){box.innerHTML='<p class="note">Could not open that poem: '+esc(err.message)+'. The raw files are on the <a href="https://github.com/Keywebco/nextxus-humancodex/tree/main/library/data">free download page</a>.</p>';}
  }

  /* ----- full-text search across every line of every poem. Free and unlimited: it runs in your browser from the files on this site,
   * so it keeps working with no server, no key and nobody tending it. (The old server gate is dormant in the ring-of-12-api repo.) ----- */
  async function inquire(q){
    var st=$("gate");st.textContent="Searching...";
    if(!SEARCH){try{var parts=await Promise.all([1,2,3,4,5,6].map(function(v){return jget("data/search-"+v+".json");}));SEARCH=[].concat.apply([],parts);if(SEARCH.length!==LIST.length){SEARCH=null;throw new Error("search index size");}}catch(e){st.textContent="The poem search could not load just now, so nothing was searched. Please check your connection and try again. The full YAML is free to download below.";$("list").innerHTML="";$("count").textContent="Search did not run.";return null;}}
    var terms=fold(q).split(/\s+/).filter(Boolean);
    var hits=[];for(var i=0;i<SEARCH.length;i++){var s=SEARCH[i],ok=true;for(var k=0;k<terms.length;k++){if(s.indexOf(terms[k])<0){ok=false;break;}}if(ok)hits.push(LIST[i]);}
    st.textContent="";
    return hits;
  }

  async function init(){
    try{LIST=await jget("data/list.json");try{var fx=await fetch("data/fixes.json");if(fx.ok){var FX=await fx.json();LIST.forEach(function(it){if(FX[it.n])for(var k in FX[it.n])it[k]=FX[it.n][k];});}}catch(x){}}catch(e){$("count").textContent="The library did not load.";$("list").innerHTML='<li class="note">The library list did not load, usually a slow or dropped connection. <button class="btn" type="button" id="retry">Tap here to try again</button> The raw YAML is still free to download below.</li>';var rb=$("retry");if(rb)rb.addEventListener("click",function(){location.reload();});return;}
    show(LIST);
    $("vol").addEventListener("change",filterBrowse);$("era").addEventListener("change",filterBrowse);
    $("q").addEventListener("input",filterBrowse);
    $("prev").addEventListener("click",function(){PAGE--;draw();window.scrollTo({top:$("list").offsetTop-80,behavior:"smooth"});});
    $("next").addEventListener("click",function(){PAGE++;draw();window.scrollTo({top:$("list").offsetTop-80,behavior:"smooth"});});
    $("list").addEventListener("click",function(ev){var a=ev.target.closest("a[data-n]");if(a){ev.preventDefault();var hn="#"+a.getAttribute("data-n");if(location.hash!==hn)history.pushState(null,"",hn);openPoem(a.getAttribute("data-n"));}});
    $("sform").addEventListener("submit",async function(ev){
      ev.preventDefault();var q=$("fq").value.trim();if(!q)return;
      var b=$("sgo");b.disabled=true;var hits=await inquire(q);b.disabled=false;
      if(hits){$("q").value="";$("vol").value="";$("era").value="";show(hits);$("count").textContent=hits.length+(hits.length===1?" entry contains":" entries contain")+" every word you typed, in the poem or its description.";window.scrollTo({top:$("list").offsetTop-80,behavior:"smooth"});}
    });
    var m=/^#(\d{4})$/.exec(location.hash);if(m)openPoem(m[1]);
  }
  window.addEventListener("hashchange",function(){var m=/^#(\d{4})$/.exec(location.hash);if(m)openPoem(m[1]);else if(!location.hash||location.hash==="#"){var pb=$("poem");if(pb)pb.hidden=true;}});
  window.GalacticLibrary={show:function(ns){var s={};ns.forEach(function(n){s[n]=1;});show(LIST.filter(function(e){return s[e.n];}));$("count").textContent=ns.length+" entries from Astris.";}};
  init();
})();
