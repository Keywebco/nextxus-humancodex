/* Reading controls: remembered on this device. Large print by default (34px base on every device, 2026-12-15), because the library is for everyone.
 * Everything on the page is sized in rem, so A+ and A- scale all text, including the Astris answers. */
(function(){
  var R=document.documentElement,K="nx_read_v2",DEF=34,MIN=20,MAX=64,STEP=4;
  function get(){try{return JSON.parse(localStorage.getItem(K)||"{}");}catch(e){return {};}}
  function set(o){try{localStorage.setItem(K,JSON.stringify(o));}catch(e){}}
  function apply(){var o=get();R.style.fontSize=(o.size||DEF)+"px";R.setAttribute("data-theme",o.theme||"dark");
    var s=document.getElementById("tsize");if(s)s.textContent="Text size "+(o.size||DEF);}
  function bump(d){var o=get();o.size=Math.max(MIN,Math.min(MAX,(o.size||DEF)+d));set(o);apply();}
  function theme(t){var o=get();o.theme=t;set(o);apply();}
  function on(id,fn){var e=document.getElementById(id);if(e)e.addEventListener("click",fn);}
  on("tup",function(){bump(STEP);});
  on("tdown",function(){bump(-STEP);});
  on("tdark",function(){theme("dark");});
  on("tlight",function(){theme("light");});
  on("thigh",function(){theme("high");});
  on("tprint",function(){window.print();});
  apply();
})();
