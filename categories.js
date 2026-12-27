const taskLibrary=[{"name":"Дом","icon":"🏡","desc":"По комнатам. Выбирай одну небольшую зону.","groups":[["Кухня",["Убрать со стола","Помыть посуду","Протереть столешницу","Проверить продукты в холодильнике","Вынести мусор","Протереть раковину"]],["Ванная и туалет",["Протереть раковину","Почистить унитаз","Протереть зеркало","Поменять полотенца"]],["Спальня",["Заправить кровать","Убрать одежду","Сменить постельное бельё"]],["Гостиная",["Собрать вещи по местам","Протереть поверхности","Разобрать один небольшой участок"]],["Прихожая и балкон",["Убрать обувь","Полить растения","Убрать 5 предметов","Разобрать одну коробку"]]]},{"name":"Для себя","icon":"♡","desc":"Базовая забота о себе без идеальных рутин.","groups":[["Утро",["Почистить зубы","Умыться","Расчесаться","Одеться","Позавтракать"]],["В течение дня",["Поесть","Налить себе воды","Немного размяться","Сделать короткую паузу"]],["Вечер",["Почистить зубы","Умыться или снять макияж","Подготовить одежду на завтра","Поставить телефон на зарядку"]],["Поддержка себя",["Выйти на свежий воздух","Заняться чем-то приятным 10 минут","Попросить о помощи","Отдохнуть"]]]},{"name":"Продукты","icon":"🛒","desc":"Подготовка к покупкам и список необходимого.","groups":[["Перед покупкой",["Проверить холодильник","Проверить запасы","Составить список","Взять сумки"]],["Основные продукты",["Хлеб","Молоко","Яйца","Сыр и молочные продукты","Овощи и зелень","Фрукты","Крупы и макароны"]],["Для дома",["Питьевая вода","Корм для животных","Средства для уборки","Средства гигиены"]]]},{"name":"Здоровье","icon":"＋","desc":"Организационные напоминания.","groups":[["Врачи и записи",["Записаться к врачу","Проверить дату приёма","Записать вопросы врачу","Подготовить документы","Забрать результаты анализов"]]]},{"name":"Бьюти и уход","icon":"✧","desc":"Уходовые процедуры — только когда актуально.","groups":[["Дома",["Уход за кожей лица","Уход за волосами","Увлажнить кожу тела","Подстричь ногти"]],["Записи",["Записаться к парикмахеру","Записаться на маникюр","Проверить дату записи"]]]},{"name":"Домашние животные","icon":"🐾","desc":"Повседневная забота и плановые дела.","groups":[["Каждый день",["Покормить питомца","Проверить свежую воду","Убрать лоток или место питомца","Поиграть и уделить внимание"]],["Периодически",["Пополнить запас корма","Постирать лежанку","Почистить миски","Записать к ветеринару"]]]},{"name":"Поручения","icon":"↗","desc":"Мелкие внешние дела, которые легко забываются.","groups":[["Оплата и документы",["Оплатить счета","Проверить почту","Отправить или забрать посылку","Разобрать один документ"]],["Покупки и выходы",["Зайти в аптеку","Вернуть покупку","Купить бытовые мелочи"]]]},{"name":"Свои проекты","icon":"◇","desc":"Маленькие шаги для собственных идей.","groups":[["Маленькие шаги",["Записать идею","Собрать примеры","Сделать пробный вариант","Записать следующий шаг"]]]}];
let selectedCategory=0;
function routineFor(text){return state.routines.find(r=>r.text===text)}
function saveRoutineSettings(text){
 let freq=document.getElementById('freq_'+encodeURIComponent(text)).value;
 let interval=Math.max(2,Number(document.getElementById('interval_'+encodeURIComponent(text)).value)||2);
 let r=routineFor(text);
 if(!r){r={id:uid(),text,active:false,frequency:freq,start:today(),weekday:new Date().getDay(),interval};state.routines.push(r)}
 else{r.frequency=freq;r.interval=interval}
 save(false);
}
function toggleRoutine(text,enabled){
 saveRoutineSettings(text);
 let r=routineFor(text);
 r.active=enabled;
 if(enabled){r.start=today();r.weekday=new Date().getDay();ensureRecurring(today())}
 save();
 toast(enabled?'Повторение включено':'Повторение выключено');
}
function addLibraryTask(text,target){
 let item={id:uid(),text,done:false};
 if(target==='today'){tasks(today()).push(item);save();toast('Добавлено в сегодняшний план')}
 else{state.inbox.push(item);save();toast('Добавлено во входящие')}
}
function jsq(s){return "'"+String(s).replace(/\\/g,"\\\\").replace(/'/g,"\\'")+"'"}
function renderCategories(){
 const tabs=document.getElementById('categoryTabs');if(!tabs)return;
 tabs.innerHTML=taskLibrary.map((c,i)=>'<button class="pill '+(i===selectedCategory?'active':'')+'" onclick="selectedCategory='+i+';renderCategories()">'+c.icon+' '+c.name+'</button>').join('');
 let c=taskLibrary[selectedCategory];
 document.getElementById('categoryIntro').innerHTML='<h2>'+c.icon+' '+c.name+'</h2><p class="tiny">'+c.desc+'</p>';
 document.getElementById('categoryTasks').innerHTML=c.groups.map(g=>'<div class="category"><h3>'+g[0]+'</h3>'+g[1].map(t=>{
  let id='freq_'+encodeURIComponent(t),r=routineFor(t),freq=r?.frequency||'daily',interval=r?.interval||3,active=!!r?.active;
  return '<div class="category-task"><b>'+t+'</b><div class="actions"><button class="btn secondary small" onclick="addLibraryTask('+jsq(t)+',\\'today\\')">Сегодня</button><button class="btn ghost small" onclick="addLibraryTask('+jsq(t)+',\\'inbox\\')">Во входящие</button><select id="'+id+'" title="Выбери расписание повторения" onchange="saveRoutineSettings('+jsq(t)+')"><option value="daily" '+(freq==='daily'?'selected':'')+'>Ежедневно</option><option value="weekly" '+(freq==='weekly'?'selected':'')+'>Еженедельно</option><option value="interval" '+(freq==='interval'?'selected':'')+'>Каждые N дней</option></select><input id="interval_'+encodeURIComponent(t)+'" type="number" min="2" max="365" value="'+interval+'" title="Интервал в днях. Например, 3 — повторять раз в три дня." onchange="saveRoutineSettings('+jsq(t)+')"><label class="repeat-toggle" title="Включи переключатель, чтобы дело стало появляться в расписании автоматически. Настройки можно сохранить выключенными."><input type="checkbox" '+(active?'checked':'')+' onchange="toggleRoutine('+jsq(t)+',this.checked)"> Повторять</label></div></div>'
 }).join('')+'</div>').join('')
}
function addCategoryCustom(){let e=document.getElementById('customCategoryTask'),v=e.value.trim();if(!v)return;state.inbox.push({id:uid(),text:v});e.value='';save();toast('Добавлено во входящие')}

renderCategories();
