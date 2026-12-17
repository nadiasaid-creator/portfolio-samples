window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script1 = function()
{
  if(!window.LW_AWAY_ON){ window.LW_AWAY_ON=1; document.addEventListener('visibilitychange', function(){ try{ var h=document.hidden; if(h){ if(!window.LW_PAUSE) window.LW_PAUSE=Date.now(); } else if(window.LW_PAUSE){ window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0; } GetPlayer().SetVar('LW_Away', h); }catch(e){} }); }
}

window.Script2 = function()
{
  (function(){ if (document.getElementById('lw-cc')) return; var s = document.createElement('style'); s.id = 'lw-cc'; s.textContent = '.caption-container .caption{bottom:11.5% !important}'; document.head.appendChild(s); })();
}

window.Script3 = function()
{
  var X0=336, W=1119, TW=25.5, me=(window.LW_LOOP=(window.LW_LOOP||0)+1);
update(function(){ if(me!==window.LW_LOOP) return; try{ var now=window.LW_PAUSE||Date.now(), du=window.LW_DUR||5000,
f=Math.max(0,Math.min(1,(now-(window.LW_T0||now))/du));
object('64Ytq1cY5Ax').x = X0 + f*W - TW/2; object('656KI9JcaRL').x = X0 + f*W; }catch(e){} });
}

window.Script4 = function()
{
  window.LW_DUR=8045; window.LW_T0=Date.now(); window.LW_PAUSE=0;
}

window.Script5 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6fWnTzryqGK').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script6 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6fWnTzryqGK').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script7 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script8 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('60vlqbvR9sy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script9 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('60vlqbvR9sy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script10 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script11 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6NTiVkBTYHi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script12 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6NTiVkBTYHi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script13 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5avB0v1JfAy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script14 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5avB0v1JfAy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script15 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script16 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CGRHFQZI3V').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script17 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CGRHFQZI3V').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script18 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6WNgLn4dbvG').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script19 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6WNgLn4dbvG').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script20 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script21 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5XnqICzyj2R').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script22 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5XnqICzyj2R').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script23 = function()
{
  window.LW_PAUSE=Date.now();
}

window.Script24 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CnE6yZ0jBd').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script25 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CnE6yZ0jBd').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script26 = function()
{
  window.LW_T0=Date.now(); window.LW_PAUSE=0;
}

window.Script27 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5wzetY8BFVv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script28 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5wzetY8BFVv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script29 = function()
{
  try{ var m=GetPlayer().GetVar('LW_Muted'), a=DS.appState; if(m){ if(a.currentVolume()>0) window.LW_VOL=a.currentVolume(); a.setVolume(0); } else { a.setVolume(window.LW_VOL||0.8); } }catch(e){}
}

window.Script30 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5mzyaU9BPUi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script31 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5mzyaU9BPUi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script32 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5WKvkt9xr9r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script33 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5WKvkt9xr9r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script34 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sM3qYNbp3q').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script35 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sM3qYNbp3q').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script36 = function()
{
  try{ var m=GetPlayer().GetVar('LW_Muted'), a=DS.appState; if(m){ if(a.currentVolume()>0) window.LW_VOL=a.currentVolume(); a.setVolume(0); } else { a.setVolume(window.LW_VOL||0.8); } }catch(e){}
}

window.Script37 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script38 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5xjS6mJJ0Ye').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script39 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5xjS6mJJ0Ye').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script40 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6PLLXIBjCer').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script41 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6PLLXIBjCer').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script42 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script43 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6L9rS6hvO7r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script44 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6L9rS6hvO7r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script45 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CdFS2SGeDZ').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script46 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CdFS2SGeDZ').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script47 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5VmSZw9WFv0').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script48 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5VmSZw9WFv0').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script49 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5uQX4SaDbEm').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script50 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5uQX4SaDbEm').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script51 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6l2ZhtQqtbp').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script52 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6l2ZhtQqtbp').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script53 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('61OE1YQ8OaN').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script54 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('61OE1YQ8OaN').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script55 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sSfqy3FN10').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script56 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sSfqy3FN10').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script57 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5o3Il2ZnEgc').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script58 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5o3Il2ZnEgc').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script59 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script60 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5yC611an8uv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script61 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5yC611an8uv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script62 = function()
{
  if(!window.LW_AWAY_ON){ window.LW_AWAY_ON=1; document.addEventListener('visibilitychange', function(){ try{ var h=document.hidden; if(h){ if(!window.LW_PAUSE) window.LW_PAUSE=Date.now(); } else if(window.LW_PAUSE){ window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0; } GetPlayer().SetVar('LW_Away', h); }catch(e){} }); }
}

