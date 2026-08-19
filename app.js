const CATS = [
  { id: "all", label: "Все" },
  { id: "roles", label: "Роли" },
  { id: "logistics", label: "Склад" },
  { id: "systems", label: "Системы" },
  { id: "docs", label: "Документы" },
  { id: "goods", label: "Товар" },
  { id: "money", label: "Деньги" },
  { id: "hr", label: "Кадры" },
  { id: "brands", label: "Бренды" },
  { id: "homonyms", label: "Омонимы" },
  { id: "training", label: "Обучение" },
];

const CAT_LABEL = Object.fromEntries(CATS.map((c) => [c.id, c.label]));

const ENTRIES = [
  { abbr: "СПК", full: "Старший продавец-консультант", cat: "roles", use: "Руководитель смены / точки. Раньше — «управляющий магазином»" },
  { abbr: "РТЗ", full: "Работник торгового зала", cat: "roles", use: "Выкладка, пополнение, жёлтые ценники. В регламентах роль есть, буквальной расшифровки нет" },
  { abbr: "ПК", full: "Продавец-консультант или персональный компьютер", cat: "homonyms", use: "«Премия СПК и ПК» = человек; «ПК на зарядке» = техника" },
  { abbr: "ОМ", full: "Основной менеджер", cat: "roles", use: "Закреплён за контрагентом; отвечает за ПДЗ и документы" },
  { abbr: "РОП", full: "Руководитель отдела продаж", cat: "roles", use: "Активирует индивидуальные соглашения в 1С" },
  { abbr: "HR", full: "Отдел персонала", cat: "hr", use: "Подбор, графики, опросы в Ленте Б24" },
  { abbr: "Ю.Л.", full: "Юридическое лицо", cat: "roles", use: "Клиент-организация: доверенность, УПД, СФ" },
  { abbr: "Ф.Л.", full: "Физическое лицо", cat: "roles", use: "Клиент без юрлица" },
  { abbr: "РЦ", full: "Распределительный центр", cat: "logistics", use: "Тимуровцев, 1а, стр. 8; между магазинами товар только через РЦ" },
  { abbr: "ТТ", full: "Торговая точка", cat: "logistics", use: "Магазин назначения на маркировке грузоместа" },
  { abbr: "ИМ", full: "Интернет-магазин", cat: "systems", use: "Монитор заказов ИМ: сборка → оплата → выдача 1 раз → СФ" },
  { abbr: "ТСД", full: "Терминал сбора данных", cat: "logistics", use: "Приёмка, перемещения, ценники, «Проверка крючков». Вечером — на зарядку" },
  { abbr: "кросс-докинг", full: "Транзит товара через РЦ", cat: "logistics", use: "Прямых перемещений магазин → магазин нет" },
  { abbr: "обезличка", full: "Груз без маркировки", cat: "logistics", use: "Риск потери на РЦ" },
  { abbr: "ВП", full: "Валовая прибыль или внутреннее перемещение", cat: "homonyms", use: "«% от ВП» = прибыль; «заявка на ВП / брак» = документ" },
  { abbr: "ВП (склад)", full: "Внутреннее перемещение", cat: "logistics", use: "Заявка по браку / уценке; номер в чат «Уценка»" },
  { abbr: "ГСМ", full: "Горюче-смазочные материалы", cat: "goods", use: "Предпродажная подготовка инструмента и техники" },
  { abbr: "УТ 11", full: "1С:Управление торговлей 11", cat: "systems", use: "Основная база; клиент — через Помощник продаж" },
  { abbr: "Б24", full: "Битрикс24", cat: "systems", use: "Задачи, Лента, база знаний crm.gvozditut.ru" },
  { abbr: "ЭДО", full: "Электронный документооборот", cat: "systems", use: "С покупателями — КОНТУР; GUID в карточку юрлица" },
  { abbr: "GUID", full: "Идентификатор участника ЭДО", cat: "systems", use: "Спросить при регистрации контрагента" },
  { abbr: "КОНТУР", full: "Оператор ЭДО", cat: "systems", use: "Система ЭДО с клиентами по инструкции компании" },
  { abbr: "min-max", full: "Помощник закупок min-max.pro", cat: "systems", use: "Мин-макс, акции, наличие, сток 180+" },
  { abbr: "SC", full: "SkillCup", cat: "systems", use: "Корпоративное обучение и тесты" },
  { abbr: "VK Teams", full: "Корпоративный мессенджер", cat: "systems", use: "Чаты «Выручка», «Уценка», «Логистика»" },
  { abbr: "ИНО", full: "Код услуги объекта в Сберинкассации", cat: "systems", use: "Из памятки бухгалтерии; отдельно инкассация и размен" },
  { abbr: "ККТ", full: "Контрольно-кассовая техника", cat: "docs", use: "Кассовая дисциплина, Z-отчёт" },
  { abbr: "УПД", full: "Универсальный передаточный документ", cat: "docs", use: "В день отгрузки; подпись в том же месяце" },
  { abbr: "СФ", full: "Счёт-фактура", cat: "docs", use: "Только от проведённой реализации; к выдаче ИМ обязательна" },
  { abbr: "КСФ", full: "Корректировочный счёт-фактура", cat: "docs", use: "Отправлять из 1С, не файлом с компьютера" },
  { abbr: "ТТН", full: "Товарно-транспортная накладная", cat: "docs", use: "Пакет поставщика вместе с УПД и СФ" },
  { abbr: "ЗК", full: "Заказ клиента", cat: "docs", use: "Срок жизни 14 дней; учитывается при закреплении ОМ" },
  { abbr: "Z-отчёт", full: "Z-отчёт кассы", cat: "docs", use: "С актом инвентаризации ДС за прошлый месяц" },
  { abbr: "Т-13", full: "Форма табеля учёта рабочего времени", cat: "hr", use: "Табели магазинов, РЦ и логистики" },
  { abbr: "Б/П", full: "Без печати", cat: "docs", use: "На УПД, если ИП покупателя без печати забирает лично" },
  { abbr: "ИНН", full: "Идентификационный номер налогоплательщика", cat: "docs", use: "Обязателен: из него номер договора. ЮЛ 10 знаков, ИП 12" },
  { abbr: "КПП", full: "Код причины постановки на учёт", cat: "docs", use: "Нужен у юрлица вместе с ИНН" },
  { abbr: "ОГРН", full: "Основной государственный регистрационный номер", cat: "docs", use: "Подтягивается «Заполнить по ИНН»" },
  { abbr: "Промторг", full: "ООО «Промторг»", cat: "docs", use: "Одна из двух организаций отгрузки; печать = организация" },
  { abbr: "ИП Пафнутьева", full: "ИП Пафнутьева Е.П.", cat: "docs", use: "Вторая организация отгрузки; касса «ИП Евгения Павловна»" },
  { abbr: "СТМ", full: "Собственная торговая марка", cat: "brands", use: "MIKA, TORRA, INALL" },
  { abbr: "MIKA", full: "Бренд СТМ", cat: "brands", use: "Расходники, химия, рулетки, электроды, теплоносители" },
  { abbr: "TORRA", full: "Бренд СТМ", cat: "brands", use: "В каталоге и тесте продавцов вместе с MIKA / INALL" },
  { abbr: "INALL", full: "Бренд СТМ", cat: "brands", use: "В том числе аккумуляторы с посадкой LXT" },
  { abbr: "TEH", full: "Бренд электроинструмента (ТЕН)", cat: "brands", use: "Не СТМ; эксклюзивный импорт, сервис в Тюмени" },
  { abbr: "SKU", full: "Stock Keeping Unit — позиция ассортимента", cat: "goods", use: "Единица учёта в каталоге и на полке" },
  { abbr: "НО", full: "Неснижаемый остаток", cat: "goods", use: "Заявка на увеличение через таблицу мин-макс" },
  { abbr: "мин-макс", full: "Минимальный и максимальный остаток", cat: "goods", use: "Еженедельно у СПК, чтобы товар был на полке" },
  { abbr: "180+", full: "Товар без продаж более 180 дней", cat: "goods", use: "Неликвид; доля не выше 15%, иначе режется премия" },
  { abbr: "KVI", full: "Key Value Items — мониторинговые товары", cat: "goods", use: "Цена на уровне конкурентов; можно отойти от планового ВП" },
  { abbr: "АКБ", full: "Аккумуляторная батарея", cat: "goods", use: "В карточках: «с АКБ» / «без АКБ»" },
  { abbr: "ЗУ", full: "Зарядное устройство", cat: "goods", use: "Часто «без АКБ и ЗУ»" },
  { abbr: "LXT", full: "Платформа аккумуляторов Makita LXT", cat: "goods", use: "Посадка для тушек TEH / INALL" },
  { abbr: "тушка", full: "Инструмент без аккумулятора", cat: "goods", use: "Корпус под АКБ платформы LXT" },
  { abbr: "пересорт", full: "Учтён / пробит не тот товар", cat: "goods", use: "Частая причина минуса на остатках" },
  { abbr: "пустые крючки", full: "Дыры на выкладке при остатке на складе", cat: "goods", use: "Задача пн и чт; шаблон ТСД «Проверка крючков»" },
  { abbr: "минус", full: "Отрицательный остаток", cat: "goods", use: "Продали то, чего нет в учёте; ≥ 2 раз/нед., к концу месяца — 0" },
  { abbr: "ТО", full: "Товарооборот", cat: "money", use: "Аналитика СПК: вчера, категории, цель дня" },
  { abbr: "ВП (прибыль)", full: "Валовая прибыль", cat: "money", use: "5% от ВП магазину; 3% если отгружают клиента ОМ офиса" },
  { abbr: "ДС", full: "Денежные средства", cat: "money", use: "Поступление ДС; акт инвентаризации ДС" },
  { abbr: "ЗП", full: "Заработная плата", cat: "money", use: "Ведомости в офис за 3 дня" },
  { abbr: "ПДЗ", full: "Просроченная дебиторская задолженность", cat: "money", use: "После закрепления — зона ОМ" },
  { abbr: "KPI", full: "Ключевые показатели", cat: "money", use: "ТО, конверсия, средний чек, 180+, минусы" },
  { abbr: "средний чек", full: "Выручка / число чеков", cat: "money", use: "Рычаг кассира: сопутствующие и корзина у кассы" },
  { abbr: "ОТ", full: "Охрана труда", cat: "hr", use: "Инструктаж в день 1, журнал" },
  { abbr: "ТБ", full: "Техника безопасности", cat: "hr", use: "В блоке ОТ / ПБ / ГО" },
  { abbr: "ПБ", full: "Пожарная безопасность", cat: "hr", use: "Зал, склад, хозпомещения" },
  { abbr: "ГО", full: "Гражданская оборона", cat: "hr", use: "Инструктаж СПК / новичков" },
  { abbr: "ПВТР", full: "Правила внутреннего трудового распорядка", cat: "hr", use: "День 1 адаптации" },
  { abbr: "КТ", full: "Коммерческая тайна", cat: "hr", use: "Продажи, прибыль, ЗП, поставщики, персональные данные" },
  { abbr: "ТМЦ", full: "Товарно-материальные ценности", cat: "hr", use: "Сохранность товара и денег, инвентаризации" },
  { abbr: "ОС", full: "Обратная связь (реже — операционная система)", cat: "homonyms", use: "«ОС смене / отделу закупа» = фидбек" },
  { abbr: "ТК РФ", full: "Трудовой кодекс РФ", cat: "hr", use: "Перерыв 1 ч/смену (ст. 108), не входит в рабочее время" },
  { abbr: "ТСЗ", full: "Тогда — Сегодня — Завтра", cat: "training", use: "Матрица разбора ситуации в SkillCup" },
  { abbr: "ТАП", full: "Тезис — Аргументация — Поддержка", cat: "training", use: "Логико-речевое доказательство" },
  { abbr: "SMART", full: "Specific, Measurable, Achievable, Relevant, Time-bound", cat: "training", use: "Критерии цели" },
  { abbr: "ПВА", full: "Поливинилацетат", cat: "training", use: "Клей; товарный курс, не процесс компании" },
  { abbr: "EI / EQ", full: "Эмоциональный интеллект / коэффициент", cat: "training", use: "Софт-скиллы в SkillCup" },
  { abbr: "Помощник продаж", full: "Экран 1С для клиента и продажи", cat: "systems", use: "Через него регистрируем клиента в УТ 11" },
  { abbr: "корзина распродаж", full: "Прикассовая зона акционного товара", cat: "goods", use: "Не путать с акционным стеллажом в зале" },
  { abbr: "первичка", full: "УПД, накладные, доверенности, чеки подотчёта", cat: "docs", use: "Передавать в офис по срокам регламента СПК" },
];

