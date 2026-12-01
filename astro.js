const ZODIAC = ["Овен", "Телец", "Близнецы", "Рак", "Лев", "Дева", "Весы", "Скорпион", "Стрелец", "Козерог", "Водолей", "Рыбы"];
const RULERS = {
    "Овен": "Марс", "Телец": "Венера", "Близнецы": "Меркурий", "Рак": "Луна",
    "Лев": "Солнце", "Дева": "Меркурий", "Весы": "Венера", "Скорпион": "Плутон",
    "Стрелец": "Юпитер", "Козерог": "Сатурн", "Водолей": "Уран", "Рыбы": "Нептун"
};

const CITIES_DB = {
    "мосты": { lat: 53.412, lon: 24.538, tz: 3, name: "Мосты, Беларусь" },
    "минск": { lat: 53.900, lon: 27.566, tz: 3, name: "Минск, Беларусь" },
    "гродно": { lat: 53.669, lon: 23.813, tz: 3, name: "Гродно, Беларусь" },
    "брест": { lat: 52.097, lon: 23.734, tz: 3, name: "Брест, Беларусь" },
    "гомель": { lat: 52.434, lon: 30.975, tz: 3, name: "Гомель, Беларусь" },
    "витебск": { lat: 55.190, lon: 30.204, tz: 3, name: "Витебск, Беларусь" },
    "могилев": { lat: 53.894, lon: 30.330, tz: 3, name: "Могилев, Беларусь" },
    "москва": { lat: 55.755, lon: 37.617, tz: 3, name: "Москва, Россия" },
    "санкт-петербург": { lat: 59.934, lon: 30.335, tz: 3, name: "Санкт-Петербург, Россия" }
};

const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;
function norm360(d) { return ((d % 360) + 360) % 360; }
function fmtDeg(lon) {
    const l = norm360(lon);
    const d = Math.floor(l % 30);
    const m = Math.floor(((l % 30) - d) * 60);
    return `${d}°${m < 10 ? '0'+m : m}' ${ZODIAC[Math.floor(l / 30)]}`;
}