window.Script63 = function()
{
  (function(){ if (document.getElementById('lw-cc')) return; var s = document.createElement('style'); s.id = 'lw-cc'; s.textContent = '.caption-container .caption{bottom:11.5% !important}'; document.head.appendChild(s); })();
}

window.Script64 = function()
{
  var X0=336, W=1119, TW=25.5, me=(window.LW_LOOP=(window.LW_LOOP||0)+1);
update(function(){ if(me!==window.LW_LOOP) return; try{ var now=window.LW_PAUSE||Date.now(), du=window.LW_DUR||5000,
f=Math.max(0,Math.min(1,(now-(window.LW_T0||now))/du));
object('64Ytq1cY5Ax').x = X0 + f*W - TW/2; object('656KI9JcaRL').x = X0 + f*W; }catch(e){} });
}

window.Script65 = function()
{
  window.LW_DUR=25312; window.LW_T0=Date.now(); window.LW_PAUSE=0;
}

window.Script66 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script67 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('60vlqbvR9sy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script68 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('60vlqbvR9sy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script69 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script70 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6NTiVkBTYHi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script71 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6NTiVkBTYHi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script72 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5avB0v1JfAy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script73 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5avB0v1JfAy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script74 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script75 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CGRHFQZI3V').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script76 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CGRHFQZI3V').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script77 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6WNgLn4dbvG').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script78 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6WNgLn4dbvG').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script79 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script80 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5XnqICzyj2R').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script81 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5XnqICzyj2R').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script82 = function()
{
  window.LW_PAUSE=Date.now();
}

window.Script83 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CnE6yZ0jBd').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script84 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CnE6yZ0jBd').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script85 = function()
{
  window.LW_T0=Date.now(); window.LW_PAUSE=0;
}

window.Script86 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5wzetY8BFVv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script87 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5wzetY8BFVv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script88 = function()
{
  try{ var m=GetPlayer().GetVar('LW_Muted'), a=DS.appState; if(m){ if(a.currentVolume()>0) window.LW_VOL=a.currentVolume(); a.setVolume(0); } else { a.setVolume(window.LW_VOL||0.8); } }catch(e){}
}

window.Script89 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5mzyaU9BPUi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script90 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5mzyaU9BPUi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script91 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5WKvkt9xr9r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script92 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5WKvkt9xr9r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script93 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sM3qYNbp3q').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script94 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sM3qYNbp3q').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script95 = function()
{
  try{ var m=GetPlayer().GetVar('LW_Muted'), a=DS.appState; if(m){ if(a.currentVolume()>0) window.LW_VOL=a.currentVolume(); a.setVolume(0); } else { a.setVolume(window.LW_VOL||0.8); } }catch(e){}
}

window.Script96 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script97 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5xjS6mJJ0Ye').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script98 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5xjS6mJJ0Ye').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script99 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6PLLXIBjCer').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script100 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6PLLXIBjCer').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script101 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script102 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6L9rS6hvO7r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script103 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6L9rS6hvO7r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script104 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CdFS2SGeDZ').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script105 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CdFS2SGeDZ').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script106 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5VmSZw9WFv0').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script107 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5VmSZw9WFv0').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script108 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5uQX4SaDbEm').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script109 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5uQX4SaDbEm').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script110 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6l2ZhtQqtbp').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script111 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6l2ZhtQqtbp').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script112 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('61OE1YQ8OaN').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script113 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('61OE1YQ8OaN').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script114 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sSfqy3FN10').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script115 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sSfqy3FN10').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script116 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5o3Il2ZnEgc').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script117 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5o3Il2ZnEgc').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script118 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script119 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5yC611an8uv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script120 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5yC611an8uv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script121 = function()
{
  if(!window.LW_AWAY_ON){ window.LW_AWAY_ON=1; document.addEventListener('visibilitychange', function(){ try{ var h=document.hidden; if(h){ if(!window.LW_PAUSE) window.LW_PAUSE=Date.now(); } else if(window.LW_PAUSE){ window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0; } GetPlayer().SetVar('LW_Away', h); }catch(e){} }); }
}

