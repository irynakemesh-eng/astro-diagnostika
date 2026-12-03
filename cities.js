const ATLAS_BASE = [
    // Беларусь
    { name: "Мосты", region: "Гродненская область", cc: "BY", lat: 53.414167, lon: 24.539167, tzName: "Europe/Minsk" },
    { name: "Гродно", region: "Гродненская область", cc: "BY", lat: 53.669444, lon: 23.813056, tzName: "Europe/Minsk" },
    { name: "Минск", region: "Минская область", cc: "BY", lat: 53.900556, lon: 27.558889, tzName: "Europe/Minsk" },
    { name: "Брест", region: "Брестская область", cc: "BY", lat: 52.097500, lon: 23.734167, tzName: "Europe/Minsk" },
    { name: "Гомель", region: "Гомельская область", cc: "BY", lat: 52.434444, lon: 30.975278, tzName: "Europe/Minsk" },
    { name: "Витебск", region: "Витебская область", cc: "BY", lat: 55.190278, lon: 30.204722, tzName: "Europe/Minsk" },
    { name: "Могилев", region: "Могилевская область", cc: "BY", lat: 53.894444, lon: 30.330556, tzName: "Europe/Minsk" },
    { name: "Лида", region: "Гродненская область", cc: "BY", lat: 53.888056, lon: 25.299722, tzName: "Europe/Minsk" },
    { name: "Волковыск", region: "Гродненская область", cc: "BY", lat: 53.156111, lon: 24.451389, tzName: "Europe/Minsk" },
    { name: "Слоним", region: "Гродненская область", cc: "BY", lat: 53.086944, lon: 25.316389, tzName: "Europe/Minsk" },
    { name: "Барановичи", region: "Брестская область", cc: "BY", lat: 53.132778, lon: 26.013889, tzName: "Europe/Minsk" },
    { name: "Пинск", region: "Брестская область", cc: "BY", lat: 52.122900, lon: 26.095100, tzName: "Europe/Minsk" },
    { name: "Кобрин", region: "Брестская область", cc: "BY", lat: 52.213800, lon: 24.356400, tzName: "Europe/Minsk" },
    { name: "Бобруйск", region: "Могилевская область", cc: "BY", lat: 53.138400, lon: 29.221400, tzName: "Europe/Minsk" },
    { name: "Борисов", region: "Минская область", cc: "BY", lat: 54.227900, lon: 28.505000, tzName: "Europe/Minsk" },
    { name: "Солигорск", region: "Минская область", cc: "BY", lat: 52.787600, lon: 27.541500, tzName: "Europe/Minsk" },
    { name: "Молодечно", region: "Минская область", cc: "BY", lat: 54.316700, lon: 26.850000, tzName: "Europe/Minsk" },
    { name: "Жодино", region: "Минская область", cc: "BY", lat: 54.100000, lon: 28.350000, tzName: "Europe/Minsk" },
    { name: "Слуцк", region: "Минская область", cc: "BY", lat: 53.027400, lon: 27.559700, tzName: "Europe/Minsk" },
    { name: "Новополоцк", region: "Витебская область", cc: "BY", lat: 55.531800, lon: 28.598700, tzName: "Europe/Minsk" },
    { name: "Полоцк", region: "Витебская область", cc: "BY", lat: 55.487900, lon: 28.785600, tzName: "Europe/Minsk" },
    { name: "Орша", region: "Витебская область", cc: "BY", lat: 54.508100, lon: 30.417200, tzName: "Europe/Minsk" },
    { name: "Мозырь", region: "Гомельская область", cc: "BY", lat: 52.049500, lon: 29.245600, tzName: "Europe/Minsk" },
    { name: "Жлобин", region: "Гомельская область", cc: "BY", lat: 52.892600, lon: 30.024000, tzName: "Europe/Minsk" },
    { name: "Светлогорск", region: "Гомельская область", cc: "BY", lat: 52.632900, lon: 29.738900, tzName: "Europe/Minsk" },
    { name: "Речица", region: "Гомельская область", cc: "BY", lat: 52.361700, lon: 30.391600, tzName: "Europe/Minsk" },
    { name: "Новогрудок", region: "Гродненская область", cc: "BY", lat: 53.600000, lon: 25.833300, tzName: "Europe/Minsk" },
    { name: "Сморгонь", region: "Гродненская область", cc: "BY", lat: 54.479800, lon: 26.395700, tzName: "Europe/Minsk" },
    { name: "Ошмяны", region: "Гродненская область", cc: "BY", lat: 54.422200, lon: 25.936100, tzName: "Europe/Minsk" },
    { name: "Щучин", region: "Гродненская область", cc: "BY", lat: 53.601400, lon: 24.746500, tzName: "Europe/Minsk" },
    // Россия, Украина, Казахстан, Кавказ, Средняя Азия
    { name: "Москва", region: "Москва", cc: "RU", lat: 55.755833, lon: 37.617222, tzName: "Europe/Moscow" },
    { name: "Санкт-Петербург", region: "Санкт-Петербург", cc: "RU", lat: 59.934167, lon: 30.335000, tzName: "Europe/Moscow" },
    { name: "Калининград", region: "Калининградская область", cc: "RU", lat: 54.710400, lon: 20.452200, tzName: "Europe/Kaliningrad" },
    { name: "Новосибирск", region: "Новосибирская область", cc: "RU", lat: 55.008400, lon: 82.935700, tzName: "Asia/Novosibirsk" },
    { name: "Екатеринбург", region: "Свердловская область", cc: "RU", lat: 56.838900, lon: 60.605700, tzName: "Asia/Yekaterinburg" },
    { name: "Казань", region: "Татарстан", cc: "RU", lat: 55.796100, lon: 49.106400, tzName: "Europe/Moscow" },
    { name: "Нижний Новгород", region: "Нижегородская область", cc: "RU", lat: 56.326900, lon: 44.005900, tzName: "Europe/Moscow" },
    { name: "Челябинск", region: "Челябинская область", cc: "RU", lat: 55.164400, lon: 61.436800, tzName: "Asia/Yekaterinburg" },
    { name: "Самара", region: "Самарская область", cc: "RU", lat: 53.195900, lon: 50.100200, tzName: "Europe/Samara" },
    { name: "Ростов-на-Дону", region: "Ростовская область", cc: "RU", lat: 47.235700, lon: 39.701500, tzName: "Europe/Moscow" },
    { name: "Краснодар", region: "Краснодарский край", cc: "RU", lat: 45.035500, lon: 38.975300, tzName: "Europe/Moscow" },
    { name: "Сочи", region: "Краснодарский край", cc: "RU", lat: 43.585500, lon: 39.723100, tzName: "Europe/Moscow" },
    { name: "Воронеж", region: "Воронежская область", cc: "RU", lat: 51.672000, lon: 39.184300, tzName: "Europe/Moscow" },
    { name: "Смоленск", region: "Смоленская область", cc: "RU", lat: 54.781800, lon: 32.040100, tzName: "Europe/Moscow" },
    { name: "Владивосток", region: "Приморский край", cc: "RU", lat: 43.115500, lon: 131.885500, tzName: "Asia/Vladivostok" }
    ,{ name: "Киев", region: "Киевская область", cc: "UA", lat: 50.450000, lon: 30.523333, tzName: "Europe/Kyiv" },
    { name: "Львов", region: "Львовская область", cc: "UA", lat: 49.839700, lon: 24.029700, tzName: "Europe/Kyiv" },
    { name: "Одесса", region: "Одесская область", cc: "UA", lat: 46.482500, lon: 30.723300, tzName: "Europe/Kyiv" },
    { name: "Харьков", region: "Харьковская область", cc: "UA", lat: 49.993500, lon: 36.230400, tzName: "Europe/Kyiv" },
    { name: "Днепр", region: "Днепропетровская область", cc: "UA", lat: 48.464700, lon: 35.046200, tzName: "Europe/Kyiv" },
    { name: "Алматы", region: "Алматы", cc: "KZ", lat: 43.222000, lon: 76.851200, tzName: "Asia/Almaty" },
    { name: "Астана", region: "Астана", cc: "KZ", lat: 51.169400, lon: 71.449100, tzName: "Asia/Almaty" },
    { name: "Ташкент", region: "Ташкент", cc: "UZ", lat: 41.299500, lon: 69.240100, tzName: "Asia/Tashkent" },
    { name: "Бишкек", region: "Бишкек", cc: "KG", lat: 42.874600, lon: 74.569800, tzName: "Asia/Bishkek" },
    { name: "Тбилиси", region: "Тбилиси", cc: "GE", lat: 41.715100, lon: 44.827100, tzName: "Asia/Tbilisi" },
    { name: "Батуми", region: "Аджария", cc: "GE", lat: 41.616800, lon: 41.636700, tzName: "Asia/Tbilisi" },
    { name: "Ереван", region: "Ереван", cc: "AM", lat: 40.179200, lon: 44.499100, tzName: "Asia/Yerevan" },
    { name: "Баку", region: "Баку", cc: "AZ", lat: 40.409300, lon: 49.867100, tzName: "Asia/Baku" },
    // Европа и Ближний Восток
    { name: "Варшава", region: "Мазовецкое воеводство", cc: "PL", lat: 52.229722, lon: 21.011667, tzName: "Europe/Warsaw" },
    { name: "Краков", region: "Малопольское воеводство", cc: "PL", lat: 50.064700, lon: 19.945000, tzName: "Europe/Warsaw" },
    { name: "Вроцлав", region: "Нижнесилезское воеводство", cc: "PL", lat: 51.107900, lon: 17.038500, tzName: "Europe/Warsaw" },
    { name: "Гданьск", region: "Поморское воеводство", cc: "PL", lat: 54.352000, lon: 18.646600, tzName: "Europe/Warsaw" },
    { name: "Белосток", region: "Подляское воеводство", cc: "PL", lat: 53.132500, lon: 23.168800, tzName: "Europe/Warsaw" },
    { name: "Вильнюс", region: "Вильнюсский уезд", cc: "LT", lat: 54.687222, lon: 25.279722, tzName: "Europe/Vilnius" },
    { name: "Каунас", region: "Каунасский уезд", cc: "LT", lat: 54.898500, lon: 23.903600, tzName: "Europe/Vilnius" },
    { name: "Рига", region: "Рига", cc: "LV", lat: 56.949600, lon: 24.105200, tzName: "Europe/Riga" },
    { name: "Таллин", region: "Харьюмаа", cc: "EE", lat: 59.437000, lon: 24.753600, tzName: "Europe/Tallinn" },
    { name: "Берлин", region: "Берлин", cc: "DE", lat: 52.520000, lon: 13.405000, tzName: "Europe/Berlin" },
    { name: "Мюнхен", region: "Бавария", cc: "DE", lat: 48.135100, lon: 11.582000, tzName: "Europe/Berlin" },
    { name: "Франкфурт", region: "Гессен", cc: "DE", lat: 50.110900, lon: 8.682100, tzName: "Europe/Berlin" },
    { name: "Гамбург", region: "Гамбург", cc: "DE", lat: 53.551100, lon: 9.993700, tzName: "Europe/Berlin" },
    { name: "Париж", region: "Иль-де-Франс", cc: "FR", lat: 48.856600, lon: 2.352200, tzName: "Europe/Paris" },
    { name: "Ницца", region: "Прованс", cc: "FR", lat: 43.710200, lon: 7.262000, tzName: "Europe/Paris" },
    { name: "Лондон", region: "Англия", cc: "GB", lat: 51.507400, lon: -0.127800, tzName: "Europe/London" },
    { name: "Рим", region: "Лацио", cc: "IT", lat: 41.902800, lon: 12.496400, tzName: "Europe/Rome" },
    { name: "Милан", region: "Ломбардия", cc: "IT", lat: 45.464200, lon: 9.190000, tzName: "Europe/Rome" },
    { name: "Мадрид", region: "Мадрид", cc: "ES", lat: 40.416800, lon: -3.703800, tzName: "Europe/Madrid" },
    { name: "Барселона", region: "Каталония", cc: "ES", lat: 41.385100, lon: 2.173400, tzName: "Europe/Madrid" },
    { name: "Малага", region: "Андалусия", cc: "ES", lat: 36.721300, lon: -4.421400, tzName: "Europe/Madrid" },
    { name: "Лиссабон", region: "Лиссабон", cc: "PT", lat: 38.722300, lon: -9.139300, tzName: "Europe/Lisbon" },
    { name: "Амстердам", region: "Северная Голландия", cc: "NL", lat: 52.367600, lon: 4.904100, tzName: "Europe/Amsterdam" },
    { name: "Брюссель", region: "Брюссель", cc: "BE", lat: 50.850300, lon: 4.351700, tzName: "Europe/Brussels" },
    { name: "Цюрих", region: "Цюрих", cc: "CH", lat: 47.376900, lon: 8.541700, tzName: "Europe/Zurich" },
    { name: "Прага", region: "Прага", cc: "CZ", lat: 50.075500, lon: 14.437800, tzName: "Europe/Prague" },
    { name: "Вена", region: "Вена", cc: "AT", lat: 48.208200, lon: 16.373800, tzName: "Europe/Vienna" },
    { name: "Будапешт", region: "Будапешт", cc: "HU", lat: 47.497900, lon: 19.040200, tzName: "Europe/Budapest" },
    { name: "Белград", region: "Белград", cc: "RS", lat: 44.786600, lon: 20.448900, tzName: "Europe/Belgrade" },
    { name: "Афины", region: "Аттика", cc: "GR", lat: 37.983800, lon: 23.727500, tzName: "Europe/Athens" },
    { name: "Лимасол", region: "Лимасол", cc: "CY", lat: 34.678600, lon: 33.041300, tzName: "Asia/Nicosia" },
    { name: "Стамбул", region: "Стамбул", cc: "TR", lat: 41.008200, lon: 28.978400, tzName: "Europe/Istanbul" },
    { name: "Анталья", region: "Анталья", cc: "TR", lat: 36.896900, lon: 30.713300, tzName: "Europe/Istanbul" },
    { name: "Дубай", region: "Дубай", cc: "AE", lat: 25.204800, lon: 55.270800, tzName: "Asia/Dubai" },
    { name: "Абу-Даби", region: "Абу-Даби", cc: "AE", lat: 24.453900, lon: 54.377300, tzName: "Asia/Dubai" },
    { name: "Тель-Авив", region: "Тель-Авив", cc: "IL", lat: 32.085300, lon: 34.781800, tzName: "Asia/Jerusalem" },
    // Америка, Азия, Австралия
    { name: "Нью-Йорк", region: "Нью-Йорк", cc: "US", lat: 40.712778, lon: -74.006111, tzName: "America/New_York" },
    { name: "Вашингтон", region: "Округ Колумбия", cc: "US", lat: 38.907200, lon: -77.036900, tzName: "America/New_York" },
    { name: "Лос-Анджелес", region: "Калифорния", cc: "US", lat: 34.052200, lon: -118.243700, tzName: "America/Los_Angeles" },
    { name: "Сан-Франциско", region: "Калифорния", cc: "US", lat: 37.774900, lon: -122.419400, tzName: "America/Los_Angeles" },
    { name: "Чикаго", region: "Иллинойс", cc: "US", lat: 41.878100, lon: -87.629800, tzName: "America/Chicago" },
    { name: "Майами", region: "Флорида", cc: "US", lat: 25.761700, lon: -80.191800, tzName: "America/New_York" },
    { name: "Бостон", region: "Массачусетс", cc: "US", lat: 42.360100, lon: -71.058900, tzName: "America/New_York" },
    { name: "Сиэтл", region: "Вашингтон", cc: "US", lat: 47.606200, lon: -122.332100, tzName: "America/Los_Angeles" },
    { name: "Хьюстон", region: "Техас", cc: "US", lat: 29.760400, lon: -95.369800, tzName: "America/Chicago" },
    { name: "Торонто", region: "Онтарио", cc: "CA", lat: 43.653200, lon: -79.383200, tzName: "America/Toronto" },
    { name: "Ванкувер", region: "Британская Колумбия", cc: "CA", lat: 49.282700, lon: -123.120700, tzName: "America/Vancouver" },
    { name: "Токио", region: "Токио", cc: "JP", lat: 35.676200, lon: 139.650300, tzName: "Asia/Tokyo" },
    { name: "Сеул", region: "Сеул", cc: "KR", lat: 37.566500, lon: 126.978000, tzName: "Asia/Seoul" },
    { name: "Пекин", region: "Пекин", cc: "CN", lat: 39.904200, lon: 116.407400, tzName: "Asia/Shanghai" },
    { name: "Шанхай", region: "Шанхай", cc: "CN", lat: 31.230400, lon: 121.473700, tzName: "Asia/Shanghai" },
    { name: "Бангкок", region: "Бангкок", cc: "TH", lat: 13.756300, lon: 100.501800, tzName: "Asia/Bangkok" },
    { name: "Пхукет", region: "Пхукет", cc: "TH", lat: 7.880400, lon: 98.392300, tzName: "Asia/Bangkok" },
    { name: "Денпасар (Бали)", region: "Бали", cc: "ID", lat: -8.670500, lon: 115.212600, tzName: "Asia/Makassar" },
    { name: "Сингапур", region: "Сингапур", cc: "SG", lat: 1.352100, lon: 103.819800, tzName: "Asia/Singapore" },
    { name: "Сидней", region: "Новый Южный Уэльс", cc: "AU", lat: -33.868800, lon: 151.209300, tzName: "Australia/Sydney" },
    { name: "Мельбурн", region: "Виктория", cc: "AU", lat: -37.813600, lon: 144.963100, tzName: "Australia/Melbourne" }
];
async function searchPlacesList(query) {
    const raw = query.trim().replace(/^(д\.|дер\.|аг\.|с\.|пос\.|пгт\.|село|деревня|агрогородок)\s*/i, "");
    const q = raw.toLowerCase().replace(/ё/g, "е").replace(/-/g, " ");
    if (q.length < 2) return [];

    // 1. Мгновенный поиск по встроенной базе городов
    let results = ATLAS_BASE.filter(c =>
        c.name.toLowerCase().replace(/ё/g, "е").replace(/-/g, " ").startsWith(q)
    );

    // 2. Главный поисковик деревень, агрогородков и хуторов — ArcGIS World Geocoder (работает без блокировок в BY/RU)
    const reqArcGIS = fetch(`https://arcgis.com{encodeURIComponent(raw)}&category=Populated%20Place&langCode=ru&maxLocations=10&f=json`)
        .then(r => r.ok ? r.json() : null)
        .then(data => {
            if (!data || !Array.isArray(data.candidates)) return [];
            return data.candidates.map(c => {
                const parts = (c.address || "").split(",").map(s => s.trim());
                const placeName = parts[0] || raw;
                const regionText = parts.slice(1).join(", ");
                return {
                    name: placeName,
                    region: regionText,
                    cc: "",
                    lat: c.location.y,
                    lon: c.location.x,
                    tzName: ""
                };
            });
        }).catch(() => []);

    // 3. Мировая база городов Open-Meteo (GeoNames)
    const reqOpenMeteo = fetch(`https://open-meteo.com{encodeURIComponent(raw)}&count=8&language=ru&format=json`)
        .then(r => r.ok ? r.json() : null)
        .then(data => {
            if (!data || !Array.isArray(data.results)) return [];
            return data.results.map(p => ({
                name: p.name,
                region: [p.admin2, p.admin1, p.country].filter(Boolean).join(", "),
                cc: (p.country_code || "").toUpperCase(),
                lat: p.latitude,
                lon: p.longitude,
                tzName: p.timezone || ""
            }));
        }).catch(() => []);

    // 4. Резервный поиск деревень OpenStreetMap Nominatim
    const reqNominatim = fetch(`https://openstreetmap.org{encodeURIComponent(raw)}&format=json&addressdetails=1&limit=8&accept-language=ru`)
        .then(r => r.ok ? r.json() : null)
        .then(data => {
            if (!Array.isArray(data)) return [];
            return data.map(item => {
                const addr = item.address || {};
                const placeName = addr.village || addr.hamlet || addr.town || addr.city || addr.suburb || item.name;
                const regionText = [addr.district || addr.county, addr.state, addr.country].filter(Boolean).join(", ");
                return placeName ? {
                    name: placeName,
                    region: regionText,
                    cc: (addr.country_code || "").toUpperCase(),
                    lat: parseFloat(item.lat),
                    lon: parseFloat(item.lon),
                    tzName: ""
                } : null;
            }).filter(Boolean);
        }).catch(() => []);

    const [resArc, resOM, resNom] = await Promise.all([reqArcGIS, reqOpenMeteo, reqNominatim]);
    results = results.concat(resArc, resOM, resNom);

    const unique = [];
    const seen = new Set();
    results.forEach(item => {
        const key = `${item.name.toLowerCase()}-${(item.region || "").toLowerCase()}`;
        if (!seen.has(key)) { seen.add(key); unique.push(item); }
    });
    return unique.slice(0, 15);
}

