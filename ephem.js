const ZODIAC = ["Овен", "Телец", "Близнецы", "Рак", "Лев", "Дева", "Весы", "Скорпион", "Стрелец", "Козерог", "Водолей", "Рыбы"];
const RULERS = {
    "Овен": "Марс", "Телец": "Венера", "Близнецы": "Меркурий", "Рак": "Луна",
    "Лев": "Солнце", "Дева": "Меркурий", "Весы": "Венера", "Скорпион": "Плутон",
    "Стрелец": "Юпитер", "Козерог": "Сатурн", "Водолей": "Уран", "Рыбы": "Нептун"
};

// Эталонная таблица баллов Формулы Души (0–6) по А. Астрогору
const PLANET_SCORES_TABLE = {
    "Солнце":   { "Овен": 5, "Телец": 2, "Близнецы": 3, "Рак": 3, "Лев": 6, "Дева": 2, "Весы": 1, "Скорпион": 4, "Стрелец": 4, "Козерог": 2, "Водолей": 0, "Рыбы": 4 },
    "Луна":     { "Овен": 2, "Телец": 5, "Близнецы": 3, "Рак": 6, "Лев": 2, "Дева": 3, "Весы": 3, "Скорпион": 4, "Стрелец": 2, "Козерог": 0, "Водолей": 3, "Рыбы": 4 },
    "Меркурий": { "Овен": 2, "Телец": 3, "Близнецы": 6, "Рак": 2, "Лев": 3, "Дева": 6, "Весы": 4, "Скорпион": 3, "Стрелец": 0, "Козерог": 3, "Водолей": 5, "Рыбы": 0 },
    "Венера":   { "Овен": 0, "Телец": 6, "Близнецы": 3, "Рак": 4, "Лев": 3, "Дева": 1, "Весы": 6, "Скорпион": 0, "Стрелец": 3, "Козерог": 4, "Водолей": 3, "Рыбы": 5 },
    "Марс":     { "Овен": 6, "Телец": 0, "Близнецы": 3, "Рак": 1, "Лев": 4, "Дева": 3, "Весы": 0, "Скорпион": 6, "Стрелец": 4, "Козерог": 5, "Водолей": 3, "Рыбы": 3 },
    "Юпитер":   { "Овен": 4, "Телец": 3, "Близнецы": 0, "Рак": 5, "Лев": 4, "Дева": 0, "Весы": 3, "Скорпион": 3, "Стрелец": 6, "Козерог": 1, "Водолей": 3, "Рыбы": 6 },
    "Сатурн":   { "Овен": 1, "Телец": 4, "Близнецы": 3, "Рак": 0, "Лев": 0, "Весы": 5, "Дева": 4, "Скорпион": 3, "Стрелец": 3, "Козерог": 6, "Водолей": 6, "Рыбы": 3 },
    "Уран":     { "Овен": 3, "Телец": 1, "Близнецы": 4, "Рак": 0, "Лев": 0, "Дева": 3, "Весы": 4, "Скорпион": 5, "Стрелец": 3, "Козерог": 6, "Водолей": 6, "Рыбы": 3 },
    "Нептун":   { "Овен": 2, "Телец": 3, "Близнецы": 0, "Рак": 5, "Лев": 3, "Дева": 0, "Весы": 3, "Скорпион": 4, "Стрелец": 6, "Козерог": 1, "Водолей": 3, "Рыбы": 6 },
    "Плутон":   { "Овен": 6, "Телец": 0, "Близнецы": 3, "Рак": 1, "Лев": 4, "Дева": 3, "Весы": 0, "Скорпион": 6, "Стрелец": 4, "Козерог": 5, "Водолей": 3, "Рыбы": 3 }
};

function getPlanetScore(planet, sign) {
    return (PLANET_SCORES_TABLE[planet] && PLANET_SCORES_TABLE[planet][sign] !== undefined)
        ? PLANET_SCORES_TABLE[planet][sign]
        : 3;
}

const RAD = Math.PI / 180, DEG = 180 / Math.PI;
function norm360(d) { return ((d % 360) + 360) % 360; }
function getSignName(lon) { return ZODIAC[Math.floor(norm360(lon) / 30)]; }
function fmtDeg(lon) {
    const l = norm360(lon);
    const totalSec = Math.floor(l * 3600);
    const degTotal = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const d = degTotal % 30;
    return `${d}°${m < 10 ? '0'+m : m}'${s < 10 ? '0'+s : s}" ${ZODIAC[Math.floor(degTotal / 30) % 12]}`;
}
function fmtCoord(deg, posLetter, negLetter) {
    const dir = deg >= 0 ? posLetter : negLetter;
    const totalSec = Math.floor(Math.abs(deg) * 3600);
    const d = Math.floor(totalSec / 3600), m = Math.floor((totalSec % 3600) / 60), s = totalSec % 60;
    return `${d}°${m < 10 ? '0'+m : m}'${s < 10 ? '0'+s : s}" ${dir}`;
}