window.Script122 = function()
{
  (function(){ if (document.getElementById('lw-cc')) return; var s = document.createElement('style'); s.id = 'lw-cc'; s.textContent = '.caption-container .caption{bottom:11.5% !important}'; document.head.appendChild(s); })();
}

window.Script123 = function()
{
  var X0=336, W=1119, TW=25.5, me=(window.LW_LOOP=(window.LW_LOOP||0)+1);
update(function(){ if(me!==window.LW_LOOP) return; try{ var now=window.LW_PAUSE||Date.now(), du=window.LW_DUR||5000,
f=Math.max(0,Math.min(1,(now-(window.LW_T0||now))/du));
object('64Ytq1cY5Ax').x = X0 + f*W - TW/2; object('656KI9JcaRL').x = X0 + f*W; }catch(e){} });
}

window.Script124 = function()
{
  window.LW_DUR=36127; window.LW_T0=Date.now(); window.LW_PAUSE=0;
}

window.Script125 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script126 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('60vlqbvR9sy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script127 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('60vlqbvR9sy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script128 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script129 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6NTiVkBTYHi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script130 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6NTiVkBTYHi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script131 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5avB0v1JfAy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script132 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5avB0v1JfAy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script133 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script134 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CGRHFQZI3V').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script135 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CGRHFQZI3V').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script136 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6WNgLn4dbvG').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script137 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6WNgLn4dbvG').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script138 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script139 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5XnqICzyj2R').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script140 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5XnqICzyj2R').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script141 = function()
{
  window.LW_PAUSE=Date.now();
}

window.Script142 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CnE6yZ0jBd').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script143 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CnE6yZ0jBd').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script144 = function()
{
  window.LW_T0=Date.now(); window.LW_PAUSE=0;
}

window.Script145 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5wzetY8BFVv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script146 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5wzetY8BFVv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script147 = function()
{
  try{ var m=GetPlayer().GetVar('LW_Muted'), a=DS.appState; if(m){ if(a.currentVolume()>0) window.LW_VOL=a.currentVolume(); a.setVolume(0); } else { a.setVolume(window.LW_VOL||0.8); } }catch(e){}
}

window.Script148 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5mzyaU9BPUi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script149 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5mzyaU9BPUi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script150 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5WKvkt9xr9r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script151 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5WKvkt9xr9r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script152 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sM3qYNbp3q').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script153 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sM3qYNbp3q').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script154 = function()
{
  try{ var m=GetPlayer().GetVar('LW_Muted'), a=DS.appState; if(m){ if(a.currentVolume()>0) window.LW_VOL=a.currentVolume(); a.setVolume(0); } else { a.setVolume(window.LW_VOL||0.8); } }catch(e){}
}

window.Script155 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script156 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5xjS6mJJ0Ye').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script157 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5xjS6mJJ0Ye').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script158 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6PLLXIBjCer').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script159 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6PLLXIBjCer').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script160 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script161 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6L9rS6hvO7r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script162 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6L9rS6hvO7r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script163 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CdFS2SGeDZ').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script164 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CdFS2SGeDZ').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script165 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5VmSZw9WFv0').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script166 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5VmSZw9WFv0').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script167 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5uQX4SaDbEm').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script168 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5uQX4SaDbEm').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script169 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6l2ZhtQqtbp').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script170 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6l2ZhtQqtbp').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script171 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('61OE1YQ8OaN').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script172 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('61OE1YQ8OaN').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script173 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sSfqy3FN10').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script174 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sSfqy3FN10').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script175 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5o3Il2ZnEgc').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script176 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5o3Il2ZnEgc').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script177 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script178 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5yC611an8uv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script179 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5yC611an8uv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script180 = function()
{
  if(!window.LW_AWAY_ON){ window.LW_AWAY_ON=1; document.addEventListener('visibilitychange', function(){ try{ var h=document.hidden; if(h){ if(!window.LW_PAUSE) window.LW_PAUSE=Date.now(); } else if(window.LW_PAUSE){ window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0; } GetPlayer().SetVar('LW_Away', h); }catch(e){} }); }
}

window.Script181 = function()
{
  (function(){ if (document.getElementById('lw-cc')) return; var s = document.createElement('style'); s.id = 'lw-cc'; s.textContent = '.caption-container .caption{bottom:11.5% !important}'; document.head.appendChild(s); })();
}