let cat = "all";
let query = "";

const catsEl = document.getElementById("cats");
const rowsEl = document.getElementById("rows");
const emptyEl = document.getElementById("empty");
const countEl = document.getElementById("count");
const totalEl = document.getElementById("stat-total");
const qEl = document.getElementById("q");

totalEl.textContent = String(ENTRIES.length);

CATS.forEach((c) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = c.label;
  btn.dataset.id = c.id;
  if (c.id === "all") btn.classList.add("on");
  btn.addEventListener("click", () => {
    cat = c.id;
    document.querySelectorAll("#cats button").forEach((b) => b.classList.toggle("on", b.dataset.id === cat));
    render();
  });
  catsEl.appendChild(btn);
});

qEl.addEventListener("input", () => {
  query = qEl.value.trim().toLowerCase();
  render();
});

function matches(entry) {
  if (cat !== "all" && entry.cat !== cat) return false;
  if (!query) return true;
  return `${entry.abbr} ${entry.full} ${entry.use}`.toLowerCase().includes(query);
}

function render() {
  const list = ENTRIES.filter(matches);
  rowsEl.innerHTML = "";
  list.forEach((e) => {
    const tr = document.createElement("tr");
    if (e.cat === "homonyms") tr.className = "warn";
    tr.innerHTML = `<td>${e.abbr}</td><td>${e.full}</td><td>${CAT_LABEL[e.cat]}</td><td>${e.use}</td>`;
    rowsEl.appendChild(tr);
  });
  emptyEl.classList.toggle("hidden", list.length > 0);
  countEl.textContent = `${list.length} из ${ENTRIES.length}`;
}

render();