async function resolveHistoricalTimezone(lat, lon, cc, dateStr, tzName) {
    const [y, m, d] = dateStr.split("-").map(Number);
    const isSummer = (m > 3 && m < 10) || (m === 3 && d >= 25) || (m === 10 && d <= 25);

    // Определяем Беларусь по коду или координатам (51°..56.2° с.ш., 23.1°..32.8° в.д.)
    const isBelarus = (cc === "BY") || (lat >= 51.2 && lat <= 56.2 && lon >= 23.1 && lon <= 32.8);
    if (isBelarus) {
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

    if (tzName) {
        try {
            const testDate = new Date(`${dateStr}T12:00:00Z`);
            const parts = new Intl.DateTimeFormat("en-US", {
                timeZone: tzName,
                timeZoneName: "shortOffset"
            }).formatToParts(testDate);
            const offsetPart = parts.find(p => p.type === "timeZoneName");
            if (offsetPart && offsetPart.value) {
                const match = offsetPart.value.match(/GMT([+-]\d+)(?::(\d+))?/);
                if (match) {
                    const hrs = parseInt(match[1], 10);
                    const mins = match[2] ? parseInt(match[2], 10) / 60 : 0;
                    return hrs >= 0 ? hrs + mins : hrs - mins;
                }
                if (offsetPart.value === "GMT" || offsetPart.value === "UTC") return 0;
            }
        } catch (e) {}
    }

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
            input.dataset.tzname = first.tzName || "";
            input.dataset.title = `${first.name}${first.region ? ", " + first.region : ""}${first.cc ? " (" + first.cc + ")" : ""}`;
        }
    }

    const lat = parseFloat(input.dataset.lat);
    const lon = parseFloat(input.dataset.lon);
    if (isNaN(lat) || isNaN(lon)) return null;

    const cc = input.dataset.cc || "";
    const tzName = input.dataset.tzname || "";
    const title = input.dataset.title || input.value;
    const tz = await resolveHistoricalTimezone(lat, lon, cc, dateStr, tzName);
    return { lat, lon, cc, title, tz };
}

function setupCityAutocomplete(inputId, dropdownId) {
    const input = document.getElementById(inputId);
    const box = document.getElementById(dropdownId);
    let timer = null;

    function selectItem(item) {
        const fullTitle = `${item.name}${item.region ? ", " + item.region : ""}${item.cc ? " (" + item.cc + ")" : ""}`;
        input.value = fullTitle;
        input.dataset.lat = item.lat;
        input.dataset.lon = item.lon;
        input.dataset.cc = item.cc;
        input.dataset.tzname = item.tzName || "";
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
                    <strong>${item.name}</strong>${item.region ? ", " + item.region : ""} ${item.cc ? "<b>(" + item.cc + ")</b>" : ""}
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