window.Script182 = function()
{
  var X0=336, W=1119, TW=25.5, me=(window.LW_LOOP=(window.LW_LOOP||0)+1);
update(function(){ if(me!==window.LW_LOOP) return; try{ var now=window.LW_PAUSE||Date.now(), du=window.LW_DUR||5000,
f=Math.max(0,Math.min(1,(now-(window.LW_T0||now))/du));
object('64Ytq1cY5Ax').x = X0 + f*W - TW/2; object('656KI9JcaRL').x = X0 + f*W; }catch(e){} });
}

window.Script183 = function()
{
  window.LW_DUR=21315; window.LW_T0=Date.now(); window.LW_PAUSE=0;
}

window.Script184 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script185 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('60vlqbvR9sy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script186 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('60vlqbvR9sy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script187 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script188 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6NTiVkBTYHi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script189 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6NTiVkBTYHi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script190 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5avB0v1JfAy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script191 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5avB0v1JfAy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script192 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script193 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CGRHFQZI3V').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script194 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CGRHFQZI3V').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script195 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6WNgLn4dbvG').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script196 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6WNgLn4dbvG').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script197 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script198 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5XnqICzyj2R').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script199 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5XnqICzyj2R').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script200 = function()
{
  window.LW_PAUSE=Date.now();
}

window.Script201 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CnE6yZ0jBd').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script202 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CnE6yZ0jBd').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script203 = function()
{
  window.LW_T0=Date.now(); window.LW_PAUSE=0;
}

window.Script204 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5wzetY8BFVv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script205 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5wzetY8BFVv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script206 = function()
{
  try{ var m=GetPlayer().GetVar('LW_Muted'), a=DS.appState; if(m){ if(a.currentVolume()>0) window.LW_VOL=a.currentVolume(); a.setVolume(0); } else { a.setVolume(window.LW_VOL||0.8); } }catch(e){}
}

window.Script207 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5mzyaU9BPUi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script208 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5mzyaU9BPUi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script209 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5WKvkt9xr9r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script210 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5WKvkt9xr9r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script211 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sM3qYNbp3q').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script212 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sM3qYNbp3q').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script213 = function()
{
  try{ var m=GetPlayer().GetVar('LW_Muted'), a=DS.appState; if(m){ if(a.currentVolume()>0) window.LW_VOL=a.currentVolume(); a.setVolume(0); } else { a.setVolume(window.LW_VOL||0.8); } }catch(e){}
}

window.Script214 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script215 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5xjS6mJJ0Ye').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script216 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5xjS6mJJ0Ye').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script217 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6PLLXIBjCer').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script218 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6PLLXIBjCer').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script219 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script220 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6L9rS6hvO7r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script221 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6L9rS6hvO7r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script222 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CdFS2SGeDZ').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script223 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CdFS2SGeDZ').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script224 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5VmSZw9WFv0').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script225 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5VmSZw9WFv0').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script226 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5uQX4SaDbEm').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script227 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5uQX4SaDbEm').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script228 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6l2ZhtQqtbp').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script229 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6l2ZhtQqtbp').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script230 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('61OE1YQ8OaN').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script231 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('61OE1YQ8OaN').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script232 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sSfqy3FN10').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script233 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sSfqy3FN10').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script234 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5o3Il2ZnEgc').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script235 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5o3Il2ZnEgc').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script236 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script237 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5yC611an8uv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script238 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5yC611an8uv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script239 = function()
{
  if(!window.LW_AWAY_ON){ window.LW_AWAY_ON=1; document.addEventListener('visibilitychange', function(){ try{ var h=document.hidden; if(h){ if(!window.LW_PAUSE) window.LW_PAUSE=Date.now(); } else if(window.LW_PAUSE){ window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0; } GetPlayer().SetVar('LW_Away', h); }catch(e){} }); }
}

window.Script240 = function()
{
  (function(){ if (document.getElementById('lw-cc')) return; var s = document.createElement('style'); s.id = 'lw-cc'; s.textContent = '.caption-container .caption{bottom:11.5% !important}'; document.head.appendChild(s); })();
}

window.Script241 = function()
{
  var X0=336, W=1119, TW=25.5, me=(window.LW_LOOP=(window.LW_LOOP||0)+1);
update(function(){ if(me!==window.LW_LOOP) return; try{ var now=window.LW_PAUSE||Date.now(), du=window.LW_DUR||5000,
f=Math.max(0,Math.min(1,(now-(window.LW_T0||now))/du));
object('64Ytq1cY5Ax').x = X0 + f*W - TW/2; object('656KI9JcaRL').x = X0 + f*W; }catch(e){} });
}

