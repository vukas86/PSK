/**
 * ПСК Челик Смедерево – Подаци за дигиталну архиву „Галерија“
 * Додавање новог албума: само додај објекат у низ `GALLERY_ALBUMS`.
 */

'use strict';

const GALLERY_CATEGORIES = [
  {
    id: 'orijentiring',
    name: 'Оријентиринг',
    description: 'Такмичења, тренинзи, мапе и авантуре у природи.',
    heroDescription: 'Архива такмичења, контролних тачака, шумских стаза и успеха наше оријентиринг секције.',
    coverImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
    coverAlt: 'Шумски терен и стазе за оријентиринг такмичења'
  },
  {
    id: 'planinarenje',
    name: 'Планинарење',
    description: 'Успони, планинарске акције, дружења и истраживање планина.',
    heroDescription: 'Успомене са бројних викенд акција, освојених врхова и дружења широм Србије и региона.',
    coverImage: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1200&q=80',
    coverAlt: 'Планинари на планинском гребену током планинарске акције'
  },
  {
    id: 'alpinizam',
    name: 'Алпинизам',
    description: 'Високогорски успони, пењачки подухвати и алпинистичке експедиције.',
    heroDescription: 'Стеновити смерови, зимски успони и технички захтевне експедиције наших алпиниста и високогораца.',
    coverImage: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=1200&q=80',
    coverAlt: 'Алпиниста на успону уз вертикалну планинску стену'
  }
];