// Высокоточные геоцентрические координаты (уравнение центра + возмущения)
function getPlanetDegrees(dateUTC) {
    const jd = (dateUTC.getTime() / 86400000) + 2440587.5;
    const d = jd - 2451543.5; // Эпоха 2000.0 Jan 0.0
    const T = (jd - 2451545.0) / 36525.0;

    function solveKepler(M, e) {
        let E = M + e * DEG * Math.sin(M * RAD) * (1.0 + e * Math.cos(M * RAD));
        for (let i = 0; i < 6; i++) {
            E = E - (E - e * DEG * Math.sin(E * RAD) - M) / (1 - e * Math.cos(E * RAD));
        }
        return E;
    }

    function helio(N, i, w, a, e, M) {
        const E = solveKepler(norm360(M), e);
        const xv = a * (Math.cos(E * RAD) - e);
        const yv = a * (Math.sqrt(1 - e * e) * Math.sin(E * RAD));
        const v = Math.atan2(yv, xv) * DEG;
        const r = Math.sqrt(xv * xv + yv * yv);
        const vw = (v + w) * RAD, Nr = N * RAD, ir = i * RAD;
        const xh = r * (Math.cos(Nr) * Math.cos(vw) - Math.sin(Nr) * Math.sin(vw) * Math.cos(ir));
        const yh = r * (Math.sin(Nr) * Math.cos(vw) + Math.cos(Nr) * Math.sin(vw) * Math.cos(ir));
        const zh = r * (Math.sin(vw) * Math.sin(ir));
        return { x: xh, y: yh, z: zh, r: r, v: v, w: w, N: N };
    }

    const earth = helio(0, 0, 282.9404 + 4.70935E-5 * d, 1.000000, 0.016709 - 1.151E-9 * d, 356.0470 + 0.9856002585 * d);
    const sunLon = norm360(Math.atan2(-earth.y, -earth.x) * DEG);

    function geo(p) {
        return norm360(Math.atan2(p.y - earth.y, p.x - earth.x) * DEG);
    }

    const merc = geo(helio(48.3313 + 3.24587E-5 * d, 7.0047 + 5.00E-8 * d, 29.1241 + 1.01444E-5 * d, 0.387098, 0.205635 + 5.59E-10 * d, 168.6562 + 4.0923344368 * d));
    const ven = geo(helio(76.6799 + 2.46590E-5 * d, 3.3946 + 2.75E-8 * d, 54.8910 + 1.38374E-5 * d, 0.723330, 0.006773 - 1.302E-9 * d, 48.0052 + 1.6021302244 * d));
    const mars = geo(helio(49.5574 + 2.11081E-5 * d, 1.8497 - 1.78E-8 * d, 286.5016 + 2.92961E-5 * d, 1.523688, 0.093405 + 2.516E-9 * d, 18.6021 + 0.5240207766 * d));

    const Mj = norm360(19.8950 + 0.0830853001 * d);
    const Ms = norm360(316.9670 + 0.0334442282 * d);
    const Mu = norm360(142.5905 + 0.011725806 * d);

    let jup = geo(helio(100.4542 + 2.76854E-5 * d, 1.3030 - 1.557E-7 * d, 273.8777 + 1.64505E-5 * d, 5.20256, 0.048498 + 4.469E-9 * d, Mj));
    jup = norm360(jup - 0.332 * Math.sin((2 * Mj - 5 * Ms - 67.6) * RAD) - 0.056 * Math.sin((2 * Mj - 2 * Ms + 21) * RAD) + 0.042 * Math.sin((3 * Mj - 5 * Ms + 21) * RAD));

    let sat = geo(helio(113.6634 + 2.38980E-5 * d, 2.4886 - 1.081E-7 * d, 339.3939 + 2.97661E-5 * d, 9.55475, 0.055546 - 9.499E-9 * d, Ms));
    sat = norm360(sat + 0.812 * Math.sin((2 * Mj - 5 * Ms - 67.6) * RAD) - 0.229 * Math.cos((2 * Mj - 4 * Ms - 2) * RAD) + 0.119 * Math.sin((Mj - 2 * Ms - 3) * RAD));

    let ura = geo(helio(74.0005 + 1.3978E-5 * d, 0.7733 + 1.9E-8 * d, 96.6612 + 3.0565E-5 * d, 19.18171 - 1.55E-8 * d, 0.047318 + 7.45E-9 * d, Mu));
    ura = norm360(ura + 0.040 * Math.sin((Ms - 2 * Mu + 6) * RAD) + 0.035 * Math.sin((Ms - 3 * Mu + 33) * RAD));

    const nep = geo(helio(131.7806 + 3.0173E-5 * d, 1.7700 - 2.55E-7 * d, 272.8461 - 6.027E-6 * d, 30.05826 + 3.313E-8 * d, 0.008606 + 2.15E-9 * d, 260.2471 + 0.005995147 * d));
    const plu = norm360(238.958 + 144.96 * T - 28.0 * Math.sin((238.958 + 144.96 * T) * RAD) * 0.18 + 3.8 * Math.cos((14.88 + 144.96 * T) * RAD));

    const Mm = norm360(115.3654 + 13.0649929509 * d);
    const Nm = norm360(125.1228 - 0.0529538083 * d);
    const wm = norm360(318.0634 + 0.1643573223 * d);
    const moonP = helio(Nm, 5.1454, wm, 60.2666, 0.054900, Mm);
    let moonLon = norm360(Math.atan2(moonP.y, moonP.x) * DEG);
    const D = norm360(Mm + wm + Nm - sunLon);
    const F = norm360(Mm + wm);
    moonLon = norm360(moonLon - 1.274 * Math.sin((Mm - 2 * D) * RAD) + 0.658 * Math.sin(2 * D * RAD) - 0.186 * Math.sin((356.047 + 0.9856 * d) * RAD) - 0.059 * Math.sin((2 * Mm - 2 * D) * RAD) - 0.057 * Math.sin((Mm - 2 * D + 356.047) * RAD) + 0.053 * Math.sin((Mm + 2 * D) * RAD) + 0.046 * Math.sin((2 * D - 356.047) * RAD) - 0.114 * Math.sin(2 * F * RAD));

    return { "Солнце": sunLon, "Луна": moonLon, "Меркурий": merc, "Венера": ven, "Марс": mars, "Юпитер": jup, "Сатурн": sat, "Уран": ura, "Нептун": nep, "Плутон": plu, "Раху": Nm };
}
// Поиск ВСЕХ центров Формулы Души (обитель + любые замкнутые циклы по цепочке диспозиторов)
function findAllSoulCenters(degObj) {
    const list = ["Солнце","Луна","Меркурий","Венера","Марс","Юпитер","Сатурн","Уран","Нептун","Плутон"];
    let nextPlanet = {};
    list.forEach(p => {
        const sign = ZODIAC[Math.floor(degObj[p] / 30)];
        nextPlanet[p] = RULERS[sign];
    });

    let inCenter = new Set();
    list.forEach(start => {
        let visited = [];
        let curr = start;
        while (!visited.includes(curr)) {
            visited.push(curr);
            curr = nextPlanet[curr];
        }
        // Всё, что входит в цикл начиная с curr — это Центр Формулы Души!
        const cycleStart = visited.indexOf(curr);
        for (let i = cycleStart; i < visited.length; i++) {
            inCenter.add(visited[i]);
        }
    });
    return Array.from(inCenter);
}

