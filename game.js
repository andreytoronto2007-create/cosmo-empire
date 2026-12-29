const tg=window.Telegram?.WebApp;if(tg){tg.ready();tg.expand()}const defaults={coins:0,tapPower:1,auto:0,tapCost:25,autoCost:50,level:1,taskPaid:false};let s={...defaults,...JSON.parse(localStorage.getItem('cosmoEmpire')||'{}')};const $=id=>document.getElementById(id);function save(){localStorage.setItem('cosmoEmpire',JSON.stringify(s));render()}function render(){$('coins').textContent=Math.floor(s.coins).toLocaleString('ru-RU');$('tapPower').textContent='+'+s.tapPower;$('passive').textContent=s.auto;$('rate').textContent='+'+s.auto+' / сек';$('level').textContent=s.level;$('tapCost').textContent=s.tapCost;$('autoCost').textContent=s.autoCost;$('buyTap').disabled=s.coins<s.tapCost;$('buyAuto').disabled=s.coins<s.autoCost;$('taskProgress').textContent=Math.min(100,Math.floor(s.coins))+' / 100';$('taskBar').style.width=Math.min(100,s.coins)+'%'}$('tap').addEventListener('click',()=>{s.coins+=s.tapPower;s.level=1+Math.floor(s.coins/500);if(s.coins>=100&&!s.taskPaid){s.coins+=50;s.taskPaid=true}save()});$('buyTap').addEventListener('click',()=>{if(s.coins>=s.tapCost){s.coins-=s.tapCost;s.tapPower++;s.tapCost=Math.ceil(s.tapCost*1.65);save()}});$('buyAuto').addEventListener('click',()=>{if(s.coins>=s.autoCost){s.coins-=s.autoCost;s.auto++;s.autoCost=Math.ceil(s.autoCost*1.7);save()}});document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tab,.panel').forEach(x=>x.classList.remove('active'));b.classList.add('active');$(b.dataset.tab).classList.add('active')}));
// AdsGram Reward integration
const ADSGRAM_BLOCK_ID = '738272722';
let adController = null;
let adBusy = false;
const adButton = $('watchAd');
const adStatus = $('adStatus');

function setAdStatus(message) {
  if (adStatus) adStatus.textContent = message;
}

if (window.Adsgram && typeof window.Adsgram.init === 'function') {
  try {
    adController = window.Adsgram.init({ blockId: ADSGRAM_BLOCK_ID });
  } catch (e) {
    setAdStatus('Не удалось подключить рекламу. Попробуй позже.');
  }
} else {
  setAdStatus('Рекламный модуль пока не загрузился. Попробуй обновить игру.');
}

if (adButton) {
  adButton.addEventListener('click', async () => {
    if (adBusy) return;
    if (!adController) {
      setAdStatus('Реклама сейчас недоступна. Попробуй позже.');
      return;
    }
    adBusy = true;
    adButton.disabled = true;
    adButton.textContent = 'Загрузка рекламы…';
    setAdStatus('Подготавливаем рекламный ролик…');
    try {
      await adController.show();
      // AdsGram Reward promise resolves only after the rewarded ad is completed.
      s.coins += 100;
      s.level = 1 + Math.floor(s.coins / 500);
      save();
      setAdStatus('Бонус +100 энергии начислен!');
      adButton.textContent = 'Бонус получен';
    } catch (e) {
      setAdStatus('Просмотр не завершён или реклама недоступна. Бонус не начислен.');
      adButton.textContent = 'Попробовать ещё раз';
    } finally {
      adBusy = false;
      adButton.disabled = false;
    }
  });
}

setInterval(()=>{if(s.auto){s.coins+=s.auto;s.level=1+Math.floor(s.coins/500);save()}},1000);render()