/* Скуп демонстрационих фотографија за аутоматску попуну албума (лако заменљиво правим фотографијама) */
const DEMO_PHOTO_SETS = {
  winter: [
    { url: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1400&q=85', caption: 'Зимски гребен под снегом' },
    { url: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=1400&q=85', caption: 'Поглед са снежног врха' },
    { url: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=1400&q=85', caption: 'Јутарње сунце над планином' },
    { url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=85', caption: 'Сумрак на високогорској стази' },
    { url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1400&q=85', caption: 'Екипа на завршном успону' },
    { url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85', caption: 'Панорама планинског масива' }
  ],
  hiking: [
    { url: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1400&q=85', caption: 'Одмор на видиковцу' },
    { url: 'https://images.unsplash.com/photo-1533240332313-0db49b459ad6?auto=format&fit=crop&w=1400&q=85', caption: 'Дружење на планинској стази' },
    { url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1400&q=85', caption: 'Златно јутро на гребену' },
    { url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=85', caption: 'Долина и планинска река' },
    { url: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=85', caption: 'Прелазак преко висоравни' },
    { url: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=1400&q=85', caption: 'Поподневни одмор у природи' }
  ],
  orienteering: [
    { url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=85', caption: 'Шумска деоница ка контролној тачки' },
    { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1400&q=85', caption: 'Преглед терена са мапом' },
    { url: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=85', caption: 'Избор путање кроз шуму' },
    { url: 'https://images.unsplash.com/photo-1533240332313-0db49b459ad6?auto=format&fit=crop&w=1400&q=85', caption: 'Тимска анализа након трке' },
    { url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=85', caption: 'Околина такмичарског полигона' },
    { url: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1400&q=85', caption: 'Проналажење контроле на гребену' }
  ],
  alpinism: [
    { url: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=1400&q=85', caption: 'Пењање техничке деонице' },
    { url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85', caption: 'Стеновити гребен пред врхом' },
    { url: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=1400&q=85', caption: 'Успон на алпску коту' },
    { url: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1400&q=85', caption: 'Зимски смер у стени' },
    { url: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=1400&q=85', caption: 'Осигурање на експонираном гребену' },
    { url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1400&q=85', caption: 'Поглед са освојеног врха' }
  ]
};

const GALLERY_ALBUMS = [
  /* ================= ПЛАНИНАРЕЊЕ ================= */
  {
    slug: 'kopaonik',
    category: 'planinarenje',
    year: 2026,
    title: 'Зимски успон на Копаоник',
    date: '15. фебруар 2026.',
    description: 'Зимска планинарска акција преко гребена Копаоника у изузетним снежним условима.',
    coverImage: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=900&q=80',
    photos: DEMO_PHOTO_SETS.winter
  },
  {
    slug: 'rtanj',
    category: 'planinarenje',
    year: 2026,
    title: 'Пролећна акција на Ртњу',
    date: '12. април 2026.',
    description: 'Традиционални пролећни успон на Шиљак (1.565 м) уз прелепе погледе на источну Србију.',
    coverImage: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80',
    photos: DEMO_PHOTO_SETS.hiking
  },
  {
    slug: 'stara-planina',
    category: 'planinarenje',
    year: 2026,
    title: 'Планинарење на Старој планини',
    date: '24. мај 2026.',
    description: 'Обилазак водопада и пространих пашњака Старе планине.',
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
    photos: DEMO_PHOTO_SETS.hiking
  },
  {
    slug: 'tara',
    category: 'planinarenje',
    year: 2026,
    title: 'Јесењи успон на Тару',
    date: '18. октобар 2026.',
    description: 'Јесење боје Националног парка Тара и видиковци изнад кањона Дрине.',
    coverImage: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80',
    photos: DEMO_PHOTO_SETS.orienteering
  },
  {
    slug: 'midzor',
    category: 'planinarenje',
    year: 2025,
    title: 'Успон на Миџор',
    date: '21. јун 2025.',
    description: 'Успон на највиши врх Старе планине (2.169 м) у пратњи наших водича.',
    coverImage: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=900&q=80',
    photos: DEMO_PHOTO_SETS.hiking
  },
  {
    slug: 'fruska-gora',
    category: 'planinarenje',
    year: 2025,
    title: 'Фрушка гора – планинарска акција',
    date: '14. септембар 2025.',
    description: 'Пешачка тура шумама и манастирским стазама Фрушке горе.',
    coverImage: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80',
    photos: DEMO_PHOTO_SETS.hiking
  },
  {
    slug: 'divcibare',
    category: 'planinarenje',
    year: 2025,
    title: 'Дружење на Дивчибарама',
    date: '09. новембар 2025.',
    description: 'Лагана јесења тура преко Црног врха и Голупца уз дружење свих генерација.',
    coverImage: 'https://images.unsplash.com/photo-1533240332313-0db49b459ad6?auto=format&fit=crop&w=900&q=80',
    photos: DEMO_PHOTO_SETS.hiking
  },
  {
    slug: 'planinarski-izleti',
    category: 'planinarenje',
    year: 2024,
    title: 'Планинарски излети',
    date: 'Сезона 2024.',
    description: 'Одабрани тренуци са једнодневних излета на Авали, Космају, Руднику и Хомољу.',
    coverImage: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=900&q=80',
    photos: DEMO_PHOTO_SETS.hiking
  },
  {
    slug: 'usponi-i-ekspedicije',
    category: 'planinarenje',
    year: 2024,
    title: 'Успони и експедиције',
    date: 'Лето 2024.',
    description: 'Најупечатљивије летње планинарске акције у Србији и региону.',
    coverImage: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80',
    photos: DEMO_PHOTO_SETS.winter
  },

  /* ================= ОРИЈЕНТИРИНГ ================= */
  {
    slug: 'tara-kup-orijentiring',
    category: 'orijentiring',
    year: 2026,
    title: 'Отворени куп Таре у оријентирингу',
    date: '19. април 2026.',
    description: 'Тродневно такмичење у густим шумама Митровца и сјајни резултати наших такмичара.',
    coverImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80',
    photos: DEMO_PHOTO_SETS.orienteering
  },
  {
    slug: 'smederevo-gradski-sprint',
    category: 'orijentiring',
    year: 2026,
    title: 'Смедеревска тврђава – спринт трка',
    date: '30. мај 2026.',
    description: 'Брза урбана оријентиринг трка унутар зидина Смедеревске тврђаве.',
    coverImage: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80',
    photos: DEMO_PHOTO_SETS.orienteering
  },
  {
    slug: 'orijentiring-liga-srbije',
    category: 'orijentiring',
    year: 2025,
    title: 'Оријентиринг лига Србије – Кошутњак',
    date: '11. октобар 2025.',
    description: 'Екипни и појединачни наступи ПСК Челик у оквиру државне лиге.',
    coverImage: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80',
    photos: DEMO_PHOTO_SETS.orienteering
  },
  {
    slug: 'skola-orijentacije-2024',
    category: 'orijentiring',
    year: 2024,
    title: 'Школа оријентације за младе',
    date: 'Мај – јун 2024.',
    description: 'Обука нових чланова за рад са картом, компасом и проналажење контрола на терену.',
    coverImage: 'https://images.unsplash.com/photo-1533240332313-0db49b459ad6?auto=format&fit=crop&w=900&q=80',
    photos: DEMO_PHOTO_SETS.orienteering
  },

  /* ================= АЛПИНИЗАМ ================= */
  {
    slug: 'velebit-zimski-greben',
    category: 'alpinizam',
    year: 2026,
    title: 'Велебит – алпинистички гребен',
    date: '07. март 2026.',
    description: 'Технички успон стеновитим гребенима Јужног Велебита и рад са алпинистичком опремом.',
    coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
    photos: DEMO_PHOTO_SETS.alpinism
  },
  {
    slug: 'prokletije-smerovi',
    category: 'alpinizam',
    year: 2026,
    title: 'Проклетије – пењање у стени',
    date: '11. јул 2026.',
    description: 'Летњи алпинистички камп и успони на оштре врхове Каранфила.',
    coverImage: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=900&q=80',
    photos: DEMO_PHOTO_SETS.alpinism
  },
  {
    slug: 'durmitor-bobokov-kuk',
    category: 'alpinizam',
    year: 2025,
    title: 'Дурмитор – зимски успон на Боботов кук',
    date: '22. фебруар 2025.',
    description: 'Употреба дереза, цепина и навлаке у зимским условима на Дурмитору.',
    coverImage: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=900&q=80',
    photos: DEMO_PHOTO_SETS.alpinism
  },
  {
    slug: 'gornjacka-klisura-trening',
    category: 'alpinizam',
    year: 2024,
    title: 'Горњачка клисура – пењачки полигон',
    date: '06. октобар 2024.',
    description: 'Технике осигурања, везивања чворова и пењање кратких смерова на кречњаку.',
    coverImage: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=900&q=80',
    photos: DEMO_PHOTO_SETS.alpinism
  }
];