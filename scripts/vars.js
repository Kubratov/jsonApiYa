let mode;
let method;
let type;
let category;
let internalId;

let fields = {
    'internal-id': {
        'default': false,
        'random': false,
        'values': false,
        'visible': true,
        'path': 'data.id',
        'section': 'general-info-section',
    },
    'type': {
        'default': 'продажа',
        'random': false,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.type',
        'section': 'general-info-section'
    },
    'property-type': {
        'default': 'жилая',
        'random': false,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.propertyType',
        'section': 'general-info-section'
    },
    'category': {
        'default': 'квартира',
        'random': false,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            "квартира",
            "комната",
            "дом",
            "дача",
            "коттедж",
            "дом с участком",
            "участок",
            "часть дома",
            "таунхаус",
            "дуплекс",
            "гараж"
        ],
        'visible': true,
        'path': 'data.attributes.category',
        'section': 'general-info-section'
    },
    'garage-type': {
        'default': 'гараж',
        'random': [
            'гараж',
            'машиноместо',
            'бокс'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'гараж',
            'гараж',
            'машиноместо',
            'бокс'
        ],
        'visible': true,
        'path': 'data.attributes.garageType',
        'section': 'general-info-section'
    },
    'lot-number': {
        'default': null,
        'random': [
            10000,
            999999
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': null,
        'visible': true,
        'path': 'data.attributes.lotNumber',
        'section': 'general-info-section'
    },
    'cadastral-number': {
        'default': null,
        'random': [
            '77:01:0004012:156',
            '50:28:0030456:89',
            '16:42:0012301:512'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': null,
        'visible': true,
        'path': 'data.attributes.cadastralNumber',
        'section': 'general-info-section'
    },
    'url': {
        'default': null,
        'random': [
            'https://example.com/realty/kvartira-1-komn-45m-moskva-centr-12873',
            'https://dom.market.ru/offer/arenda-studii-sankt-peterburg-vasileostrovsky?id=904512',
            'https://housing.demo/flat/prodazha-3k-kvartiry-kazan-chistopolskaya-42-77120'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'visible': true,
        'path': 'data.attributes.url',
        'section': 'general-info-section'   
    },
    'creation-date': {
        'default': false,
        'random': [
            '2025-03-12T14:30:00+03:00',
            '2024-11-05T08:15:45+03:00',
            '2023-07-29T22:59:10+03:00'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.creationDate',
        'section': 'general-info-section'
    },
    'country': {
        'default': 'Россия',
        'random': false,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': 'Россия',
        'visible': true,
        'path': 'data.attributes.location.country',
        'section': 'location-section'
    },
    'region': {
        'default': "Алтайский край",
        'random': [
            "Алтайский край",
            "Амурская область",
            "Архангельская область",
            "Астраханская область",
            "Белгородская область",
            "Брянская область",
            "Владимирская область",
            "Волгоградская область",
            "Вологодская область",
            "Воронежская область",
            "г. Москва",
            "г. Санкт-Петербург",
            "Еврейская автономная область",
            "Забайкальский край",
            "Ивановская область",
            "Иркутская область",
            "Кабардино-Балкарская Республика",
            "Калининградская область",
            "Калужская область",
            "Камчатский край",
            "Карачаево-Черкесская Республика",
            "Кемеровская область",
            "Кировская область",
            "Костромская область",
            "Краснодарский край",
            "Красноярский край",
            "Курганская область",
            "Курская область",
            "Ленинградская область",
            "Липецкая область",
            "Магаданская область",
            "Московская область",
            "Мурманская область",
            "Нижегородская область",
            "Новгородская область",
            "Новосибирская область",
            "Омская область",
            "Оренбургская область",
            "Орловская область",
            "Пензенская область",
            "Пермский край",
            "Приморский край",
            "Псковская область",
            "Республика Адыгея",
            "Республика Алтай",
            "Республика Башкортостан",
            "Республика Бурятия",
            "Республика Дагестан",
            "Республика Ингушетия",
            "Республика Калмыкия",
            "Республика Карелия",
            "Республика Коми",
            "Республика Крым",
            "Республика Марий Эл",
            "Республика Мордовия",
            "Республика Саха (Якутия)",
            "Республика Северная Осетия — Алания",
            "Республика Татарстан",
            "Республика Тыва",
            "Республика Хакасия",
            "Ростовская область",
            "Рязанская область",
            "Самарская область",
            "Санкт-Петербург",
            "Саратовская область",
            "Сахалинская область",
            "Свердловская область",
            "Севастополь",
            "Смоленская область",
            "Ставропольский край",
            "Тамбовская область",
            "Тверская область",
            "Томская область",
            "Тульская область",
            "Тюменская область",
            "Удмуртская Республика",
            "Ульяновская область",
            "Хабаровский край",
            "Ханты-Мансийский АО",
            "Челябинская область",
            "Чеченская Республика",
            "Чувашская Республика",
            "Чукотский АО",
            "Ямало-Ненецкий АО",
            "Ярославская область"
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            "Алтайский край",
            "Амурская область",
            "Архангельская область",
            "Астраханская область",
            "Белгородская область",
            "Брянская область",
            "Владимирская область",
            "Волгоградская область",
            "Вологодская область",
            "Воронежская область",
            "г. Москва",
            "г. Санкт-Петербург",
            "Еврейская автономная область",
            "Забайкальский край",
            "Ивановская область",
            "Иркутская область",
            "Кабардино-Балкарская Республика",
            "Калининградская область",
            "Калужская область",
            "Камчатский край",
            "Карачаево-Черкесская Республика",
            "Кемеровская область",
            "Кировская область",
            "Костромская область",
            "Краснодарский край",
            "Красноярский край",
            "Курганская область",
            "Курская область",
            "Ленинградская область",
            "Липецкая область",
            "Магаданская область",
            "Московская область",
            "Мурманская область",
            "Нижегородская область",
            "Новгородская область",
            "Новосибирская область",
            "Омская область",
            "Оренбургская область",
            "Орловская область",
            "Пензенская область",
            "Пермский край",
            "Приморский край",
            "Псковская область",
            "Республика Адыгея",
            "Республика Алтай",
            "Республика Башкортостан",
            "Республика Бурятия",
            "Республика Дагестан",
            "Республика Ингушетия",
            "Республика Калмыкия",
            "Республика Карелия",
            "Республика Коми",
            "Республика Крым",
            "Республика Марий Эл",
            "Республика Мордовия",
            "Республика Саха (Якутия)",
            "Республика Северная Осетия — Алания",
            "Республика Татарстан",
            "Республика Тыва",
            "Республика Хакасия",
            "Ростовская область",
            "Рязанская область",
            "Самарская область",
            "Санкт-Петербург",
            "Саратовская область",
            "Сахалинская область",
            "Свердловская область",
            "Севастополь",
            "Смоленская область",
            "Ставропольский край",
            "Тамбовская область",
            "Тверская область",
            "Томская область",
            "Тульская область",
            "Тюменская область",
            "Удмуртская Республика",
            "Ульяновская область",
            "Хабаровский край",
            "Ханты-Мансийский АО",
            "Челябинская область",
            "Чеченская Республика",
            "Чувашская Республика",
            "Чукотский АО",
            "Ямало-Ненецкий АО",
            "Ярославская область"
        ],
        'visible': true,
        'path': 'data.attributes.location.region',
        'section': 'location-section'
    },
    'district': {
        'default': null,
        'random': [
            'Казанский',
            'Советский',
            'Московский'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.location.district',
        'section': 'location-section'
    },
    'locality-name': {
        'default': null,
        'random': [
            'Москва',
            'Казань',
            'Нижнекамск'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.location.localityName',
        'section': 'location-section'
    },
    'sub-locality-name': {
        'default': null,
        'random': [
            'Казанский',
            'Советский',
            'Московский'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'path': 'data.attributes.location.subLocalityName',
        'section': 'location-section'
    },
    'address': {
        'default': null,
        'random': [
            'улица Пушкина, дом getRandomInt(1, 100)',
            'улица Вишневского, дом 12',
            'улица Ленина, дом 23',
            'улица Новаторов, дом 112',
            'улица Трактирная, дом 21'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.location.address',
        'section': 'location-section'
    },
    'apartment': {
        'default': null,
        'random': [
            1,
            100
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.location.apartment',
        'section': 'location-section'
    },
    'direction': {
        'default': null,
        'random': [
            'Носовихинское',
            'Косинское',
            'Новоухтомское',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.location.direction',
        'section': 'location-section'
    },
    'distamce': {
        'default': null,
        'random': [
            1,
            50
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.location.distamce',
        'section': 'location-section'
    },
    'latitude': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.location.latitude',
        'section': 'location-section'
    },
    'longitude': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.location.longitude',
        'section': 'location-section'
    },
    'railway-station': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.location.railwayStation',
        'section': 'location-section'
    },
    'metro-name': {
        'default': null,
        'random': [
            'Площадь свободы',
            'Набережная',
            'Театральная'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.location.metro.name',
        'section': 'location-section'
    },
    'metro-time-on-transport': {
        'default': null,
        'random': [
            1,
            5
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.location.metro.timeOnTransport',
        'section': 'location-section'
    },
    'metro-time-on-foot': {
        'default': null,
        'random': [
            1,
            20
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.location.metro.timeOnFoot',
        'section': 'location-section'
    },
    'yandex-village-id': {
        'default': null,
        'random': null,
        'values': false,
        'visible': true,
        'path': 'data.attributes.location.yandexVillageId',
        'section': 'agent-section'
    },
    'agent-name': {
        'default': null,
        'random': [
            'Петя',
            'Ваня',
            'Стёпа'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.agent.name'
    },
    'agent-phone': {
        'default': null,
        'random': [
            '+74545432222',
            '+74545456475',
            '+74545654535'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.agent.phone'
    },
    'agent-whatsapp-phone': {
        'default': null,
        'random': [
            '+74545432222',
            '+74545456475',
            '+74545654535'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.agent.whatsappPhone'
    },
    'agent-category': {
        'default': 'агентство',
        'random': [
            'агентство',
            'застройщик'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'агентство',
            'застройщик'
        ],
        'visible': true,
        'path': 'data.attributes.agent.category'
    },
    'agent-organization': {
        'default': null,
        'random': false,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.agent.organization'
    },
    'agent-url': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.agent.url'
    },
    'agent-email': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.agent.email'
    },
    'agent-photo': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.agent.photo'
    },
    'price-value': {
        'default': null,
        'random': [
            100000,
            100000000000
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.price.value'
    },
    'price-currency': {
        'default': 'RUB',
        'random': false,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.price.currency'
    },
    'price-period': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.price.period'
    },
    'price-unit': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.price.unit'
    },
    'rent-pledge': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.rentPledge'
    },
    'rent-deposit': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.rentDeposit'
    },
    'deal-status': {
        'default': 'прямая продажа',
        'random': [
            'прямая продажа',
            'первичная продажа вторички',
            'встречная продажа',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': [
            'прямая продажа',
            'первичная продажа вторички',
            'встречная продажа',
        ],
        'path': 'data.attributes.dealStatus'
    },
    'haggle': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.haggle'
    },
    'mortgage': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.mortgage'
    },
    'prepayment': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.prepayment'
    },
    'agent-fee': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.agentFee'
    },
    'not-for-agents': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.notForAgents'
    },
    'utility-included': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'random': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.UtilityIncluded'
    },
    'utilities-fee': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.UtilitiesFee'
    },
    'area-value': {
        'default': null,
        'random': [
            1,
            500
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.areaValue.value',
        'section': 'object-info-section'
    },
    'area-unit': {
        'default': 'кв. м',
        'random': false,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'кв. м',
            'сотка',
            'гектар',
        ],
        'visible': true,
        'path': 'data.attributes.areaUnit.unit'
    },
    'living-space-value': {
        'default': null,
        'random': [
            1,
            300
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.living-space.value',
        'section': 'object-info-section'
    },
    'living-space-unit': {
        'default': 'кв. м',
        'random': false,
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': [
            'кв. м',
            'сотка',
            'гектар',
        ],
        'visible': true,
        'path': 'data.attributes.living-space.unit'
    },
    'room-space-value': {
        'default': null,
        'random': [
            1,
            100
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.roomSpace.value'
    },
    'room-space-unit': {
        'default': 'кв. м',
        'random': false,
        'randomType': 'array',
        'values': [
            'кв. м',
            'сотка',
            'гектар',
        ],
        'visible': true,
        'path': 'data.attributes.roomSpace.unit'
    },
    'kitchen-space-value': {
        'default': null,
        'random': [
            1,
            30
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.kitchenSpace.value'
    },
    'kitchen-space-unit': {
        'default': 'кв. м',
        'random': false,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'кв. м',
            'сотка',
            'гектар',
        ],
        'visible': true,
        'path': 'data.attributes.kitchenSpace.unit'
    },
    'lot-area-value': {
        'default': null,
        'random': [
            1,
            1000
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.lotArea.value'
    },
    'lot-area-unit': {
        'default': 'кв. м',
        'random': false,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'кв. м',
            'сотка',
            'гектар',
        ],
        'visible': true,
        'path': 'data.attributes.lotArea.unit'
    },
    'lot-type': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.lotType'
    },
    'image': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.image'
    },
    'is-image-order-change-allowed': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'values': false,
        'values': [
            'да',
            'нет',
        ],
        'path': 'data.attributes.isImageOrderChangeAllowed'
    },
    'renovation': {
        'default': 'евроремонт',
        'random': [
            'евроремонт',
            'косметический',
            'дизайнерский',
            'требует ремонта'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'евроремонт',
            'косметический',
            'дизайнерский',
            'требует ремонта'
        ],
        'visible': true,
        'path': 'data.attributes.description'
    },
    'description': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.renovation'
    },
    'disable-flat-plan-guess': {
        'default': 'да',
        'valurandoms': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.disableFlatPlanGuess'
    },
    'video-review': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.videoReview'
    },
    'rooms': {
        'default': null,
        'random': [
            1,
            10
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.rooms',
        'section': 'living-space-description-section'
    },
    'rooms-offered': {
        'default': null,
        'random': 1,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.roomsOffered'
    },
    'floor': {
        'default': null,
        'random': [
            1,
            100
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.floor'
    },
    'appartments': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.appartments'
    },
    'studio': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.studio'
    },
    'open-plan': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.openPlan'
    },
    'rooms-type': {
        'default': 'смежные',
        'random': [
            'смежные',
            'раздельные',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'смежные',
            'раздельные',
        ],
        'visible': true,
        'path': 'data.attributes.roomsType'
    },
    'window-view': {
        'default': 'во двор',
        'random': [
            'во двор',
            'на улицу',
            'во двор и на улицу'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'во двор',
            'на улицу',
            'во двор и на улицу'
        ],
        'visible': true,
        'path': 'data.attributes.windowView'
    },
    'balcony': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.balcony'
    },
    'bathroom-unit': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.bathroomUnit'
    },
    'air-conditioner': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.airConditioner'
    },
    'phone': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.phone'
    },
    'internet': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.internet'
    },
    'room-furniture': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.roomFurniture'
    },
    'kitchen-furniture': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.kitchenFurniture'
    },
    'television': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.television'
    },
    'washing-machine': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.washingMachine'
    },
    'dishwasher': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
         'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.dishwasher'
    },
    'refrigerator': {
        'default': 'да',
         'values': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
         'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.refrigerator'
    },
    'built-in-tech': {
        'default': 'да',
         'values': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.builtInTech'
    },
    'floor-covering': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.floorCovering'
    },
    'with-children': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.withChildren'
    },
    'with-pets': {
        'default': 'да',
        'values': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.withPets'
    },
    'ownership-type': {
        'default': 'собственность',
        'random': [
            'собственность',
            'кооператив',
            'по доверенности'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'собственность',
            'кооператив',
            'по доверенности'
        ],
        'visible': true,
        'path': 'data.attributes.ownership-type',
        'section': 'building-description-section'
    },
    'garage-name': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.parkingType'
    },
    'parking-type': {
        'default': 'подземная',
        'random': [
            'подземная',
            'наземная',
            'многоуровневая'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'подземная',
            'наземная',
            'многоуровневая'
        ],
        'visible': true,
        'path': 'data.attributes.garageName'
    },
    'floors-total': {
        'default': null,
        'random': [
            1,
            100
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.floorsTotal'
    },
    'building-name': {
        'default': 'блочный',
        'random': [
            'блочный',
            'деревянный',
            'кирпичный',
            'кирпично-монолитный',
            'монолит',
            'панельный'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'блочный',
            'деревянный',
            'кирпичный',
            'кирпично-монолитный',
            'монолит',
            'панельный'
        ],
        'visible': true,
        'path': 'data.attributes.buildingName'
    },
    'building-name': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.buildingType'
    },
    'yandex-building-id': {
        'default': null,
        'random': [
            10000,
            999999
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.yandexBuildingId'
    },
    'yandex-house-id': {
        'default': null,
        'random': [
            10000,
            999999
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.yandexHouseId'
    },
    'building-type': {
        'default': 'блочный',
        'random': [
            'блочный',
            'деревянный',
            'кирпичный',
            'кирпично-монолитный',
            'монолит',
            'панельный'
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'блочный',
            'деревянный',
            'кирпичный',
            'кирпично-монолитный',
            'монолит',
            'панельный'
        ],
        'visible': true,
        'path': 'data.attributes.buildingName'
    },
    'built-year': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.builtYear'
    },
    'building-section': {
        'default': null,
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.buildingSection'
    },
    'ceiling-height': {
        'default': null,
        'random': [
            1,
            10
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.ceilingHeight'
    },
    'guarded-building': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.guardedBuilding'
    },
    'pmg': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.pmg'
    },
    'access-control-system': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.accessControlSystem'
    },
    'lift': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'random': null,
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.lift'
    },
    'rubbish-chute': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.rubbishChute'
    },
    'electricity-supply': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.electricitySupply'
    },
    'water-supply': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.waterSupply'
    },
    'gas-supply': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.gasSupply'
    },
    'sewerage-supply': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.sewerageSupply'
    },
    'heating-supply': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.heatingSupply'
    },
    'toilet': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.toilet'
    },
    'shower': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.shower'
    },
    'pool': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.pool'
    },
    'billiard': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.sauna'
    },
    'sauna': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.sauna'
    },
    'parking': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.parking'
    },
    'parking-places': {
        'default': null,
        'random': [
            100,
            1000
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.parkingPlaces'
    },
    'parking-place-price': {
        'default': null,
        'random': [
            1000000,
            10000000
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.parkingPlacePrice'
    },
    'parking-guest': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.parkingGuest'
    },
    'parking-guest-places': {
        'default': null,
        'random': [
            100,
            500,
        ],
        'randomType': 'interval',
        'writeMethod': 'strict',
        'values': false,
        'visible': true,
        'path': 'data.attributes.parkingGuestPlaces'
    },
    'alarm': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'path': 'data.attributes.alarm'
    },
    'fire-alarm': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.fireAlarm'
    },
    'flat-alarm': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.flatAlarm'
    },
    'security': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.security'
    },
    'is-elite': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.isElite'
    },
    'automatic-gates': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.automaticGates'
    },
    'cctv': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.cctv'
    },
    'inspection-pit': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.inspectionPit'
    },
    'cellar': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.Cellar'
    },
    'car-wash': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.carWash'
    },
    'auto-repair': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.autoRepair'
    },
    'new-parking': {
        'default': 'да',
        'random': [
            'да',
            'нет',
        ],
        'randomType': 'array',
        'writeMethod': 'strict',
        'randomType': 'array',
        'values': [
            'да',
            'нет',
        ],
        'visible': true,
        'path': 'data.attributes.newParking'
    }
}