window.Script242 = function()
{
  var p = GetPlayer(); p.SetVar('LW_NextOpen', false); setTimeout(function () { try { p.SetVar('LW_NextOpen', true); } catch (e) {} }, 120);
}

window.Script243 = function()
{
  window.LW_DUR=10448; window.LW_T0=Date.now(); window.LW_PAUSE=0;
}

window.Script244 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script245 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('60vlqbvR9sy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script246 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('60vlqbvR9sy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script247 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script248 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6NTiVkBTYHi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script249 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6NTiVkBTYHi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script250 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5avB0v1JfAy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script251 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5avB0v1JfAy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script252 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script253 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CGRHFQZI3V').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script254 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CGRHFQZI3V').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script255 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6WNgLn4dbvG').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script256 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6WNgLn4dbvG').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script257 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script258 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5XnqICzyj2R').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script259 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5XnqICzyj2R').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script260 = function()
{
  window.LW_PAUSE=Date.now();
}

window.Script261 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CnE6yZ0jBd').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script262 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CnE6yZ0jBd').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script263 = function()
{
  window.LW_T0=Date.now(); window.LW_PAUSE=0;
}

window.Script264 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5wzetY8BFVv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script265 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5wzetY8BFVv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script266 = function()
{
  try{ var m=GetPlayer().GetVar('LW_Muted'), a=DS.appState; if(m){ if(a.currentVolume()>0) window.LW_VOL=a.currentVolume(); a.setVolume(0); } else { a.setVolume(window.LW_VOL||0.8); } }catch(e){}
}

window.Script267 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5mzyaU9BPUi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script268 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5mzyaU9BPUi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script269 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5WKvkt9xr9r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script270 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5WKvkt9xr9r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script271 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sM3qYNbp3q').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script272 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sM3qYNbp3q').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script273 = function()
{
  try{ var m=GetPlayer().GetVar('LW_Muted'), a=DS.appState; if(m){ if(a.currentVolume()>0) window.LW_VOL=a.currentVolume(); a.setVolume(0); } else { a.setVolume(window.LW_VOL||0.8); } }catch(e){}
}

window.Script274 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script275 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5xjS6mJJ0Ye').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script276 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5xjS6mJJ0Ye').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script277 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6PLLXIBjCer').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script278 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6PLLXIBjCer').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script279 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script280 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6L9rS6hvO7r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script281 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6L9rS6hvO7r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script282 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CdFS2SGeDZ').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script283 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CdFS2SGeDZ').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script284 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5VmSZw9WFv0').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script285 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5VmSZw9WFv0').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script286 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5uQX4SaDbEm').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script287 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5uQX4SaDbEm').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script288 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6l2ZhtQqtbp').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script289 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6l2ZhtQqtbp').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script290 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('61OE1YQ8OaN').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script291 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('61OE1YQ8OaN').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script292 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sSfqy3FN10').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script293 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sSfqy3FN10').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script294 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5o3Il2ZnEgc').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script295 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5o3Il2ZnEgc').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script296 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script297 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5yC611an8uv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script298 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5yC611an8uv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script299 = function()
{
  if(!window.LW_AWAY_ON){ window.LW_AWAY_ON=1; document.addEventListener('visibilitychange', function(){ try{ var h=document.hidden; if(h){ if(!window.LW_PAUSE) window.LW_PAUSE=Date.now(); } else if(window.LW_PAUSE){ window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0; } GetPlayer().SetVar('LW_Away', h); }catch(e){} }); }
}

window.Script300 = function()
{
  (function(){ if (document.getElementById('lw-cc')) return; var s = document.createElement('style'); s.id = 'lw-cc'; s.textContent = '.caption-container .caption{bottom:11.5% !important}'; document.head.appendChild(s); })();
}

window.Script301 = function()
{
  var X0=336, W=1119, TW=25.5, me=(window.LW_LOOP=(window.LW_LOOP||0)+1);
update(function(){ if(me!==window.LW_LOOP) return; try{ var now=window.LW_PAUSE||Date.now(), du=window.LW_DUR||5000,
f=Math.max(0,Math.min(1,(now-(window.LW_T0||now))/du));
object('64Ytq1cY5Ax').x = X0 + f*W - TW/2; object('656KI9JcaRL').x = X0 + f*W; }catch(e){} });
}

