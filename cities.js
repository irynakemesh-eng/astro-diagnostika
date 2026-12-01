const ATLAS_BASE = [
    { name: "Мосты", region: "Гродненская область", cc: "BY", lat: 53.414167, lon: 24.539167 },
    { name: "Мосты", region: "Тверская область", cc: "RU", lat: 56.113611, lon: 32.518056 },
    { name: "Мосты", region: "Минская область", cc: "BY", lat: 53.681944, lon: 28.591667 },
    { name: "Мосты", region: "Витебская область", cc: "BY", lat: 55.284722, lon: 29.883333 },
    { name: "Мосты", region: "Самарская область", cc: "RU", lat: 53.308333, lon: 51.316667 },
    { name: "Мосты", region: "Черниговская область", cc: "UA", lat: 51.321944, lon: 32.891667 },
    { name: "Гродно", region: "Гродненская область", cc: "BY", lat: 53.669444, lon: 23.813056 },
    { name: "Минск", region: "Минская область", cc: "BY", lat: 53.900556, lon: 27.558889 },
    { name: "Брест", region: "Брестская область", cc: "BY", lat: 52.097500, lon: 23.734167 },
    { name: "Гомель", region: "Гомельская область", cc: "BY", lat: 52.434444, lon: 30.975278 },
    { name: "Витебск", region: "Витебская область", cc: "BY", lat: 55.190278, lon: 30.204722 },
    { name: "Могилев", region: "Могилевская область", cc: "BY", lat: 53.894444, lon: 30.330556 },
    { name: "Лида", region: "Гродненская область", cc: "BY", lat: 53.888056, lon: 25.299722 },
    { name: "Волковыск", region: "Гродненская область", cc: "BY", lat: 53.156111, lon: 24.451389 },
    { name: "Слоним", region: "Гродненская область", cc: "BY", lat: 53.086944, lon: 25.316389 },
    { name: "Барановичи", region: "Брестская область", cc: "BY", lat: 53.132778, lon: 26.013889 },
    { name: "Москва", region: "Москва", cc: "RU", lat: 55.755833, lon: 37.617222 },
    { name: "Санкт-Петербург", region: "Санкт-Петербург", cc: "RU", lat: 59.934167, lon: 30.335000 },
    { name: "Киев", region: "Киевская область", cc: "UA", lat: 50.450000, lon: 30.523333 },
    { name: "Алматы", region: "Алматы", cc: "KZ", lat: 43.222000, lon: 76.851200 },
    { name: "Астана", region: "Астана", cc: "KZ", lat: 51.169400, lon: 71.449100 },
    { name: "Варшава", region: "Мазовецкое воеводство", cc: "PL", lat: 52.229722, lon: 21.011667 },
    { name: "Вильнюс", region: "Вильнюсский уезд", cc: "LT", lat: 54.687222, lon: 25.279722 }
];

async function searchPlacesList(query) {
    const q = query.trim().toLowerCase().replace(/ё/g, "е");
    if (!q) return [];
    let results = ATLAS_BASE.filter(c => c.name.toLowerCase().replace(/ё/g, "е").startsWith(q));

    // Живой поиск по всему миру (Photon API)
    try {
        const res = await fetch(`https://komoot.io{encodeURIComponent(query)}&limit=7&lang=ru`);
        const data = await res.json();
        if (data && data.features) {
            data.features.forEach(f => {
                const p = f.properties;
                const [lon, lat] = f.geometry.coordinates;
                if (p.name) {
                    results.push({
                        name: p.name,
                        region: p.state || p.county || p.country || "",
                        cc: (p.countrycode || "").toUpperCase(),
                        lat: lat,
                        lon: lon
                    });
                }
            });
        }
    } catch (e) {}

    const unique = [];
    const seen = new Set();
    results.forEach(item => {
        const key = `${item.name}-${item.region}-${item.cc}`;
        if (!seen.has(key)) { seen.add(key); unique.push(item); }
    });
    return unique.slice(0, 10);
}

