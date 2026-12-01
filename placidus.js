function findSoulCentersList(degObj) {
    const list = ["Солнце","Луна","Меркурий","Венера","Марс","Юпитер","Сатурн","Уран","Нептун","Плутон"];
    let nextP = {};
    list.forEach(p => { nextP[p] = RULERS[getSignName(degObj[p])]; });

    let centers = [];
    let seenNodes = new Set();

    list.forEach(start => {
        let vis = [], curr = start;
        while (!vis.includes(curr)) { vis.push(curr); curr = nextP[curr]; }
        let cycle = vis.slice(vis.indexOf(curr));
        let key = [...cycle].sort().join("-");
        if (!seenNodes.has(key)) {
            seenNodes.add(key);
            centers.push(cycle);
        }
    });
    return centers;
}

function calcPlacidus(dateUTC, lat, lon) {
    const jd_ut = (dateUTC.getTime() / 86400000) + 2440587.5;
    const T = (jd_ut - 2451545.0) / 36525.0;

    const Omega = norm360(125.04452 - 1934.136261 * T);
    const L_sun = norm360(280.4665 + 36000.7698 * T);
    const L_moon = norm360(218.3165 + 481267.8813 * T);
    const dPsi = (-17.20 * Math.sin(Omega * RAD) - 1.32 * Math.sin(2 * L_sun * RAD) - 0.23 * Math.sin(2 * L_moon * RAD) + 0.21 * Math.sin(2 * Omega * RAD)) / 3600;
    const dEps = (9.20 * Math.cos(Omega * RAD) + 0.57 * Math.cos(2 * L_sun * RAD) + 0.10 * Math.cos(2 * L_moon * RAD) - 0.09 * Math.cos(2 * Omega * RAD)) / 3600;

    const eps0 = 23.439291111 - (46.836769 * T - 0.0001831 * T * T + 0.00200340 * T * T * T) / 3600 - 0.00022;
    const eps = (eps0 + dEps) * RAD;
    const gmst = norm360(280.46061837 + 360.98564736629 * (jd_ut - 2451545.0) + 0.000387933 * T * T);
    const gast = norm360(gmst + dPsi * Math.cos(eps));
    const ramc = norm360(gast + lon - 0.00055);
    const rRad = ramc * RAD, lRad = lat * RAD;

    const mc = norm360(Math.atan2(Math.sin(rRad), Math.cos(rRad) * Math.cos(eps)) * DEG);
    const asc = norm360(Math.atan2(Math.cos(rRad), -(Math.sin(rRad) * Math.cos(eps) + Math.tan(lRad) * Math.sin(eps))) * DEG);

    if (Math.abs(lat) >= 66) {
        let eq = {};
        for (let i = 1; i <= 12; i++) eq["h" + i] = norm360(asc + (i - 1) * 30);
        return eq;
    }

    function cusp(f, offset) {
        let ra = norm360(ramc + offset);
        for (let i = 0; i < 50; i++) {
            const decl = Math.atan(Math.tan(eps) * Math.sin(ra * RAD));
            const ad = Math.asin(Math.max(-0.9999, Math.min(0.9999, Math.tan(lRad) * Math.tan(decl)))) * DEG;
            ra = norm360(ramc + offset + f * ad);
        }
        return norm360(Math.atan2(Math.sin(ra * RAD), Math.cos(ra * RAD) * Math.cos(eps)) * DEG);
    }

    const h11 = cusp(1/3, 30);
    const h12 = norm360(cusp(2/3, 60) - 2 / 3600);
    const h2 = cusp(2/3, 120);
    const h3 = cusp(1/3, 150);

    return {
        h1: asc, h2: h2, h3: h3, h4: norm360(mc + 180), h5: norm360(h11 + 180), h6: norm360(h12 + 180),
        h7: norm360(asc + 180), h8: norm360(h2 + 180), h9: norm360(h3 + 180), h10: mc, h11: h11, h12: h12
    };
}

function getHouseForLon(lon, c) {
    const arr = [c.h1, c.h2, c.h3, c.h4, c.h5, c.h6, c.h7, c.h8, c.h9, c.h10, c.h11, c.h12];
    for (let i = 0; i < 12; i++) {
        let s = arr[i], e = arr[(i + 1) % 12];
        if (s < e ? (lon >= s && lon < e) : (lon >= s || lon < e)) return i + 1;
    }
    return 1;
}

