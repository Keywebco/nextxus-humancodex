/* Reading controls: remembered on this device. Large print by default (34px base on every device, 2026-12-15), because the library is for everyone.
 * Everything on the page is sized in rem, so A+ and A- scale all text, including the Astris answers.
 * Themes: Dark (default) and High contrast. The Light option was removed on 2026-12-15 (house style is the dark nebula), so a saved "light" falls back to dark.
 * Saved settings moved from nx_read (before 2026-12-15: default 20px, steps of 2, 16-34px) to nx_read_v2. The old key is read once and mapped. */
(function(){
  var R=document.documentElement,K="nx_read_v2",OLD="nx_read",DEF=34,MIN=20,MAX=64,STEP=4;
  function read(k){try{var v=localStorage.getItem(k);return v?JSON.parse(v):null;}catch(e){return null;}}
  function set(o){try{localStorage.setItem(K,JSON.stringify(o));}catch(e){}}
  function migrate(){
    if(read(K))return;
    var old=read(OLD);if(!old||typeof old!=="object")return;
    var o={};
    if(typeof old.size==="number"&&isFinite(old.size)){
      /* old 20px default -> new 34px default; each old 2px step -> one new 4px step; clamped to 20-64 */
      var s=old.size===20?DEF:DEF+(old.size-20)*2;
      o.size=Math.max(MIN,Math.min(MAX,s));
    }
    if(old.theme==="high"||old.theme==="dark")o.theme=old.theme;
    else if(old.theme==="light")o.theme="dark";
    set(o);
  }
  function get(){var o=read(K);return o&&typeof o==="object"?o:{};}
  function apply(){var o=get();var th=o.theme==="high"?"high":"dark";
    R.style.fontSize=(o.size||DEF)+"px";R.setAttribute("data-theme",th);
    var s=document.getElementById("tsize");if(s)s.textContent="Text size "+(o.size||DEF);}
  function bump(d){var o=get();o.size=Math.max(MIN,Math.min(MAX,(o.size||DEF)+d));set(o);apply();}
  function theme(t){var o=get();o.theme=t;set(o);apply();}
  function on(id,fn){var e=document.getElementById(id);if(e)e.addEventListener("click",fn);}
  on("tup",function(){bump(STEP);});
  on("tdown",function(){bump(-STEP);});
  on("tdark",function(){theme("dark");});
  on("thigh",function(){theme("high");});
  on("tprint",function(){window.print();});
  migrate();
  apply();
})();