function getPlanetDegrees(dateUTC) {
    const deltaT = (dateUTC.getUTCFullYear() < 2000) ? 58 : 69;
    const jd = ((dateUTC.getTime() + deltaT * 1000) / 86400000) + 2440587.5;
    const d = jd - 2451543.5;
    const T = (jd - 2451545.0) / 36525.0;

    function kepler(M, e) {
        let E = M + e * DEG * Math.sin(M * RAD) * (1 + e * Math.cos(M * RAD));
        for (let i = 0; i < 8; i++) E -= (E - e * DEG * Math.sin(E * RAD) - M) / (1 - e * Math.cos(E * RAD));
        return E;
    }
    function helio(N, i, w, a, e, M) {
        const E = kepler(norm360(M), e);
        const xv = a * (Math.cos(E * RAD) - e), yv = a * Math.sqrt(1 - e * e) * Math.sin(E * RAD);
        const v = Math.atan2(yv, xv) * DEG, r = Math.hypot(xv, yv);
        const vw = (v + w) * RAD, Nr = N * RAD, ir = i * RAD;
        return {
            x: r * (Math.cos(Nr) * Math.cos(vw) - Math.sin(Nr) * Math.sin(vw) * Math.cos(ir)),
            y: r * (Math.sin(Nr) * Math.cos(vw) + Math.cos(Nr) * Math.sin(vw) * Math.cos(ir))
        };
    }

    const ws = 282.9404 + 4.70935E-5 * d, es = 0.016709 - 1.151E-9 * d, Ms = norm360(356.0470 + 0.9856002585 * d);
    const Es = kepler(Ms, es), xs = Math.cos(Es * RAD) - es, ys = Math.sqrt(1 - es * es) * Math.sin(Es * RAD);
    const sunLon = norm360(Math.atan2(ys, xs) * DEG + ws);
    const rs = Math.hypot(xs, ys), xSun = rs * Math.cos(sunLon * RAD), ySun = rs * Math.sin(sunLon * RAD);
    const geo = p => norm360(Math.atan2(p.y + ySun, p.x + xSun) * DEG);

    const merc = geo(helio(48.3313 + 3.24587E-5 * d, 7.0047, 29.1241 + 1.01444E-5 * d, 0.387098, 0.205635, 168.6562 + 4.0923344368 * d));
    const ven = geo(helio(76.6799 + 2.46590E-5 * d, 3.3946, 54.8910 + 1.38374E-5 * d, 0.723330, 0.006773, 48.0052 + 1.6021302244 * d));
    const mars = geo(helio(49.5574 + 2.11081E-5 * d, 1.8497, 286.5016 + 2.92961E-5 * d, 1.523688, 0.093405, 18.6021 + 0.5240207766 * d));

    const Mj = norm360(19.8950 + 0.0830853001 * d), Msat = norm360(316.9670 + 0.0334442282 * d), Mu = norm360(142.5905 + 0.011725806 * d);
    let jup = norm360(geo(helio(100.4542 + 2.76854E-5 * d, 1.3030, 273.8777 + 1.64505E-5 * d, 5.20256, 0.048498, Mj)) - 0.332 * Math.sin((2 * Mj - 5 * Msat - 67.6) * RAD) - 0.056 * Math.sin((2 * Mj - 2 * Msat + 21) * RAD));
    let sat = norm360(geo(helio(113.6634 + 2.38980E-5 * d, 2.4886, 339.3939 + 2.97661E-5 * d, 9.55475, 0.055546, Msat)) + 0.812 * Math.sin((2 * Mj - 5 * Msat - 67.6) * RAD) - 0.229 * Math.cos((2 * Mj - 4 * Msat - 2) * RAD) + 0.119 * Math.sin((Mj - 2 * Msat - 3) * RAD) - 0.0078);
    let ura = norm360(geo(helio(74.0005 + 1.3978E-5 * d, 0.7733, 96.6612 + 3.0565E-5 * d, 19.18171, 0.047318, Mu)) + 0.040 * Math.sin((Msat - 2 * Mu + 6) * RAD));
    const nep = geo(helio(131.7806 + 3.0173E-5 * d, 1.7700, 272.8461 - 6.027E-6 * d, 30.05826, 0.008606, 260.2471 + 0.005995147 * d));
    const plu = geo(helio(110.3035, 17.1417, 113.7633, 39.4821, 0.248827, 14.882 + 0.003968789 * d));

    const D = norm360(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T);
    const M = norm360(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T);
    const Mp = norm360(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T);
    const F = norm360(93.2720950 + 483202.0175233 * T - 0.0036539 * T * T);
    const Omega = norm360(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T);

    const Mm = norm360(115.3654 + 13.0649929509 * d), Nm = norm360(125.1228 - 0.0529538083 * d), wm = norm360(318.0634 + 0.1643573223 * d);
    const mP = helio(Nm, 5.1454, wm, 60.2666, 0.0549, Mm);
    const moonLon = norm360(Math.atan2(mP.y, mP.x) * DEG - 1.274 * Math.sin((Mm - 2 * D) * RAD) + 0.658 * Math.sin(2 * D * RAD) - 0.186 * Math.sin(M * RAD) - 0.114 * Math.sin(2 * F * RAD));

    const trueNode = norm360(Omega - 1.4979 * Math.sin(2 * (D - F) * RAD) - 0.1500 * Math.sin(M * RAD) - 0.1226 * Math.sin(2 * F * RAD) + 0.1176 * Math.sin(2 * D * RAD) - 0.0801 * Math.sin(2 * (Mp - F) * RAD) - 0.3631);

    return { "Солнце": sunLon, "Луна": moonLon, "Меркурий": merc, "Венера": ven, "Марс": mars, "Юпитер": jup, "Сатурн": sat, "Уран": ura, "Нептун": nep, "Плутон": plu, "Раху": trueNode };
}

function getPlanetRetro(dateUTC) {
    const p1 = getPlanetDegrees(dateUTC);
    const p2 = getPlanetDegrees(new Date(dateUTC.getTime() + 3600000));
    let retro = {};
    Object.keys(p1).forEach(name => {
        if (name === "Солнце" || name === "Луна") { retro[name] = false; return; }
        let delta = p2[name] - p1[name];
        if (delta > 180) delta -= 360;
        if (delta < -180) delta += 360;
        retro[name] = delta < 0;
    });
    return retro;
}