function calcPlacidus(dateUTC, lat, lon) {
    const jd = (dateUTC.getTime() / 86400000) + 2440587.5;
    const T = (jd - 2451545.0) / 36525.0;
    const eps = (23.439291 - 0.0130042 * T) * RAD;
    const gmst = norm360(280.46061837 + 360.98564736629 * (jd - 2451545.0));
    const ramc = norm360(gmst + lon);
    const ramcRad = ramc * RAD;
    const latRad = lat * RAD;

    const mc = norm360(Math.atan2(Math.sin(ramcRad), Math.cos(ramcRad) * Math.cos(eps)) * DEG);
    const asc = norm360(Math.atan2(Math.cos(ramcRad), -(Math.sin(ramcRad) * Math.cos(eps) + Math.tan(latRad) * Math.sin(eps))) * DEG);

    function placidusCusp(f, offset) {
        let ra = norm360(ramc + offset);
        for (let i = 0; i < 15; i++) {
            const decl = Math.asin(Math.sin(eps) * Math.sin(ra * RAD));
            const ad = Math.asin(Math.max(-0.999, Math.min(0.999, Math.tan(latRad) * Math.tan(decl))));
            ra = norm360(ramc + offset + f * (ad * DEG));
        }
        return norm360(Math.atan2(Math.sin(ra * RAD), Math.cos(ra * RAD) * Math.cos(eps)) * DEG);
    }

    const h11 = placidusCusp(1/3, 30);
    const h12 = placidusCusp(2/3, 60);
    const h2 = norm360(placidusCusp(-2/3, 120) + 180);
    const h3 = norm360(placidusCusp(-1/3, 150) + 180);

    return {
        1: asc, 2: h2, 3: h3, 4: norm360(mc + 180), 5: norm360(h11 + 180), 6: norm360(h12 + 180),
        7: norm360(asc + 180), 8: norm360(h2 + 180), 9: norm360(h3 + 180), 10: mc, 11: h11, 12: h12
    };
}

