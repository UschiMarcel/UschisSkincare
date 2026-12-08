/* Datenschutz-Hinweis: nur funktionale Speicherung; Google Fonts werden erst nach Zustimmung geladen. */
(function(){
 var K="sg-consent",v=null;
 try{v=localStorage.getItem(K)}catch(e){}
 function fonts(){
  if(document.getElementById("sg-gf"))return;
  var l=document.createElement("link");l.id="sg-gf";l.rel="stylesheet";
  l.href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Archivo:wdth,wght@125,800&display=swap";
  document.head.appendChild(l);
 }
 function set(x){try{localStorage.setItem(K,x)}catch(e){}}
 function box(){
  var b=document.getElementById("sg-cb");if(b)b.remove();
  var d=document.createElement("div");d.id="sg-cb";d.setAttribute("role","dialog");d.setAttribute("aria-label","Datenschutz-Hinweis");
  d.innerHTML='<div class="cbi"><b>Datenschutz &amp; Cookies</b>'
   +'<p>Diese Seite nutzt <b>keine Tracking-, Analyse- oder Werbe-Cookies</b>. Im Speicher deines Browsers liegen nur funktionale Daten, etwa deine Auswahl und der Hell/Dunkel-Modus. Der Seitenbetreiber erhebt keine Daten über dich.</p>'
   +'<p>Optional: Die Schriften kommen von <b>Google Fonts</b>. Dabei wird deine IP-Adresse an Google übertragen. Ohne Zustimmung nutzt die Seite Standardschriften. Mehr dazu in der <a href="datenschutz.html">Datenschutzerklärung</a>.</p>'
   +'<div class="cbb"><button type="button" id="sg-cb-n">Nur notwendige</button><button type="button" id="sg-cb-y">Google-Schriften erlauben</button></div></div>';
  document.body.appendChild(d);
  document.getElementById("sg-cb-y").onclick=function(){set("fonts");d.remove();fonts()};
  document.getElementById("sg-cb-n").onclick=function(){var had=v==="fonts";set("min");v="min";d.remove();if(had)location.reload()};
 }
 var css=document.createElement("style");
 css.textContent='#sg-cb{position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#F3EEE3;color:#151412;border-top:1px solid #151412;font:14px/1.5 -apple-system,BlinkMacSystemFont,"Helvetica Neue",Helvetica,Arial,sans-serif}'
  +'#sg-cb .cbi{max-width:1440px;margin:0 auto;padding:18px 32px}#sg-cb .cbi>b{display:block;font:500 11px/1.35 ui-monospace,"SF Mono",Menlo,Consolas,monospace;text-transform:uppercase;letter-spacing:.06em;color:#6E685C}#sg-cb p{margin:6px 0;max-width:80ch;color:#4A463E}#sg-cb p b{color:#151412}#sg-cb a{color:inherit}'
  +'#sg-cb .cbb{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}#sg-cb button{font:600 13.5px/1.1 -apple-system,BlinkMacSystemFont,"Helvetica Neue",Helvetica,Arial,sans-serif;padding:9px 16px;border:1px solid #151412;background:transparent;color:#151412;cursor:pointer;border-radius:99px}'
  +'#sg-cb button:hover{background:#151412;color:#F3EEE3}#sg-cb button#sg-cb-y{background:#151412;color:#F3EEE3}#sg-cb button:focus-visible{outline:3px solid #151412;outline-offset:2px;box-shadow:0 0 0 6px #CDF443}'
  +'@media (prefers-color-scheme:dark){#sg-cb{background:#151412;color:#F3EEE3;border-top-color:#F3EEE3}#sg-cb p{color:#CFC7B6}#sg-cb p b{color:#F3EEE3}#sg-cb .cbi>b{color:#A39B8A}#sg-cb button{border-color:#F3EEE3;color:#F3EEE3}#sg-cb button#sg-cb-y{background:#F3EEE3;color:#151412}}';
 document.head.appendChild(css);
 if(v==="fonts")fonts();
 window.sgConsent=function(){box()};
 function ready(){if(!v)box()}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ready);else ready();
})();