window.Script302 = function()
{
  window.LW_DUR=14602; window.LW_T0=Date.now(); window.LW_PAUSE=0;
}

window.Script303 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6UJt2SFvEg9').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script304 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6UJt2SFvEg9').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script305 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script306 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('60vlqbvR9sy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script307 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('60vlqbvR9sy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script308 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script309 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6NTiVkBTYHi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script310 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6NTiVkBTYHi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script311 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5avB0v1JfAy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script312 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5avB0v1JfAy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script313 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script314 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CGRHFQZI3V').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script315 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CGRHFQZI3V').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script316 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6WNgLn4dbvG').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script317 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6WNgLn4dbvG').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script318 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script319 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5XnqICzyj2R').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script320 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5XnqICzyj2R').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script321 = function()
{
  window.LW_PAUSE=Date.now();
}

window.Script322 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CnE6yZ0jBd').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script323 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CnE6yZ0jBd').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script324 = function()
{
  window.LW_T0=Date.now(); window.LW_PAUSE=0;
}

window.Script325 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5wzetY8BFVv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script326 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5wzetY8BFVv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script327 = function()
{
  try{ var m=GetPlayer().GetVar('LW_Muted'), a=DS.appState; if(m){ if(a.currentVolume()>0) window.LW_VOL=a.currentVolume(); a.setVolume(0); } else { a.setVolume(window.LW_VOL||0.8); } }catch(e){}
}

window.Script328 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5mzyaU9BPUi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script329 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5mzyaU9BPUi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script330 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5WKvkt9xr9r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script331 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5WKvkt9xr9r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script332 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sM3qYNbp3q').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script333 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sM3qYNbp3q').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script334 = function()
{
  try{ var m=GetPlayer().GetVar('LW_Muted'), a=DS.appState; if(m){ if(a.currentVolume()>0) window.LW_VOL=a.currentVolume(); a.setVolume(0); } else { a.setVolume(window.LW_VOL||0.8); } }catch(e){}
}

window.Script335 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script336 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5xjS6mJJ0Ye').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script337 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5xjS6mJJ0Ye').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script338 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6PLLXIBjCer').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script339 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6PLLXIBjCer').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script340 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script341 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6L9rS6hvO7r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script342 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6L9rS6hvO7r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script343 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CdFS2SGeDZ').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script344 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CdFS2SGeDZ').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script345 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5VmSZw9WFv0').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script346 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5VmSZw9WFv0').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script347 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5uQX4SaDbEm').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script348 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5uQX4SaDbEm').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script349 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6l2ZhtQqtbp').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script350 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6l2ZhtQqtbp').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script351 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('61OE1YQ8OaN').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script352 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('61OE1YQ8OaN').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script353 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sSfqy3FN10').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script354 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sSfqy3FN10').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script355 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5o3Il2ZnEgc').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script356 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5o3Il2ZnEgc').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script357 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script358 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5yC611an8uv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script359 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5yC611an8uv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script360 = function()
{
  if(!window.LW_AWAY_ON){ window.LW_AWAY_ON=1; document.addEventListener('visibilitychange', function(){ try{ var h=document.hidden; if(h){ if(!window.LW_PAUSE) window.LW_PAUSE=Date.now(); } else if(window.LW_PAUSE){ window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0; } GetPlayer().SetVar('LW_Away', h); }catch(e){} }); }
}

window.Script361 = function()
{
  (function(){ if (document.getElementById('lw-cc')) return; var s = document.createElement('style'); s.id = 'lw-cc'; s.textContent = '.caption-container .caption{bottom:11.5% !important}'; document.head.appendChild(s); })();
}

window.Script362 = function()
{
  var X0=336, W=1119, TW=25.5, me=(window.LW_LOOP=(window.LW_LOOP||0)+1);
update(function(){ if(me!==window.LW_LOOP) return; try{ var now=window.LW_PAUSE||Date.now(), du=window.LW_DUR||5000,
f=Math.max(0,Math.min(1,(now-(window.LW_T0||now))/du));
object('64Ytq1cY5Ax').x = X0 + f*W - TW/2; object('656KI9JcaRL').x = X0 + f*W; }catch(e){} });
}

window.Script363 = function()
{
  window.LW_DUR=9639; window.LW_T0=Date.now(); window.LW_PAUSE=0;
}