// Исторический часовой пояс для СНГ/мира с фолбэком
async function resolveHistoricalTimezone(lat, lon, cc, dateStr) {
    const [y, m, d] = dateStr.split("-").map(Number);
    // Уточнение для Беларуси/Украины/РФ в переходные годы (1991-2014) и СССР (1981-1990)
    const isSummer = (m > 3 && m < 10) || (m === 3 && d >= 25) || (m === 10 && d <= 25);
    if (cc === "BY") {
        if (y >= 2011) return 3;
        if (y >= 1991) return isSummer ? 3 : 2;
        if (y >= 1981) return isSummer ? 4 : 3;
        return 3;
    }
    if (cc === "UA") {
        if (y >= 1991) return isSummer ? 3 : 2;
        if (y >= 1981) return isSummer ? 4 : 3;
        return 3;
    }
    if (cc === "RU" && Math.abs(lon - 37.6) < 12) {
        if (y >= 2014) return 3;
        if (y >= 2011) return 4;
        return isSummer ? 4 : 3;
    }

    // Запрос к TimeAPI для остальных стран и современных дат
    try {
        const res = await fetch(`https://timeapi.io{lat}&longitude=${lon}`);
        const data = await res.json();
        if (data && data.currentUtcOffset && typeof data.currentUtcOffset.seconds === "number") {
            return data.currentUtcOffset.seconds / 3600;
        }
    } catch (e) {}

    return Math.round(lon / 15);
}

async function getCityFromInput(inputId, dateStr) {
    const input = document.getElementById(inputId);
    if (!input) return null;

    if (!input.dataset.lat && input.value.trim()) {
        const found = await searchPlacesList(input.value);
        if (found.length) {
            const first = found[0];
            input.dataset.lat = first.lat;
            input.dataset.lon = first.lon;
            input.dataset.cc = first.cc;
            input.dataset.title = `${first.name}${first.region ? ", " + first.region : ""}${first.cc ? ", " + first.cc : ""}`;
        }
    }

    const lat = parseFloat(input.dataset.lat);
    const lon = parseFloat(input.dataset.lon);
    if (isNaN(lat) || isNaN(lon)) return null;

    const cc = input.dataset.cc || "";
    const title = input.dataset.title || input.value;
    const tz = await resolveHistoricalTimezone(lat, lon, cc, dateStr);
    return { lat, lon, cc, title, tz };
}

function setupCityAutocomplete(inputId, dropdownId) {
    const input = document.getElementById(inputId);
    const box = document.getElementById(dropdownId);
    let timer = null;

    function selectItem(item) {
        const fullTitle = `${item.name}${item.region ? ", " + item.region : ""}${item.cc ? ", " + item.cc : ""}`;
        input.value = fullTitle;
        input.dataset.lat = item.lat;
        input.dataset.lon = item.lon;
        input.dataset.cc = item.cc;
        input.dataset.title = fullTitle;
        box.style.display = "none";
    }

    input.addEventListener("input", () => {
        delete input.dataset.lat;
        clearTimeout(timer);
        timer = setTimeout(async () => {
            const list = await searchPlacesList(input.value);
            if (!list.length) { box.style.display = "none"; return; }
            box.innerHTML = list.map((item, idx) => {
                const coords = `${fmtCoord(item.lat, "с.ш.", "ю.ш.")}, ${fmtCoord(item.lon, "в.д.", "з.д.")}`;
                return `<div class="city-opt" data-idx="${idx}">
                    <strong>${item.name}</strong>, ${item.region} <b>(${item.cc})</b>
                    <small style="display:block;color:#94a3b8;font-size:11px;">${coords}</small>
                </div>`;
            }).join("");
            box.style.display = "block";
            box.querySelectorAll(".city-opt").forEach(el => {
                el.onclick = () => selectItem(list[parseInt(el.dataset.idx, 10)]);
            });
        }, 250);
    });

    document.addEventListener("click", (e) => {
        if (!input.contains(e.target) && !box.contains(e.target)) box.style.display = "none";
    });
}

window.addEventListener("DOMContentLoaded", () => {
    setupCityAutocomplete("birthCity", "birthCityList");
    setupCityAutocomplete("currentCity", "currentCityList");
});