function findMajorAspects(natalDeg, transitDeg, centerPlanets = []) {
    const now = new Date();
    const yesterdayDeg = getPlanetDegrees(new Date(now.getTime() - 86400000));

    const NATAL_SPHERE = {
        "Солнце": "вашу самооценку, уверенность в себе и желание проявляться",
        "Луна": "ваше душевное спокойствие, чувство безопасности, сон и эмоции",
        "Меркурий": "ваши мысли, нервную систему, общение, работу с информацией и договоренности",
        "Венера": "вашу личную жизнь, отношения, ощущение своей ценности и финансовый комфорт",
        "Марс": "вашу энергию, волю, решительность и способность действовать без выгорания",
        "Юпитер": "ваши амбиции, планы на масштаб, авторитет и веру в будущее",
        "Сатурн": "ваш внутренний стержень, карьеру, ответственность и привычный порядок в жизни",
        "Уран": "вашу потребность в свободе, резкие перемены и привычный уклад",
        "Нептун": "ваши мечты, интуицию, доверие миру и душевную тонкость",
        "Плутон": "вашу внутреннюю силу, контроль над ситуацией и способность справляться со стрессом"
    };

    const TRANSIT_FEEL = {
        "Плутон": "устраивает глубокую чистку: безжалостно убирает всё, что изжило себя, даже если страшно это отпускать",
        "Сатурн": "устраивает проверку на прочность: требует взрослого подхода, терпения и наведения порядка, убирая иллюзии",
        "Уран": "встряхивает и ломает привычный сценарий: подталкивает к резким решениям, свободе и обновлению",
        "Нептун": "размывает привычные ориентиры: может давать ощущение тумана, усталости и заставляет искать более глубокий смысл",
        "Юпитер": "подсвечивает и усиливает всё происходящее, подталкивая вас выйти за привычные рамки и расти"
    };

    const ASP = [
        { deg: 0, name: "Соединение", type: "tense", hint: "Сейчас здесь запускается совершенно новый этап — по-старому уже не будет." },
        { deg: 60, name: "Секстиль", type: "harm", hint: "Хороший момент, чтобы сделать шаг навстречу переменам — пространство само открывает дверь." },
        { deg: 90, name: "Квадрат", type: "tense", hint: "Отсюда и внутренний дискомфорт: обстоятельства буквально вынуждают вас выйти из зоны комфорта и поступить иначе." },
        { deg: 120, name: "Трин", type: "harm", hint: "Здесь у вас сейчас есть скрытый ресурс и поддержка — дела решаются легче, если не тормозить себя." },
        { deg: 180, name: "Оппозиция", type: "tense", hint: "Вас словно тянет в две разные стороны: важно найти баланс между «хочу для себя» и «надо для других»." }
    ];

    let found = [];
    ["Юпитер", "Сатурн", "Уран", "Нептун", "Плутон"].forEach(tp => {
        ["Солнце", "Луна", "Меркурий", "Венера", "Марс", "Юпитер", "Сатурн", "Уран", "Нептун", "Плутон"].forEach(np => {
            const isOuterToOuter = ["Уран", "Нептун", "Плутон"].includes(tp) && ["Уран", "Нептун", "Плутон"].includes(np);
            const orbLimit = (np === "Солнце" || np === "Луна" || tp === "Юпитер") ? 2.0 : 1.5;

            let diff = Math.abs(transitDeg[tp] - natalDeg[np]);
            if (diff > 180) diff = 360 - diff;

            let diffPrev = Math.abs(yesterdayDeg[tp] - natalDeg[np]);
            if (diffPrev > 180) diffPrev = 360 - diffPrev;

            ASP.forEach(a => {
                if (isOuterToOuter && a.type === "harm") return;
                const orb = Math.abs(diff - a.deg);
                if (orb <= orbLimit) {
                    const orbPrev = Math.abs(diffPrev - a.deg);
                    const phase = (orb < orbPrev) ? "сейчас на пике ⚡" : "постепенно отпускает";
                    const hitsCore = centerPlanets.includes(np) && a.type === "tense";

                    found.push({
                        text: `
                            ${hitsCore ? '<div style="color:#fda4af; font-weight:bold; font-size:12px; margin-bottom:4px;">🔥 ЗАДЕТО ЯДРО ВАШЕЙ ЛИЧНОСТИ (ПЛАНЕТА ЦЕНТРА)</div>' : ''}
                            <strong>${tp} → на ваш ${np}</strong> <span style="color:#94a3b8; font-size:12px;">(${a.name}, ${phase})</span><br>
                            Сейчас транзитный ${tp} напрямую влияет на <strong>${NATAL_SPHERE[np]}</strong>. Он ${TRANSIT_FEEL[tp]}. ${a.hint}
                        `,
                        type: a.type,
                        hitsCore: hitsCore,
                        orb: orb
                    });
                }
            });
        });
    });

    return found.sort((x, y) => (y.hitsCore - x.hitsCore) || (x.orb - y.orb));
}
