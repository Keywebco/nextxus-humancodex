/* Galactic Library page controls (2026-12-15): hero video, Hear about this library, Ask Astris, Back / Forward / Search, search bubble.
 * Voice itself lives in the shared assets/voice.js; Astris answers live in astris.js. No keys, no tracking, nothing is sent anywhere from here. */
(function(){
  "use strict";
  function $(id){return document.getElementById(id);}
  var reduce=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  function scrollTo(el,block){if(el)el.scrollIntoView({behavior:reduce?"auto":"smooth",block:block||"start"});}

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
    setTimeout(function(){var q=$("astq");if(q){try{q.focus({preventScroll:true});}catch(e){q.focus();}}},reduce?0:500);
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

  /* Reduced motion: no autoplay anywhere on this page, and the hero stays a still picture with a play button. */
})();
