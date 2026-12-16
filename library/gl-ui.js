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
    var tt=(tb&&window.innerWidth>=760)?tb.getBoundingClientRect().bottom:0;
    var r=el.getBoundingClientRect(),m=10;
    if(r.bottom>bb-m)window.scrollBy({top:r.bottom-(bb-m),behavior:"instant"});
    else if(r.top<tt+m)window.scrollBy({top:r.top-(tt+m),behavior:"instant"});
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
    }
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
    if(byKey)setTimeout(function(){reveal(el);},0);
  });

  /* Reduced motion: no autoplay anywhere on this page, and the hero stays a still picture with a play button. */
})();
