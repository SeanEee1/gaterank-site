(function(){
var S=document.currentScript,U=S.getAttribute('data-up')||'',C={};
function fold(s){return s.toLowerCase().replace(/\u00f8/g,'o').replace(/\u0142/g,'l').replace(/\u00df/g,'ss').replace(/\u00e6/g,'ae').replace(/\u0111/g,'d').replace(/\u0131/g,'i').normalize('NFKD').replace(/[\u0300-\u036f]/g,'')}
function slug(s){return fold(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
function get(k,f){if(C[k]&&C[k].d)return f(C[k].d);if(C[k])return C[k].w.push(f);C[k]={w:[f]};
 fetch(U+'q/'+k+'.json').then(function(r){return r.ok?r.json():[]}).catch(function(){return[]}).then(function(d){C[k].d=d;C[k].w.forEach(function(g){g(d)})})}
var b=document.querySelector('.se');
if(b){var i=b.querySelector('input'),D=b.querySelector('.dr'),L=[],on=0;
 var mark=function(){[].forEach.call(D.querySelectorAll('a'),function(a,k){a.className=k===on?'on':''})};
 var show=function(){var q=fold(i.value).split(/[^a-z0-9]+/).filter(Boolean),long=q.slice().sort(function(a,b){return b.length-a.length})[0]||'';
  if(long.length<2){D.style.display='none';L=[];return}
  get(long.slice(0,2),function(d){if(!i.value)return;var now=fold(i.value).split(/[^a-z0-9]+/).filter(Boolean);if(now.join()!==q.join())return;
   L=d.filter(function(r){var n=' '+fold(r[0]).replace(/[^a-z0-9]+/g,' ');return q.every(function(w){return n.indexOf(' '+w)>=0})}).slice(0,8);on=0;D.textContent='';
   L.forEach(function(r){var a=document.createElement('a'),t=document.createElement('i');a.href=U+'r/'+(r[4]||slug(r[0]))+'/';
    if(r[2]){var m=document.createElement('em');m.className='f x-'+r[2];a.appendChild(m)}
    a.appendChild(document.createTextNode(r[0]));t.textContent=r[1]+(r[3]?(r[1]?', ':'')+r[3].toLocaleString('en-US'):'');a.appendChild(t);D.appendChild(a)});
   if(!L.length){var p=document.createElement('p');p.textContent='No page for that name here. Riders with only a few races are on the ';var o=document.createElement('a');o.href=S.getAttribute('data-app')+'/?page=riders';o.textContent='full site';o.style.cssText='display:inline;padding:0;color:#9cc4ff';p.appendChild(o);p.appendChild(document.createTextNode('.'));D.appendChild(p)}
   D.style.display='block';mark()})};
 i.addEventListener('input',show);i.addEventListener('focus',show);
 i.addEventListener('keydown',function(e){var a=D.querySelectorAll('a');if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();on=Math.max(0,Math.min(a.length-1,on+(e.key==='ArrowDown'?1:-1)));mark()}else if(e.key==='Enter'){e.preventDefault();if(a[on])location.href=a[on].href}else if(e.key==='Escape')D.style.display='none'});
 document.addEventListener('click',function(e){if(!b.contains(e.target))D.style.display='none'})}
var f=document.getElementById('fi');
var words=function(e){var w=document.createTreeWalker(e,4),o=[],n,c,k=e.className==='cb';while((n=w.nextNode())){c=n.parentNode.closest('td');if(!k||!c||!/^(p|n)\b/.test(c.className))o.push(n.data)}return' '+fold(o.join(' ')).replace(/[^a-z0-9&]+/g,' ')};
if(f){var X=[].map.call(document.querySelectorAll('[data-x]'),function(e){return[e,words(e)]}),G=document.querySelectorAll('[data-g]'),N=document.getElementById('nf');
 f.addEventListener('input',function(){var q=fold(f.value).split(/[^a-z0-9&]+/).filter(Boolean),n=0;X.forEach(function(x){var ok=q.every(function(w){return x[1].indexOf(' '+w)>=0});x[0].hidden=!ok;n+=ok});
  [].forEach.call(G,function(g){g.hidden=!g.querySelector('[data-x]:not([hidden])')});if(N)N.hidden=n>0})}
})();