window.Script364 = function()
{
  (function(f){try{window.top.eval('('+f+')()')}catch(e){f()}})(function(){(function(cm){function go(u){try{var o=window.top.opener;if(o&&!o.closed&&o.location.host===location.host){o.location.href=u;return}}catch(e){}setTimeout(function(){try{window.top.location.href=u}catch(e){}},2500)}var b=location.origin+'/mod/scorm/',view=b+'view.php?id='+cm;try{var o=window.top.opener;if(o&&!o.closed&&o.location.host===location.host){go(view);return}}catch(e){}try{fetch(view,{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(h){var d=new DOMParser().parseFromString(h,'text/html'),f=[].filter.call(d.forms,function(x){return (x.getAttribute('action')||'').indexOf('player.php')>=0})[0],i=f&&f.querySelector('[name=scoid]'),s=i?i.value:((f&&/[?&]scoid=(\d+)/.exec(f.getAttribute('action')))||[])[1];go(s?b+'player.php?cm='+cm+'&scoid='+s+'&display=popup&mode=normal':view)})['catch'](function(){go(view)})}catch(e){go(view)}})(29);});
}

window.Script365 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5YeTBg7FTYh').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script366 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5YeTBg7FTYh').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script367 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script368 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('60vlqbvR9sy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script369 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('60vlqbvR9sy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script370 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script371 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6NTiVkBTYHi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script372 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6NTiVkBTYHi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script373 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5avB0v1JfAy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script374 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5avB0v1JfAy').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script375 = function()
{
  if(!window.LW_PAUSE) window.LW_PAUSE=Date.now();
}

window.Script376 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CGRHFQZI3V').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script377 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CGRHFQZI3V').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script378 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6WNgLn4dbvG').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script379 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6WNgLn4dbvG').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script380 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script381 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5XnqICzyj2R').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script382 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5XnqICzyj2R').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script383 = function()
{
  window.LW_PAUSE=Date.now();
}

window.Script384 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CnE6yZ0jBd').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script385 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CnE6yZ0jBd').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script386 = function()
{
  window.LW_T0=Date.now(); window.LW_PAUSE=0;
}

window.Script387 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5wzetY8BFVv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script388 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5wzetY8BFVv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script389 = function()
{
  try{ var m=GetPlayer().GetVar('LW_Muted'), a=DS.appState; if(m){ if(a.currentVolume()>0) window.LW_VOL=a.currentVolume(); a.setVolume(0); } else { a.setVolume(window.LW_VOL||0.8); } }catch(e){}
}

window.Script390 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5mzyaU9BPUi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script391 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5mzyaU9BPUi').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script392 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5WKvkt9xr9r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script393 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5WKvkt9xr9r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script394 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sM3qYNbp3q').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script395 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sM3qYNbp3q').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script396 = function()
{
  try{ var m=GetPlayer().GetVar('LW_Muted'), a=DS.appState; if(m){ if(a.currentVolume()>0) window.LW_VOL=a.currentVolume(); a.setVolume(0); } else { a.setVolume(window.LW_VOL||0.8); } }catch(e){}
}

window.Script397 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script398 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5xjS6mJJ0Ye').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script399 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5xjS6mJJ0Ye').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script400 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6PLLXIBjCer').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script401 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6PLLXIBjCer').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script402 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script403 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6L9rS6hvO7r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script404 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6L9rS6hvO7r').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script405 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CdFS2SGeDZ').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script406 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6CdFS2SGeDZ').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script407 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5VmSZw9WFv0').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script408 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5VmSZw9WFv0').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script409 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5uQX4SaDbEm').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script410 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5uQX4SaDbEm').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script411 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6l2ZhtQqtbp').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script412 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('6l2ZhtQqtbp').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script413 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('61OE1YQ8OaN').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script414 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('61OE1YQ8OaN').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script415 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sSfqy3FN10').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script416 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5sSfqy3FN10').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script417 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5o3Il2ZnEgc').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script418 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5o3Il2ZnEgc').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script419 = function()
{
  if(window.LW_PAUSE){window.LW_T0+=Date.now()-window.LW_PAUSE; window.LW_PAUSE=0;}
}

window.Script420 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5yC611an8uv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

window.Script421 = function()
{
  try{ if(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) object('5yC611an8uv').animate([{opacity:0},{opacity:1}], {duration:250, easing:'ease-out'}); }catch(e){}
}

};