function getHouseForLon(lon, cusps) {
    for (let h = 1; h <= 12; h++) {
        let start = cusps[h], end = cusps[h === 12 ? 1 : h + 1];
        if (start < end) { if (lon >= start && lon < end) return h; }
        else { if (lon >= start || lon < end) return h; }
    }
    return 1;
}

function findMajorAspects(natalDeg, transitDeg) {
    const ASPECTS = [
        { deg: 0, name: "Соединение (0°)", type: "tense", desc: "мощный запуск и концентрация энергии" },
        { deg: 60, name: "Секстиль (60°)", type: "harm", desc: "окно новых возможностей, нужен ваш шаг" },
        { deg: 90, name: "Квадрат (90°)", type: "tense", desc: "кризис роста, давление и необходимость перемен" },
        { deg: 120, name: "Трин (120°)", type: "harm", desc: "поддержка обстоятельств и легкий поток" },
        { deg: 180, name: "Оппозиция (180°)", type: "tense", desc: "перетягивание каната, выбор между старым и новым" }
    ];
    let found = [];
    ["Юпитер", "Сатурн", "Уран", "Нептун", "Плутон"].forEach(tp => {
        ["Солнце", "Луна", "Меркурий", "Венера", "Марс", "Сатурн"].forEach(np => {
            let diff = Math.abs(transitDeg[tp] - natalDeg[np]);
            if (diff > 180) diff = 360 - diff;
            ASPECTS.forEach(asp => {
                if (Math.abs(diff - asp.deg) <= 3.0) {
                    found.push({
                        text: `Транзитный <strong>${tp}</strong> делает <strong>${asp.name}</strong> к вашему натальному <strong>${np}</strong> — ${asp.desc}.`,
                        type: asp.type
                    });
                }
            });
        });
    });
    return found;
}

