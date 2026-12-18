let lastDiagnosticText = "";
const HOUSE_DETAILED_TEXTS = {
    1: "вашей личности, внешности и самоощущения. Меняется ваш взгляд на себя: старые роли, привычки и образ жизни становятся тесными. Появляется острое желание заявить о себе по-новому, сменить имидж или пересмотреть свои границы.",
    2: "личных денег, заработка и самооценки. Пространство проверяет, насколько вы цените себя и свой труд. Могут меняться источники дохода, привычный уровень трат, а старые способы зарабатывать начинают буксовать, подталкивая к росту.",
    3: "общения, обучения, документов и ближайшего окружения. Меняется круг контактов: с кем-то пути расходятся, приходят новые люди и информация. Много суеты, поездок, оформления бумаг или необходимости срочно осваивать новые навыки.",
    4: "дома, семьи, жилья и внутренней опоры. Перестройка касается самых базовых вещей — места жительства, ремонта, отношений с родителями или вашего внутреннего чувства безопасности. Хочется навести порядок в своем тылу.",
    5: "творчества, любви, детей и радости жизни. Идет переоценка того, что вас по-настоящему зажигает. Могут меняться сценарии в романтических отношениях, появляются новые задачи, связанные с детьми или запуском своего авторского проекта.",
    6: "работы, ежедневной рутины, режима и здоровья. Тело и рабочий график первыми сигнализируют, если вы тащите на себе лишнее. Приходится менять подход к работе, наводить порядок в делах и внимательнее относиться к своему самочувствию.",
    7: "отношений, брака, клиентов и делового партнерства. Главные уроки и перемены приходят через других людей. В паре или с партнерами всплывают скрытые вопросы: слабые связи проходят проверку на честность, а зрелые — выходят на новый уровень.",
    8: "глубокой трансформации, кризисов, чужих ресурсов и внутренних страхов. Это зона мощной перезагрузки: старое отмирает, чтобы освободить место новому. Могут остро вставать вопросы крупных финансов, кредитов, налогов или необходимости отпустить то, за что вы привыкли держаться.",
    9: "мировоззрения, больших целей, обучения и масштаба. Меняются ваши взгляды на жизнь, планы на будущее и авторитеты. Может тянуть в путешествия, переезд, получение глубоких знаний или выход в роль наставника и эксперта.",
    10: "карьеры, статуса, репутации и главных достижений. Решается вопрос «кто я в социуме и куда я иду». Возможна смена должности, профессии, пересмотр амбиций или необходимость взять на себя гораздо более серьезную ответственность.",
    11: "планов на будущее, друзей, единомышленников и онлайн-проектов. Меняются мечты и окружение: старые цели теряют актуальность, хочется больше свободы, свежего воздуха, выхода в интернет-пространство и объединения с людьми по духу.",
    12: "внутренней тишины, подсознания, завершения циклов и скрытых процессов. Внешняя активность может замедляться, возникает потребность побыть наедине с собой, разобраться в душе, отпустить старые обиды и закрыть затянувшиеся истории прошлого."
};

function toggleTimeInput() {
    const isUnknown = document.getElementById("unknownTime").checked;
    document.getElementById("birthTime").disabled = isUnknown;
    document.getElementById("currentCityBlock").style.display = isUnknown ? "none" : "block";
}

