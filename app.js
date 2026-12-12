(function(){"use strict";
function fmt(ms){var s=Math.ceil(Math.max(0,ms)/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60,p=function(n){return String(n).padStart(2,"0");};return(h?h+":":"")+p(m)+":"+p(x);}
function total(h,m,s){var n=[h,m,s].map(function(v){v=String(v).trim();return v===""?0:/^\d{1,3}$/.test(v)?+v:NaN;});var t=(n[0]*3600+n[1]*60+n[2])*1000;return t>0&&t<=360000000?t:null;}
if(typeof module!=="undefined"){module.exports={fmt:fmt,total:total};return;}
var $=function(i){return document.getElementById(i);},set=300000,left=set,end=0,tick=null,ctx=null,lock=null,T=document.title;
function beep(n){try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();ctx.resume();for(var i=0;i<n;i++){var o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.5;o.frequency.value=880;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.35,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.35);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.4);}}catch(e){}}
function awake(on){if(on&&navigator.wakeLock)navigator.wakeLock.request("screen").then(function(l){if(tick)lock=l;else l.release();},function(){});else if(!on&&lock){lock.release();lock=null;}}
function paint(){$("c").textContent=fmt(left);$("go").textContent=tick?"Pausar":left<set&&left>0?"Seguir":"Empezar";$("bar").style.width=Math.max(0,Math.min(100,left/set*100))+"%";document.title=tick?fmt(left)+" · Temporizador":T;}
function stop(){clearInterval(tick);tick=null;awake(false);}
function step(){left=end-Date.now();if(left<=0){left=0;stop();$("msg").textContent="Tiempo terminado";if($("snd").checked)beep(6);paint();document.title="Tiempo terminado";return;}paint();}
function load(ms){stop();set=left=ms;$("msg").textContent="";var s=ms/1000;$("h").value=Math.floor(s/3600);$("m").value=Math.floor(s%3600/60);$("s").value=s%60;paint();}
$("go").onclick=function(){$("msg").textContent="";if(tick){left=Math.max(0,end-Date.now());stop();paint();return;}if(left<=0)left=set;if($("snd").checked)beep(0);end=Date.now()+left;tick=setInterval(step,200);awake(true);paint();};
$("rs").onclick=function(){load(set);};
$("test").onclick=function(){beep(2);};
document.querySelectorAll("[data-m]").forEach(function(b){b.onclick=function(){load(+b.dataset.m*60000);};});
["h","m","s"].forEach(function(i){$(i).oninput=function(){var t=total($("h").value,$("m").value,$("s").value);if(t===null){$("msg").textContent="Escribe un tiempo mayor que cero.";return;}stop();set=left=t;$("msg").textContent="";paint();};});
document.addEventListener("visibilitychange",function(){if(!document.hidden&&tick){step();if(tick)awake(true);}});
load(set);
})();
