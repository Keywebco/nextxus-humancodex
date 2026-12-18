/* Galactic Library page controls (2026-12-15): hero video, Hear about this library, Ask Astris, Back / Forward / Search, search bubble.
 * Voice itself lives in the shared assets/voice.js; Astris answers live in astris.js. No keys, no tracking, nothing is sent anywhere from here. */
(function(){
  "use strict";
  function $(id){return document.getElementById(id);}
  var reduce=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  function scrollTo(el,block){if(el)el.scrollIntoView({behavior:reduce?"auto":"smooth",block:block||"start"});}
  /* Keep a focused control clear of the fixed bottom voice bar (and of the sticky toolbar on wide screens). */
  function reveal(el){
    if(!el)return;
    var bar=document.querySelector(".nx-voicebar"),tb=document.querySelector(".gl-toolbar");
    var bb=bar?bar.getBoundingClientRect().top:window.innerHeight;
    var sticky=tb&&getComputedStyle(tb).position==="sticky";
    var tt=sticky?tb.getBoundingClientRect().bottom:0;
    var r=el.getBoundingClientRect(),m=10;
    var ow=(parseFloat(getComputedStyle(el).outlineWidth)||0)+Math.max(0,parseFloat(getComputedStyle(el).outlineOffset)||0);
    if(ow){r={top:r.top-ow,bottom:r.bottom+ow,height:r.height+2*ow};}
    if(r.top<tt+m)window.scrollBy({top:r.top-(tt+m),behavior:"instant"});
    else if(r.bottom>bb-m&&r.top-(r.bottom-(bb-m))>=tt+m-1)window.scrollBy({top:r.bottom-(bb-m),behavior:"instant"});
    else if(r.bottom>bb-m)window.scrollBy({top:r.top-(tt+m),behavior:"instant"});
  }

  /* The video leads the page: one big play button, then the YouTube player takes its place. It loads from YouTube only when pressed. */
  var vp=$("vplay");
  if(vp)vp.addEventListener("click",function(){
    var v=$("vid");v.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/HCFR7R6HHX4?autoplay=1&rel=0&playsinline=1" title="The Galactic Library video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    var h=document.querySelector(".gl-hero");if(h)h.classList.add("is-playing");
  });

  /* Hear about this library: a short spoken welcome in the browser's own voice. Press again to stop. */
  var INTRO="Welcome to the Galactic Library. It holds four thousand three hundred poems, one for each moment in the history of the world, from deep time to tomorrow. They are free to read, listen to, download and print. "+
    "To ask a question, press Ask Astris, then press Speak and say a place, a time or a thing. At the bottom of the screen, press Read this page and I will read the page to you a little at a time. Press it again to keep going.";
  var hb=$("glHear");
  if(hb){
    var lab=hb.textContent;
    if(!(window.NXVoice&&window.NXVoice.canSpeak)){hb.disabled=true;hb.textContent=lab+" (not in this browser)";}
    hb.addEventListener("click",function(){
      var NV=window.NXVoice;if(!NV)return;
      if(NV.speaking()){NV.stop();hb.textContent=lab;return;}
      if(NV.say(INTRO,function(){hb.textContent=lab;})){hb.textContent="\u23F9 Stop";}
    });
  }

  /* Ask Astris / Search: go to the ask box and put the cursor in it. */
  function goAsk(){
    var s=$("astris");scrollTo(s,"start");
    setTimeout(function(){var q=$("astq");if(q){try{q.focus({preventScroll:true});}catch(e){q.focus();}reveal(q);}},reduce?0:500);
    hideBubble(true);
  }
  ["glAsk","glSearch","glBubbleGo"].forEach(function(id){var e=$(id);if(e)e.addEventListener("click",function(ev){ev.preventDefault();goAsk();});});
  var sd=$("glScroll");if(sd)sd.addEventListener("click",function(ev){ev.preventDefault();scrollTo($("start"),"start");});

  /* Back and Forward use the browser history, so opening a poem and going back works. */
  var bk=$("glBack"),fw=$("glFwd");
  if(bk)bk.addEventListener("click",function(){history.back();});
  if(fw)fw.addEventListener("click",function(){history.forward();});

  /* Search bubble: pops up a moment after the page opens, once per visit. */
  var bub=$("glBubble");
  function hideBubble(remember){if(bub)bub.hidden=true;if(remember){try{sessionStorage.setItem("gl_bubble","1");}catch(e){}}}
  if(bub){
    var seen=false;try{seen=sessionStorage.getItem("gl_bubble")==="1";}catch(e){}
    function aimTail(){ /* put the tail under the middle of the Search button */
      var sb=$("glSearch");if(!sb)return;
      var sr=sb.getBoundingClientRect(),br=bub.getBoundingClientRect();
      var want=sr.left+sr.width/2;
      if(window.innerWidth>=760){ /* desktop: slide the bubble left so it sits centred under Search */
        bub.style.marginRight="0px";
        var b0=bub.getBoundingClientRect();
        bub.style.marginRight=Math.max(0,Math.round((b0.left+b0.width/2)-want))+"px";
        br=bub.getBoundingClientRect();
      } else bub.style.marginRight="";
      bub.style.setProperty("--gl-tail",Math.max(10,Math.min(Math.round(br.width-32),Math.round(br.right-want-11)))+"px");
    }
    if(!seen)setTimeout(function(){bub.hidden=false;aimTail();setTimeout(function(){hideBubble(true);},10000);},3000);
    window.addEventListener("resize",function(){if(!bub.hidden)aimTail();});
    var x=$("glBubbleX");if(x)x.addEventListener("click",function(){hideBubble(true);});
  }

  /* Bottom voice bar: keep it at the end of <body> so "Read this page" and Stop come after the page content (including the Ask box) in keyboard
   * and screen-reader order, while CSS keeps it fixed at the bottom of the screen. */
  function placeBar(){var bar=document.querySelector(".nx-voicebar");if(bar&&bar.parentNode===document.body&&bar!==document.body.lastElementChild)document.body.appendChild(bar);
    else if(bar&&bar.parentNode!==document.body)document.body.appendChild(bar);}
  /* Measure the bar and the top bars, and publish their heights as CSS variables, so padding and scroll padding always match the real bar. */
  var root=document.documentElement;
  function measure(){
    var bar=document.querySelector(".nx-voicebar"),hd=document.querySelector("header.site"),tb=document.querySelector(".gl-toolbar");
    if(bar){var h=Math.ceil(bar.getBoundingClientRect().height);if(h>0)root.style.setProperty("--gl-bar-h",h+"px");}
    var top=(hd?hd.getBoundingClientRect().height:0)+(tb?tb.getBoundingClientRect().height:0);
    if(top>0)root.style.setProperty("--gl-top-h",Math.ceil(top)+"px");
  }
  function watchBar(){
    placeBar();measure();
    if(window.ResizeObserver){var ro=new ResizeObserver(measure);var bar=document.querySelector(".nx-voicebar");if(bar)ro.observe(bar);
      var hd=document.querySelector("header.site"),tb=document.querySelector(".gl-toolbar");if(hd)ro.observe(hd);if(tb)ro.observe(tb);}
    window.addEventListener("resize",measure);
    /* Large text: the bar keeps one row by using short labels (the full name stays as the accessible name). */
    barLabels();
  }
  function barLabels(){
    var big=parseFloat(getComputedStyle(root).fontSize)>=46;
    var rp=document.querySelector(".nx-voicebar .nx-readpage");
    if(rp){var t=rp.textContent;
      if(big&&/Read this page/.test(t)){rp.setAttribute("data-full",t);rp.textContent=t.replace("Read this page","Read");}
      else if(!big&&rp.getAttribute("data-full")&&/^\S*\s*Read$/.test(t.trim())){rp.textContent=rp.getAttribute("data-full");}
      /* Accessible name is always the full wording, even when the visible label is shortened to "Read". */
      var full=rp.getAttribute("data-full")||rp.textContent;
      var name=full.replace(/^[^A-Za-z]+/,"").trim();
      if(/^Read$/i.test(name))name="Read this page";
      rp.setAttribute("aria-label",name||"Read this page");
    }
    var sb=document.querySelector(".nx-voicebar .nx-stop");if(sb)sb.setAttribute("aria-label","Stop reading");
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",watchBar);else watchBar();
  window.addEventListener("load",watchBar);
  /* Re-check labels when A+ / A- change the root size, and keep the label short after the button text changes (Read this page <-> Keep reading). */
  if(window.MutationObserver){
    new MutationObserver(function(){barLabels();measure();}).observe(root,{attributes:true,attributeFilter:["style"]});
    var startObs=function(){var rp=document.querySelector(".nx-voicebar .nx-readpage");if(rp)new MutationObserver(function(){barLabels();}).observe(rp,{childList:true,characterData:true,subtree:true});};
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",startObs);else startObs();
  }
  /* Phone portrait: tell CSS when the search bubble is open, and how tall it is, so the video stage can shrink by the same amount. */
  if(bub&&window.MutationObserver){
    var bubState=function(){var open=!bub.hidden;document.body.classList.toggle("gl-bub-open",open);
      if(open){var h=Math.ceil(bub.getBoundingClientRect().height+30);if(h>30)root.style.setProperty("--gl-bub-h",h+"px");}measure();};
    new MutationObserver(bubState).observe(bub,{attributes:true,attributeFilter:["hidden"]});
    bubState();
  }

  /* Keyboard: when Tab moves focus to something hidden behind the bottom bar, bring it into view. */
  document.addEventListener("focusin",function(ev){
    var el=ev.target;if(!el||!el.getBoundingClientRect)return;
    if(el.closest&&el.closest(".nx-voicebar"))return;
    var byKey=true;try{byKey=el.matches(":focus-visible");}catch(e){}
    /* Follow-up: reveal again shortly after, in case the browser's own focus scroll or a late layout pass
     * (fonts, images, the measured layout) moves the focused element back under the bottom bar. */
    if(byKey){setTimeout(function(){reveal(el);},0);setTimeout(function(){if(document.activeElement===el)reveal(el);},160);}
  });

  /* ===== Round 3: one measured layout rule ===== */
  var hero=document.querySelector(".gl-hero"),stage=document.querySelector(".gl-stage"),hbox=document.querySelector(".gl-hero-box");
  var LAYOUTS=["gl-lay-over","gl-lay-side","gl-lay-stack"];
  var laying=false,layoutPending=false;
  function setLayout(name){LAYOUTS.forEach(function(c){document.body.classList.toggle(c,c===name);});}
  function rect(e){return e.getBoundingClientRect();}
  function clearOfBars(el,topB,barT){var r=rect(el);if(!r.height)return true;return r.top>=topB-1&&r.bottom<=barT+1;}
  function overlap(a,b){return !(a.right<=b.left||a.left>=b.right||a.bottom<=b.top||a.top>=b.bottom);}
  function setStage(h){root.style.setProperty("--gl-stage-h",Math.round(h)+"px");}
  function fitToolbar(){
    var tb=document.querySelector(".gl-toolbar");if(!tb)return;
    document.body.classList.remove("gl-tb-icons","gl-tb-wrap");
    if(document.body.classList.contains("gl-chrome-tight")){document.body.classList.add("gl-tb-icons");return;}
    if(tb.scrollWidth>tb.clientWidth+1)document.body.classList.add("gl-tb-wrap");
    if(tb.scrollWidth>tb.clientWidth+1)document.body.classList.add("gl-tb-icons");
  }
  function topBars(){
    var hd=document.querySelector("header.site"),tb=document.querySelector(".gl-toolbar");
    return {hd:hd,tb:tb,bottom:(tb?rect(tb).bottom:0)+window.scrollY,h:(hd?rect(hd).height:0)+(tb?rect(tb).height:0)};
  }
  var brow=document.querySelector(".gl-bubble-row"),browHome=brow?brow.parentNode:null,browNext=brow?brow.nextSibling:null;
  function placeBubble(below){
    if(!brow)return;
    if(below){if(brow.previousSibling!==stage)stage.parentNode.insertBefore(brow,stage.nextSibling);}
    else if(brow.parentNode!==browHome){browHome.insertBefore(brow,browNext);}
  }
  function layout(){
    if(!hero||!stage||!hbox||laying)return;
    laying=true;
    var sy=window.scrollY;
    try{
      if(sy)window.scrollTo(0,0);
      var bar=document.querySelector(".nx-voicebar");
      document.body.classList.remove("gl-chrome-tight","gl-play-small");
      root.style.removeProperty("--gl-stack-push");root.style.removeProperty("--gl-after-push");
      fitToolbar();
      var vh=window.innerHeight,vw=document.documentElement.clientWidth;
      var barH=bar?rect(bar).height:0;
      if(barH>0)root.style.setProperty("--gl-bar-h",Math.ceil(barH)+"px");
      var barT=vh-barH;
      var T=topBars();
      /* Compact chrome: when the header and toolbar would reach into the bottom bar at rest (huge text on a short screen),
       * put the brand and Menu on one row and make the toolbar icon-only on one row. aria-labels keep the button names. */
      if(T.bottom>barT-8||barT-T.bottom<84){
        document.body.classList.add("gl-chrome-tight");
        fitToolbar();
        T=topBars();
        var tb=T.tb;
        if(tb&&tb.scrollWidth>tb.clientWidth+1){document.body.classList.add("gl-tb-wrap");}
        if(tb&&tb.scrollWidth>tb.clientWidth+1){document.body.classList.add("gl-tb-icons");}
      }
      var topB=T.bottom;
      root.style.setProperty("--gl-top-h",Math.ceil(T.h)+"px");
      var avail=barT-topB-6;
      var minH=Math.max(96,Math.min(180,0.45*vh));
      var big=parseFloat(getComputedStyle(root).fontSize)>=46;
      var floorH=big?Math.min(minH,Math.max(48,avail)):minH;
      var natural=Math.min(vw*0.5625,vh*0.5);
      var playing=hero.classList.contains("is-playing");
      var play=document.querySelector(".gl-playicon");
      var bubOpen=bub&&!bub.hidden;
      var chosen=null;
      /* over */
      setLayout("gl-lay-over");
      setStage(Math.max(floorH,Math.min(natural,avail)));
      var st=rect(stage);
      var okOver=avail>=floorH&&clearOfBars(hbox,topB,barT)&&st.top>=topB-1&&st.bottom<=barT+1;
      if(okOver&&play&&!playing){var pr=rect(play);if(overlap(rect(hbox),pr))okOver=false;
        var cx=st.left+st.width/2,cy=st.top+st.height/2,hb=rect(hbox);
        if(cx>=hb.left&&cx<=hb.right&&cy>=hb.top&&cy<=hb.bottom)okOver=false;}
      if(okOver&&bubOpen){var bb=rect(bub);if(overlap(bb,rect(hbox))||(play&&!playing&&overlap(bb,rect(play))))okOver=false;}
      if(okOver)chosen="gl-lay-over";
      /* side */
      if(!chosen&&vw>vh){
        setLayout("gl-lay-side");
        setStage(Math.max(floorH,avail));
        var okSide=avail>=floorH&&clearOfBars(hbox,topB,barT)&&rect(stage).top>=topB-1&&rect(stage).bottom<=barT+1;
        if(okSide&&bubOpen){var bb2=rect(bub);if(overlap(bb2,rect(hbox))||(play&&!playing&&overlap(bb2,rect(play))))okSide=false;}
        if(okSide)chosen="gl-lay-side";
      }
      /* stack */
      if(!chosen){
        setLayout("gl-lay-stack");
        var tH=rect(hbox).height+14;
        var want=Math.max(floorH,Math.min(natural,avail-tH));
        if(avail<floorH)want=Math.max(48,avail);
        setStage(want);
        chosen="gl-lay-stack";
      }
      setLayout(chosen);
      document.body.setAttribute("data-gl-layout",chosen.replace("gl-lay-",""));
      /* Rest-position pass: nothing that follows the video may rest partly under the bottom bar. If an element would, push it
       * (and everything after it) down so it starts below the bar, off screen; scrolling then brings it fully into view. */
      var pushIf=function(el,varName){
        if(!el)return;
        var r=rect(el);if(!r.height)return;
        if(r.top<barT-1&&r.bottom>barT+1||(r.top>=barT-1&&r.top<vh-1)){
          var cur=parseFloat(getComputedStyle(root).getPropertyValue(varName))||0;
          root.style.setProperty(varName,Math.round(cur+(vh-r.top)+8)+"px");
        }
      };
      /* Round 4: the video is exempt from the rest-position push. On load it must stay visible between the top bars and the
       * bottom bar, with its play button. Space comes from compacting the top bars and shrinking the video, never from pushing it down. */
      root.style.removeProperty("--gl-stage-push");
      var need=big?Math.min(120,minH):Math.max(Math.min(120,minH),minH);
      var roomNow=function(){var t=rect(stage).top;return barT-t;};
      if(!document.body.classList.contains("gl-chrome-tight")||document.body.classList.contains("gl-tb-wrap")){
        if(roomNow()<need-0.5||document.body.classList.contains("gl-tb-wrap")){
          document.body.classList.add("gl-chrome-tight");document.body.classList.remove("gl-tb-wrap");fitToolbar();
          document.body.classList.remove("gl-tb-wrap");
          T=topBars();topB=T.bottom;root.style.setProperty("--gl-top-h",Math.ceil(T.h)+"px");
          avail=barT-topB-6;
        }
      }
      /* Fit the video into the space between its top and the bottom bar: shrink it if it runs under the bar, grow it (up to
       * the minimum) if the earlier sizing left it short, never below the 120px floor while the space allows it. */
      (function(){
        var stb=rect(stage);if(stb.top>=barT)return;
        var room=barT-stb.top,h=stb.height,target=h;
        if(h>room)target=room;
        if(target<need&&room>=need)target=need;
        if(Math.abs(target-h)>0.5&&target>=40)setStage(target);
      })();
      /* Follow-up: in the stack layout the "Play the video" label sits at the bottom of the video. If that puts it
       * across the middle of the play circle (huge text, big circle), hide the label; the button keeps its aria-label. */
      document.body.classList.remove("gl-label-hide");
      if(chosen==="gl-lay-stack"&&play&&!playing){
        var lab=document.querySelector(".gl-playlabel");
        if(lab&&rect(lab).height){var lr=rect(lab),ir=rect(play);var mid=(ir.top+ir.bottom)/2;
          if(lr.top<mid+ir.height*0.15&&lr.bottom>ir.top)document.body.classList.add("gl-label-hide");}
      }
      if(chosen==="gl-lay-stack")pushIf(hbox,"--gl-stack-push");
      root.style.removeProperty("--gl-bubrow-push");
      if(document.body.classList.contains("gl-bub-below")&&brow)pushIf(brow,"--gl-bubrow-push");
      var after=[document.querySelector(".gl-actions"),document.getElementById("glHear")].filter(Boolean);
      var first=after[0]||null;
      if(first){var fr=rect(first);var acts=document.querySelector(".gl-actions");
        if(acts){first=acts;}
        pushIf(first,"--gl-after-push");}
      document.body.classList.remove("gl-play-left","gl-bub-compact"); /* gl-bub-below is sticky: once the bubble moved below the video it stays there until dismissed, so the layout cannot oscillate */
      if(bub&&bub.hidden){document.body.classList.remove("gl-bub-below");placeBubble(false);}
      if(bubOpen&&!playing){
        var hits=function(){var bb=rect(bub);return (play&&overlap(bb,rect(play)))||overlap(bb,rect(stage))&&(function(){var st2=rect(stage);return bb.left<=st2.left+st2.width/2&&bb.right>=st2.left+st2.width/2&&bb.top<=st2.top+st2.height/2&&bb.bottom>=st2.top+st2.height/2;})();};
        if(hits()){document.body.classList.add("gl-play-left");}
        if(hits()){document.body.classList.remove("gl-play-left");document.body.classList.add("gl-bub-compact");}
        if(hits()){document.body.classList.add("gl-play-left");}
        if(hits()||rect(bub).bottom>barT+1){document.body.classList.remove("gl-play-left");document.body.classList.add("gl-bub-below");placeBubble(true);scheduleLayout();}
      }
      /* play button bigger than the free band: shrink it so it can be seen whole between the toolbar and the bar */
      if(play&&!playing){var band=barT-topB;var ph=rect(play).height;if(ph>Math.min(band,rect(stage).height)-4&&Math.min(band,rect(stage).height)>40)document.body.classList.add("gl-play-small");}
    }finally{window.scrollTo(0,sy);laying=false;}
  }
  function scheduleLayout(){if(layoutPending)return;layoutPending=true;requestAnimationFrame(function(){layoutPending=false;layout();});}
  scheduleLayout();
  window.addEventListener("load",scheduleLayout);
  window.addEventListener("resize",scheduleLayout);
  if(window.ResizeObserver){var ro2=new ResizeObserver(scheduleLayout);[document.querySelector("header.site"),document.querySelector(".gl-toolbar"),hbox,document.querySelector(".nx-voicebar")].forEach(function(e){if(e)ro2.observe(e);});}
  if(window.MutationObserver){
    new MutationObserver(scheduleLayout).observe(root,{attributes:true,attributeFilter:["style"]});
    if(bub)new MutationObserver(scheduleLayout).observe(bub,{attributes:true,attributeFilter:["hidden"]});
    if(hero)new MutationObserver(scheduleLayout).observe(hero,{attributes:true,attributeFilter:["class"]});
  }

  /* Reduced motion: no autoplay anywhere on this page, and the hero stays a still picture with a play button. */
})();