async function runAnalysis() {
    const btn = document.getElementById("calcBtn");
    const dateVal = document.getElementById("birthDate").value;
    const timeVal = document.getElementById("birthTime").value || "12:00";
    const cityRaw = document.getElementById("birthCity").value.trim();
    const cityKey = cityRaw.toLowerCase();

    btn.innerText = "Рассчитываем точные эфемериды и дома...";
    btn.disabled = true;

    let lat = 53.412, lon = 24.538, tzOffset = 3, cityTitle = "Мосты, Беларусь";
    if (CITIES_DB[cityKey]) {
        lat = CITIES_DB[cityKey].lat;
        lon = CITIES_DB[cityKey].lon;
        tzOffset = CITIES_DB[cityKey].tz;
        cityTitle = CITIES_DB[cityKey].name;
    } else if (cityRaw) {
        try {
            const res = await fetch(`https://open-meteo.com{encodeURIComponent(cityRaw)}&count=1&language=ru&format=json`);
            const data = await res.json();
            if (data.results && data.results.length > 0) {
                lat = data.results.latitude;
                lon = data.results.longitude;
                tzOffset = Math.round(lon / 15) + 1;
                cityTitle = `${data.results.name} (${data.results.country || ""})`;
            }
        } catch (e) {}
    }

    const utcDate = new Date(new Date(`${dateVal}T${timeVal}:00Z`).getTime() - tzOffset * 3600000);
    const natalDeg = getPlanetDegrees(utcDate);
    const transitDeg = getPlanetDegrees(new Date());
    const cusps = calcPlacidus(utcDate, lat, lon);
    const centers = findAllSoulCenters(natalDeg);
    const centerStr = `${centers.join(", ")} (${centers.length} планет в центре)`;

    let housePlanets = { 2: [], 6: [], 8: [], 10: [] };
    ["Солнце","Луна","Меркурий","Венера","Марс","Юпитер","Сатурн","Уран","Нептун","Плутон"].forEach(p => {
        const h = getHouseForLon(natalDeg[p], cusps);
        if (housePlanets[h]) housePlanets[h].push(p);
    });

    const saturnHouse = getHouseForLon(natalDeg["Сатурн"], cusps);
    const trSaturnHouse = getHouseForLon(transitDeg["Сатурн"], cusps);
    const trPlutoHouse = getHouseForLon(transitDeg["Плутон"], cusps);

    document.getElementById("geoInfo").innerText = `Город: ${cityTitle} (${lat.toFixed(2)}° с.ш., ${lon.toFixed(2)}° в.д., UTC+${tzOffset}) | Асцендент: ${fmtDeg(cusps)}`;
    document.getElementById("coreData").innerHTML = `
        <div class="box"><small>Центр Формулы Души</small><strong>${centerStr}</strong></div>
        <div class="box"><small>Натальный Сатурн (Карьера)</small><strong>${fmtDeg(natalDeg["Сатурн"])} (${saturnHouse} дом)</strong></div>
        <div class="box"><small>Северный Узел (Вектор миссии)</small><strong>${fmtDeg(natalDeg["Раху"])} (${getHouseForLon(natalDeg["Раху"], cusps)} дом)</strong></div>
        <div class="box"><small>Транзит Сатурна и Плутона</small><strong>Сатурн в ${trSaturnHouse} доме, Плутон в ${trPlutoHouse} доме</strong></div>
    `;

    const names = { 2: "2 дом (Личные деньги и навыки)", 6: "6 дом (Работа и система)", 8: "8 дом (Кризис и трансформация)", 10: "10 дом (Статус и цель)" };
    document.getElementById("housesData").innerHTML =.map(h => {
        const sign = ZODIAC[Math.floor(cusps[h] / 30)];
        const pls = housePlanets[h].length ? `Планеты: ${housePlanets[h].join(", ")}` : "Пустой (через управителя)";
        return `<div class="box"><small>${names[h]}</small><strong>${fmtDeg(cusps[h])} (${sign})</strong><small style="margin-top:4px;">Управитель: ${RULERS[sign]} | ${pls}</small></div>`;
    }).join("");

    const aspects = findMajorAspects(natalDeg, transitDeg);
    document.getElementById("aspectsData").innerHTML = aspects.length
        ? aspects.map(a => `<div class="aspect-item aspect-${a.type}">${a.text}</div>`).join("")
        : `<div class="aspect-item">Точных жестких транзитных аспектов (до 3°) к личным планетам сейчас нет — перестройка идет через дома (Сатурн в ${trSaturnHouse} доме).</div>`;

    const sign2 = ZODIAC[Math.floor(cusps / 30)];
    const sign10 = ZODIAC[Math.floor(cusps / 30)];
    document.getElementById("synthesisText").innerHTML = `
        Ваш финансовый канал (2 дом в знаке <strong>${sign2}</strong>, управитель <strong>${RULERS[sign2]}</strong>) и вектор карьеры (10 дом в знаке <strong>${sign10}</strong>) сейчас проходят проверку: <strong>транзитный Сатурн идет по вашему ${trSaturnHouse} дому</strong>, а <strong>Плутон перестраивает ${trPlutoHouse} дом</strong>. 
        В Центре вашей Формулы Души сразу <strong>${centers.length} планет (${centers.join(", ")})</strong> — это мощный многогранный потенциал, где важно переключаться между ролями, а не застревать в одной.
    `;

    document.getElementById("practiceText").innerHTML = `
        1. <strong>Активация 2 дома (${sign2}):</strong> монетизируйте навыки через качества знака ${sign2} и управителя ${RULERS[sign2]}.<br>
        2. <strong>Разгрузка ${trSaturnHouse} дома (транзит Сатурна):</strong> наведите порядок в этой сфере на ближайшие 2 недели.<br>
        3. <strong>Опора на Центр Формулы (${centers.join(", ")}):</strong> используйте связку этих планет для поиска новых идей.
    `;

    document.getElementById("result").style.display = "block";
    btn.innerText = "Рассчитать карту и транзиты";
    btn.disabled = false;
}
