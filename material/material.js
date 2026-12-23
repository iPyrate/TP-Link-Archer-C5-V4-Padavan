(function(){
  var KEY="md3theme";
  function sysDark(){return window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches;}
  function saved(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
  var t=saved()||(sysDark()?"dark":"light");
  document.documentElement.setAttribute("data-md3",t);
  document.addEventListener("DOMContentLoaded",function(){
    if(window.top!==window.self)return;
    var b=document.createElement("button");
    b.id="md3toggle";b.type="button";b.title="Сменить тему";
    b.textContent=(t==="dark")?"☀":"🌙";
    b.onclick=function(){
      t=(t==="dark")?"light":"dark";
      try{localStorage.setItem(KEY,t);}catch(e){}
      document.documentElement.setAttribute("data-md3",t);
      b.textContent=(t==="dark")?"☀":"🌙";
      try{var f=document.getElementById("statusframe");
        if(f&&f.contentDocument)f.contentDocument.documentElement.setAttribute("data-md3",t);}catch(e){}
    };
    document.body.appendChild(b);
  });
})();
