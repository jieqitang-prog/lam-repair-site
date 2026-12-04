(function(){
var NUM="6596512797",L="en";
function q(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function wa(a){var m=a.getAttribute("data-wa-"+L)||a.getAttribute("data-wa-en")||"";return "https://wa.me/"+NUM+(m?"?text="+encodeURIComponent(m):"")}
function setLang(l){
L=l;document.documentElement.lang=l==="zh"?"zh-Hans":"en";
q("[data-zh]").forEach(function(e){if(!e.hasAttribute("data-en"))e.setAttribute("data-en",e.innerHTML);e.innerHTML=l==="zh"?e.getAttribute("data-zh"):e.getAttribute("data-en")});
q("[data-ph-zh]").forEach(function(e){if(!e.hasAttribute("data-ph-en"))e.setAttribute("data-ph-en",e.placeholder||"");e.placeholder=l==="zh"?e.getAttribute("data-ph-zh"):e.getAttribute("data-ph-en")});
q("a[data-wa-en]").forEach(function(a){a.href=wa(a)});
q(".lang button").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-l")===l?"true":"false")});
try{localStorage.setItem("lam-lang",l)}catch(e){}
buildSend();
}
var T={en:{hi:"Hi, I’d like help with my autogate.",nm:"Name",ct:"Contact",pb:"Problem",nt:"Note"},zh:{hi:"您好，我想咨询自动门的问题。",nm:"姓名",ct:"联系方式",pb:"问题",nt:"备注"}};
function val(id){var e=document.getElementById(id);return e?e.value.trim():""}
function buildSend(){
var a=document.getElementById("send");if(!a)return;var t=T[L];
var m=t.hi+"\n"+t.nm+": "+val("fn")+"\n"+t.ct+": "+val("fc")+"\n"+t.pb+": "+val("fp")+(val("fo")?"\n"+t.nt+": "+val("fo"):"");
a.href="https://wa.me/"+NUM+"?text="+encodeURIComponent(m)}
document.addEventListener("click",function(ev){
var b=ev.target.closest&&ev.target.closest(".lang button");
if(b){setLang(b.getAttribute("data-l"))}
var s=ev.target.closest&&ev.target.closest("#send");
if(s){var er=document.getElementById("err");if(!val("fn")||!val("fc")){ev.preventDefault();if(er)er.hidden=false}else if(er){er.hidden=true}}
});
document.addEventListener("click",function(ev){
var f=ev.target.closest&&ev.target.closest(".filters button");
if(!f)return;var k=f.getAttribute("data-f");
q(".filters button").forEach(function(b){b.setAttribute("aria-pressed",b===f?"true":"false")});
q(".case[data-tag]").forEach(function(c){c.hidden=!(k==="all"||c.getAttribute("data-tag")===k)});
});
document.addEventListener("input",buildSend);
var s="en";try{s=localStorage.getItem("lam-lang")||"en"}catch(e){}
setLang(s==="zh"?"zh":"en");
})();
;(function(){try{var d=document.querySelector('.dock'),f=document.querySelector('.site-footer');if(d&&f&&'IntersectionObserver' in window){new IntersectionObserver(function(en){d.classList.toggle('off',en[0].isIntersecting)}).observe(f)}}catch(e){}})();
;(function(){try{var d=document.querySelector('.lang-dd');if(!d)return;var c=d.querySelector('.cur');function u(){c.textContent=document.documentElement.lang==='zh-Hans'?'中文':'EN'}u();d.addEventListener('click',function(e){if(e.target.closest('.lang button')){setTimeout(function(){u();d.removeAttribute('open')},0)}});document.addEventListener('click',function(e){if(!d.contains(e.target))d.removeAttribute('open')})}catch(e){}})();
