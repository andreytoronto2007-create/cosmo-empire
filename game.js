const tg=window.Telegram?.WebApp; if(tg){tg.ready();tg.expand();}
const defaults={coins:0,tapPower:1,auto:0,tapCost:25,autoCost:50,level:1,taskPaid:false};
let s={...defaults,...JSON.parse(localStorage.getItem('cosmoEmpire')||'{}')};
const $=id=>document.getElementById(id);
function save(){localStorage.setItem('cosmoEmpire',JSON.stringify(s));render()}
function render(){
 $('coins').textContent=Math.floor(s.coins).toLocaleString('ru-RU');$('tapPower').textContent='+'+s.tapPower;$('passive').textContent=s.auto+' / сек';$('rate').textContent='+'+s.auto+' / сек';$('level').textContent=s.level;$('tapCost').textContent=s.tapCost;$('autoCost').textContent=s.autoCost;$('buyTap').disabled=s.coins<s.tapCost;$('buyAuto').disabled=s.coins<s.autoCost;$('taskProgress').textContent=Math.min(100,Math.floor(s.coins))+' / 100';
}
$('tap').addEventListener('click',()=>{s.coins+=s.tapPower;s.level=1+Math.floor(s.coins/500);if(s.coins>=100&&!s.taskPaid){s.coins+=50;s.taskPaid=true;}save();});
$('buyTap').addEventListener('click',()=>{if(s.coins>=s.tapCost){s.coins-=s.tapCost;s.tapPower++;s.tapCost=Math.ceil(s.tapCost*1.65);save();}});
$('buyAuto').addEventListener('click',()=>{if(s.coins>=s.autoCost){s.coins-=s.autoCost;s.auto++;s.autoCost=Math.ceil(s.autoCost*1.7);save();}});
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tab,.panel').forEach(x=>x.classList.remove('active'));b.classList.add('active');$(b.dataset.tab).classList.add('active');}));
setInterval(()=>{if(s.auto){s.coins+=s.auto;save()}},1000);render();