(function(){ // Avatar-Modus: nur Lumi, bildschirmfüllend. Ist sie eingeschaltet, hört sie gleich zu.
  var b=document.getElementById("cleanbtn"); if(!b) return;
  try{ localStorage.removeItem("hud_clean") }catch(e){}
  b.addEventListener("click",function(e){ e.stopPropagation(); if(!window.Lumi) return; Lumi.avatar(true);
    var p=document.getElementById("powerbtn"); if(Lumi.solo()&&Lumi.redeLos&&p&&p.classList.contains("on")) Lumi.redeLos(); });
})();