async function runAnalysis() {
    const dateVal = document.getElementById("birthDate").value;
    if (!dateVal) return alert("Укажите дату рождения!");
    const isUnknownTime = document.getElementById("unknownTime").checked;
    const timeVal = isUnknownTime ? "12:00" : (document.getElementById("birthTime").value || "12:00");
    const geoBirth = await getCityFromInput("birthCity", dateVal);
    if (!geoBirth) return alert("Выберите город рождения из выпадающего списка!");
    const todayStr = new Date().toISOString().slice(0, 10);
    const geoCurr = (!isUnknownTime && (await getCityFromInput("currentCity", todayStr))) || geoBirth;
    const { lat, lon, tz: tzOffset, title: cityTitle } = geoBirth;
    const utcDate = new Date(new Date(`${dateVal}T${timeVal}:00Z`).getTime() - tzOffset * 3600000);
    const natalDeg = getPlanetDegrees(utcDate);
    const natalRetro = (typeof getPlanetRetro === "function") ? getPlanetRetro(utcDate) : {};
    const transitDeg = getPlanetDegrees(new Date());
    const cusps = calcPlacidus(utcDate, lat, lon);
    const transitCusps = calcPlacidus(utcDate, geoCurr.lat, geoCurr.lon);
    const geoEl = document.getElementById("geoInfo");
    if (isUnknownTime) {
        geoEl.innerText = `Карта: ${dateVal} | ${cityTitle} (время рождения не указано — расчет без сетки домов)`;
    } else {
        geoEl.innerText = `Карта: ${cityTitle} (UTC${tzOffset >= 0 ? '+' + tzOffset : tzOffset}) | Локация сейчас: ${geoCurr.title} | Асцендент: ${fmtDeg(cusps.h1)}`;
    }

    // 1. Формула Души: Центры, Баллы и Ретроградность
    const centersList = findSoulCentersList(natalDeg);
    const centersText = centersList.map((c, idx) => {
        const formatted = c.map(p => `${p}${natalRetro[p] ? ' (R)' : ''}`);
        return `Центр ${idx + 1}: ${formatted.join(" ↔ ")}`;
    }).join("<br>");
    const allCenterPlanets = centersList.flat();
    const pDict = (typeof PLANET_FULL_DICT !== "undefined") ? PLANET_FULL_DICT : PLANET_ARCHETYPES;
    document.getElementById("centersSummary").innerHTML = `<small>Ваши центры Формулы Души (${centersList.length})</small><strong>${centersText}</strong>`;
    document.getElementById("centersDetail").innerHTML = allCenterPlanets.map(p => {
        const sign = getSignName(natalDeg[p]);
        const score = (typeof getPlanetScore === "function") ? getPlanetScore(p, sign) : null;
        const isRetro = natalRetro[p];
        const retroBadge = isRetro ? `<span class="badge badge-retro">R — кармическая проработка</span>` : "";
        let scoreBadge = "";
        if (score !== null) {
            const scoreNote = score === 0 ? " (нулёвка — зона особого роста)" : (score === 6 ? " (максимальная сила)" : "");
            scoreBadge = `<span class="badge badge-score">${score} балл.${scoreNote}</span>`;
        }
        return `<div class="planet-card">
            <div style="margin-bottom:6px;">
                <strong style="color:#fde68a; font-size:15px;">${p} в знаке ${sign}</strong>
                ${scoreBadge}${retroBadge}
            </div>
            <div style="font-size:14px; color:#e2e8f0;">${pDict[p]}</div>
        </div>`;
    }).join("");
    // 2. Транзиты медленных планет по домам (с объединением планет в одном доме)
    let activeHouses = [];
    let crisisAlerts = [];
    const housesSection = document.getElementById("housesSection");
    if (isUnknownTime) {
        housesSection.style.display = "none";
    } else {
        housesSection.style.display = "block";
        const slowPlanets = [
            {
                name: "Плутон",
                title: "Глубокая перезагрузка и снос лишнего",
                action: "<strong>Плутон:</strong> здесь уже невозможно жить по-старому — жизнь убирает то, что давно себя изжило, чтобы освободить место для вашей настоящей силы."
            },
            {
                name: "Сатурн",
                title: "Проверка на прочность и наведение порядка",
                action: "<strong>Сатурн:</strong> здесь сейчас требуется взрослость, терпение и четкие границы. Всё, что держалось на иллюзиях, проходит серьезный экзамен."
            },
            {
                name: "Уран",
                title: "Резкое обновление и выход из рамок",
                action: "<strong>Уран:</strong> здесь может возникать внутренний бунт, внезапные повороты и желание всё поменять, если вы застряли в рутине."
            },
            {
                name: "Нептун",
                title: "Переоценка смыслов и поиск глубины",
                action: "<strong>Нептун:</strong> здесь старые логические схемы перестают работать — может ощущаться туман или усталость, пока вы не нащупаете свой истинный отклик."
            },
            {
                name: "Юпитер",
                title: "Точка роста и расширения возможностей",
                action: "<strong>Юпитер:</strong> сюда сейчас направлено больше всего внимания и энергии — пространство подталкивает вас не мельчить и выходить на новый масштаб."
            }
        ];

        const SIGN_IN_PREP = {
            "Овен": "Овне", "Телец": "Тельце", "Близнецы": "Близнецах", "Рак": "Раке",
            "Лев": "Льве", "Дева": "Деве", "Весы": "Весах", "Скорпион": "Скорпионе",
            "Стрелец": "Стрельце", "Козерог": "Козероге", "Водолей": "Водолее", "Рыбы": "Рыбах"
        };

        const groupedByHouse = {};
        const houseOrder = [];

        slowPlanets.forEach(sp => {
            const h = getHouseForLon(transitDeg[sp.name], transitCusps);
            const sign = getSignName(transitDeg[sp.name]);
            activeHouses.push(h);

            if (!groupedByHouse[h]) {
                groupedByHouse[h] = [];
                houseOrder.push(h);
            }
            groupedByHouse[h].push({ ...sp, sign });
        });

        document.getElementById("transitsList").innerHTML = houseOrder.map(h => {
            const planetsInHouse = groupedByHouse[h];
            const isCrisisHouse = (h === 8 || h === 12);
            const planetNames = planetsInHouse.map(p => p.name);

            if (isCrisisHouse) {
                crisisAlerts.push(`<strong>${h} дом</strong> (${planetNames.join(", ")})`);
            }

            let cardTitle = "";
            if (planetsInHouse.length === 1) {
                cardTitle = `${h} дом — ${planetsInHouse[0].title}`;
            } else {
                const uniqueSigns = [...new Set(planetsInHouse.map(p => p.sign))];
                const joinedNames = planetNames.slice(0, -1).join(", ") + " и " + planetNames.slice(-1);
                if (uniqueSigns.length === 1) {
                    cardTitle = `${h} дом — ${joinedNames} в ${SIGN_IN_PREP[uniqueSigns[0]]}`;
                } else {
                    const namesWithSigns = planetsInHouse.map(p => `${p.name} в ${SIGN_IN_PREP[p.sign]}`);
                    cardTitle = `${h} дом — ${namesWithSigns.slice(0, -1).join(", ")} и ${namesWithSigns.slice(-1)}`;
                }
            }

            const badgesHtml = planetsInHouse.map(p =>
                `<span class="badge badge-score">${p.name} в знаке ${p.sign}</span>`
            ).join(" ");

            const actionsHtml = planetsInHouse.map(p =>
                `<div style="margin-top: 5px;">• ${p.action}</div>`
            ).join("");

            return `<div class="planet-card" style="border-left: 4px solid ${isCrisisHouse ? '#f43f5e' : '#f59e0b'};">
                <div style="margin-bottom:6px;">
                    <strong style="color:#fde68a; font-size:16px;">${cardTitle}</strong>
                    ${badgesHtml}
                    ${planetsInHouse.length > 1 ? '<span class="badge badge-retro">Двойной фокус внимания</span>' : ''}
                    ${isCrisisHouse ? '<span class="badge badge-retro">Зона глубокой пересборки</span>' : ''}
                </div>
                <div style="font-size:14px; color:#e2e8f0; margin-bottom:8px;">
                    <strong>Что происходит в этой сфере:</strong> Сейчас фокус направлен на тему ${HOUSE_DETAILED_TEXTS[h]}
                </div>
                <div style="font-size:13px; color:#94a3b8;">
                    ${actionsHtml}
                </div>
            </div>`;
        }).join("");

        const crisis8Sign = getSignName(cusps.h8), crisis12Sign = getSignName(cusps.h12);
        const totalSpheresWord = houseOrder.length === 5 ? "5 ключевых сфер" : `${houseOrder.length} ключевые сферы`;
        document.getElementById("crisisIntro").innerHTML = `
            Ниже — ${totalSpheresWord} вашей жизни, где прямо сейчас идут самые заметные внутренние и внешние перемены (расчет выполнен с учетом вашего текущего города):
            ${crisisAlerts.length ? `<br><span style="color:#fda4af;">⚠️ Сейчас задеты самые глубокие психологические дома (${crisisAlerts.join(" и ")}), поэтому внутри может ощущаться фоновая тревога, усталость или желание всё обнулить.</span>` : `<br>При этом ваши природные зоны глубокой трансформации связаны с <strong>8 домом</strong> (в знаке ${crisis8Sign}) и <strong>12 домом</strong> (в знаке ${crisis12Sign}).`}
        `;
    }

    // 3. Напряженные мажорные аспекты (живым человеческим языком)
    const allAspects = findMajorAspects(natalDeg, transitDeg, allCenterPlanets);
    const tenseAspects = allAspects.filter(a => a.type === "tense");
    const showAspects = tenseAspects.length ? tenseAspects : allAspects;
    document.getElementById("aspectsData").innerHTML = showAspects.length
        ? showAspects.map(a => `<div class="aspect-item ${a.hitsCore ? 'aspect-core' : ''}">${a.text}</div>`).join("")
        : `<div class="aspect-item" style="border-left-color:#f59e0b;">Прямо сейчас резких «ударных» аспектов к личным планетам нет — внутренний дискомфорт связан со сменой жизненных этапов по домам выше и вашими внутренними задачами.</div>`;

    // 4. Умная рекомендация услуги из Taplink
    const servicesList = (typeof MY_SERVICES !== "undefined") ? MY_SERVICES : [
        { id: "crisis", title: "Разбор точки трансформации и кризиса", desc: "Пошаговый план выхода из текущей турбулентности и транзитов.", houses: [1, 4, 8, 12] },
        { id: "money", title: "Финансы, предназначение и ядро личности", desc: "Как монетизировать планеты в центре Формулы Души и открыть денежный поток.", houses: [2, 6, 10, 11] },
        { id: "rel", title: "Отношения, партнерство и личные границы", desc: "Разбор сценариев в паре, поиск ресурсного партнера и выход из созависимости.", houses: [5, 7] },
        { id: "full", title: "Глубокий комплексный разбор на год", desc: "Полная диагностика Формулы Души + прогноз по всем сферам жизни.", houses: [3, 9] }
    ];
    const taplinkUrl = (typeof MY_TAPLINK_URL !== "undefined" && MY_TAPLINK_URL !== "https://taplink.cc") ? MY_TAPLINK_URL : "https://taplink.cc";
    let bestService = servicesList[0];
    let maxScore = -1;
    servicesList.forEach(srv => {
        const score = srv.houses.filter(h => activeHouses.includes(h)).length;
        if (score > maxScore) { maxScore = score; bestService = srv; }
    });
    document.getElementById("recommendText").innerHTML = `Судя по вашей карте, сейчас для вас наиболее актуален разбор: <strong>«${bestService.title}»</strong> (отмечен ниже).`;
    document.getElementById("taplinkMainBtn").href = taplinkUrl;
    document.getElementById("servicesGrid").innerHTML = servicesList.map(srv => {
        const isRec = (srv.id === bestService.id);
        return `<a href="${taplinkUrl}" target="_blank" class="service-card ${isRec ? 'service-rec' : ''}">
            ${isRec ? '<span class="rec-badge">Рекомендую по вашей карте</span><br>' : ''}
            <strong>${srv.title}</strong>
            <small style="display:block; color:#94a3b8; margin-top:4px;">${srv.desc}</small>
        </a>`;
    }).join("");

    // Текст для быстрого копирования клиентом при записи
    const coreStr = allCenterPlanets.map(p => `${p}${natalRetro[p] ? '(R)' : ''}`).join(", ");
    lastDiagnosticText = `Здравствуйте! Прошел(а) астро-диагностику на сайте:\n• Дата: ${dateVal}${isUnknownTime ? ' (время неизвестно)' : ', ' + timeVal}\n• Город рождения: ${cityTitle}\n• Ядро Формулы Души: ${coreStr}\n• Интересует: ${bestService.title}`;
    document.getElementById("result").style.display = "block";
    document.getElementById("result").scrollIntoView({ behavior: "smooth" });
}

function copyDiagnosticSummary() {
    if (!lastDiagnosticText) return;
    navigator.clipboard.writeText(lastDiagnosticText).then(() => {
        const btn = document.getElementById("copySummaryBtn");
        btn.innerText = "✅ Данные скопированы! Теперь вставьте их в сообщение в Taplink";
        setTimeout(() => { btn.innerText = "📋 Скопировать результаты диагностики для отправки"; }, 4000);
    });
}
