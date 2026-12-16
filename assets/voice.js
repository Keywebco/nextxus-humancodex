/* HumanCodex voice layer. Free, no key, no server: uses the browser's own speech tools.
 *  - Speak button beside every text box marked data-voice: press it and the cursor jumps into the box and listening starts.
 *  - Listen / Read aloud buttons: hear any result or page section.
 *  - "Read answers aloud automatically" switch, remembered on this device.
 *  - Pages that set <body data-nx-progressive> get a "Read this page" button that reads a little at a time and keeps going
 *    further down each time it is pressed, plus a Stop button (Galactic Library, 2026-12-15).
 * Honest limits: speech-to-text works in Chrome, Edge and Safari; Firefox does not offer it. Text-to-speech works in
 * all major browsers. Voices differ by device. If a browser cannot do something, the button says so instead of failing. */
(function(){
  "use strict";
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  var synth=window.speechSynthesis;
  var PROG=!!(document.body&&document.body.hasAttribute("data-nx-progressive"));
  var AUTO=PROG?"nx_voice_auto_gl":"nx_voice_auto";
  window.__nxTok=window.__nxTok||0;
  function auto(){try{var v=localStorage.getItem(AUTO);return PROG?v!=="0":v==="1";}catch(e){return PROG;}}
  function setAuto(v){try{localStorage.setItem(AUTO,v?"1":"0");}catch(e){}}
  function speaking(){return !!(synth&&synth.speaking)||!!window.__nxActive;}
  /* say(text, done): done runs only when the text finished on its own (not when stopped or replaced). */
  function say(text,done){
    if(!synth||!text)return false;
    try{
      var tok=++window.__nxTok;clearTimeout(window.__nxT);synth.cancel();window.__nxActive=true;
      var parts=String(text).split(/\s*\.\.\. \.\.\.\s*/).map(function(p){return p.replace(/\s+/g," ").trim();}).filter(Boolean);
      if(parts.length<2)parts=[String(text).replace(/\s+/g," ").trim()];
      var qi=0;var total=parts.length;
      (function next(){
        if(tok!==window.__nxTok)return;
        if(qi>=total){window.__nxActive=false;if(done){try{done();}catch(e){}}return;}
        var seg=parts[qi++].slice(0,3500);var u=new SpeechSynthesisUtterance(seg);u.rate=0.95;u.lang=document.documentElement.lang||"en";
        u.onend=function(){if(tok!==window.__nxTok)return;if(qi<total){window.__nxT=setTimeout(next,2000);}else{next();}};
        u.onerror=function(){if(tok!==window.__nxTok)return;window.__nxActive=false;};
        synth.speak(u);
      })();
      return true;
    }catch(e){window.__nxActive=false;return false;}
  }
  function stop(){try{window.__nxTok++;window.__nxActive=false;clearTimeout(window.__nxT);if(synth)synth.cancel();}catch(e){}}
  function status(msg){var el=document.getElementById("nx-voice-status");if(el)el.textContent=msg;}

  /* What the visitor last said into which box, so answers to spoken questions can be read aloud automatically. */
  var lastVoice={input:null,text:"",at:0};
  function voiceAsked(input,q){return !!(lastVoice.input&&lastVoice.input===input&&lastVoice.text===String(q||"").trim()&&Date.now()-lastVoice.at<120000);}

  function micFor(input){
    var b=document.createElement("button");b.type="button";b.className="btn alt nx-mic";b.setAttribute("aria-label","Speak instead of typing");b.textContent="\uD83C\uDF99 Speak";
    if(!SR){b.disabled=true;b.textContent="\uD83C\uDF99 Speak (not in this browser)";b.title="Speech input works in Chrome, Edge and Safari.";return b;}
    var rec=null,on=false,heard=false,prevMode=null;
    function done(){on=false;b.textContent="\uD83C\uDF99 Speak";if(prevMode===null)input.removeAttribute("inputmode");else input.setAttribute("inputmode",prevMode);}
    b.addEventListener("click",function(){
      if(on&&rec){rec.stop();return;}
      stop();                                   /* do not let the page talk over the microphone */
      /* Put the cursor in the box first, so the visitor never has to tap it. inputmode=none keeps the phone keyboard from covering the page while listening. */
      prevMode=input.getAttribute("inputmode");input.setAttribute("inputmode","none");
      try{input.focus();}catch(e){}
      try{input.scrollIntoView({block:"center"});}catch(e){}
      heard=false;
      rec=new SR();rec.lang=document.documentElement.lang||"en-US";rec.interimResults=true;rec.maxAlternatives=1;
      rec.onstart=function(){on=true;b.textContent="\u23F9 Stop listening";status("Listening. Speak now.");try{document.dispatchEvent(new CustomEvent("nx:listen-start",{detail:{input:input}}));}catch(e){}};
      rec.onresult=function(e){var s="";for(var i=0;i<e.results.length;i++)s+=e.results[i][0].transcript;input.value=s;heard=true;};
      rec.onerror=function(e){done();status(e.error==="not-allowed"?"Microphone permission was blocked. Allow it in your browser, then try again.":"Voice input stopped: "+e.error+".");};
      rec.onend=function(){done();status("Done listening. You can edit the text, then press the button.");
        if(heard&&input.value.trim()){lastVoice={input:input,text:input.value.trim(),at:Date.now()};}
        if(input.getAttribute("data-voice")==="submit"&&input.value.trim()&&input.form){input.form.dispatchEvent(new Event("submit",{cancelable:true,bubbles:true}));}
        try{input.focus();}catch(e){}};
      try{rec.start();}catch(err){done();status("Could not start the microphone: "+err.message);}
    });
    return b;
  }

  function readBtn(getText,label,cls){
    var lab=label||(PROG?"\uD83D\uDD0A Listen":"\uD83D\uDD0A Read aloud");
    var b=document.createElement("button");b.type="button";b.className="btn alt nx-read"+(cls?" "+cls:"");b.textContent=lab;
    if(!synth){b.disabled=true;b.textContent=lab+" (not in this browser)";return b;}
    b.addEventListener("click",function(){
      if(speaking()){stop();b.textContent=lab;return;}
      var t=typeof getText==="function"?getText():getText;
      if(say(t)){b.textContent="\u23F9 Stop";var u=setInterval(function(){if(!speaking()){clearInterval(u);b.textContent=lab;}},400);}
    });
    return b;
  }

  /* ---- progressive "Read this page": a little at a time, further down each press ---- */
  var prog={next:null,reading:false,extra:0,btn:null,cur:null};
  var SKIP="header.site,footer,nav,form,button,select,input,textarea,.nx-voicebar,.gl-toolbar,.gl-bubble,.skip,[data-noread],[hidden],script,style";
  function chunks(){
    var out=[];
    document.body.querySelectorAll("h1,h2,h3,p,li,pre").forEach(function(n){
      if(n.closest(SKIP))return;
      if(n.parentElement&&n.parentElement.closest("p,li,pre,h1,h2,h3"))return;
      if(!n.getClientRects().length)return;
      var t=(n.innerText||n.textContent||"").replace(/\s+/g," ").trim();
      if(t.length<2)return;
      out.push({el:n,text:t});
    });
    return out;
  }
  function setReadLabel(txt){if(prog.btn)prog.btn.textContent=txt;}
  function clearMark(){if(prog.cur){prog.cur.classList.remove("nx-reading");prog.cur=null;}}
  function readMore(){
    if(!synth){status("This browser cannot read aloud.");return;}
    if(prog.reading){prog.extra+=1;status("Will keep reading a bit further.");return;}
    var cs=chunks();if(!cs.length)return;
    var i=0;
    if(prog.next){for(;i<cs.length;i++){var pos=prog.next.compareDocumentPosition(cs[i].el);if(cs[i].el===prog.next||(pos&Node.DOCUMENT_POSITION_FOLLOWING))break;}}
    else{for(;i<cs.length;i++){if(cs[i].el.getBoundingClientRect().bottom>100)break;}}
    if(i>=cs.length)i=0;
    prog.reading=true;prog.extra=0;
    var budget=1100,len=0,end=i;
    function extendEnd(){while(end<cs.length&&len<budget){len+=cs[end].text.length;end++;}}
    extendEnd();
    (function go(k){
      if(!prog.reading)return;
      if(k>=end){
        if(prog.extra>0&&end<cs.length){prog.extra--;len=0;extendEnd();if(k<end){go(k);return;}}
        prog.reading=false;clearMark();prog.next=k<cs.length?cs[k].el:null;
        setReadLabel(prog.next?"\uD83D\uDD0A Keep reading \u2193":"\uD83D\uDD0A Read this page");
        status(prog.next?"Press Keep reading to hear more.":"That is the end of the page.");return;
      }
      var c=cs[k];clearMark();prog.cur=c.el;prog.next=c.el;c.el.classList.add("nx-reading");
      try{c.el.scrollIntoView({block:"center",behavior:window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});}catch(e){}
      status("Reading\u2026");setReadLabel("\uD83D\uDD0A Keep reading \u2193");
      if(!say(c.text,function(){go(k+1);})){prog.reading=false;}
    })(i);
  }
  function stopReading(){prog.reading=false;stop();clearMark();setReadLabel(prog.next?"\uD83D\uDD0A Keep reading \u2193":"\uD83D\uDD0A Read this page");status("Stopped.");}

  function init(){
    var bar=document.createElement("div");bar.className="nx-voicebar";bar.setAttribute("role","region");bar.setAttribute("aria-label","Voice controls");
    var label=document.createElement("label");label.className="nx-autolabel";label.style.cssText="display:inline-flex;gap:8px;align-items:center";
    var cb=document.createElement("input");cb.type="checkbox";cb.checked=auto();cb.addEventListener("change",function(){setAuto(cb.checked);if(!cb.checked)stop();});
    label.appendChild(cb);label.appendChild(document.createTextNode(PROG?" Read stories aloud when I open them":" Read answers aloud automatically"));
    if(PROG){
      var rb=document.createElement("button");rb.type="button";rb.className="btn nx-read nx-readpage";rb.textContent="\uD83D\uDD0A Read this page";prog.btn=rb;
      if(!synth){rb.disabled=true;rb.textContent="\uD83D\uDD0A Read this page (not in this browser)";}
      rb.addEventListener("click",readMore);
      var sb=document.createElement("button");sb.type="button";sb.className="btn alt nx-stop";sb.textContent="\u23F9 Stop";sb.addEventListener("click",stopReading);
      bar.appendChild(rb);bar.appendChild(sb);
    }else{
      bar.appendChild(readBtn(function(){var m=document.getElementById("main")||document.body;return m.innerText||m.textContent||"";},"\uD83D\uDD0A Read this page"));
    }
    var slot=PROG?document.getElementById("nx-auto-slot"):null;
    if(slot)slot.appendChild(label);else bar.appendChild(label);
    var st=document.createElement("span");st.id="nx-voice-status";st.setAttribute("role","status");st.setAttribute("aria-live","polite");st.className="note";st.style.margin="0 0 0 8px";bar.appendChild(st);
    var main=document.getElementById("main");if(main)main.insertBefore(bar,main.firstChild);
    document.querySelectorAll("input[data-voice]").forEach(function(inp){var m=micFor(inp);inp.parentNode.insertBefore(m,inp.nextSibling);});
    var seen=new WeakSet();
    function decorate(root){
      root.querySelectorAll("[data-readable]").forEach(function(el){
        if(seen.has(el))return;seen.add(el);
        var holder=document.createElement("div");holder.style.margin="6px 0";holder.setAttribute("data-noread","");holder.appendChild(readBtn(function(){return (el.getAttribute("data-speech")||el.innerText||el.textContent||"").replace(/Read aloud|Stop reading/g,"");}));
        el.parentNode.insertBefore(holder,el);
      });
    }
    var mo=new MutationObserver(function(){decorate(document);
      if(auto()){var el=document.querySelector("[data-readable]");if(el&&!el.__spoken){el.__spoken=1;prog.reading=false;clearMark();say(el.getAttribute("data-speech")||el.innerText||el.textContent);}}});
    mo.observe(document.body,{childList:true,subtree:true});decorate(document);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
  window.NXVoice={say:say,stop:stop,speaking:speaking,canListen:!!SR,canSpeak:!!synth,voiceAsked:voiceAsked,
    listenButton:function(getText,label,cls){return readBtn(getText,label,cls);}};
})();
