# Fleur & Vanguard — README

## Запуск проекта

```bash
npm install
npm start
```

Открыть в браузере: [http://localhost:3000](http://localhost:3000)

---

## Структура проекта

```
fleur-vanguard/
├── public/
│   ├── index.html
│   └── images/          ← сюда кладёте все фото
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── Catalog.jsx
│   │   ├── OccasionConstructor.jsx
│   │   ├── Timeline.jsx
│   │   ├── Nav.jsx
│   │   └── Contacts.jsx
│   ├── App.jsx
│   ├── styles.css
│   └── index.js
└── package.json
```

---

## Изображения — куда класть

Все файлы кладутся в папку `public/images/`.

Если фото нет — сайт автоматически показывает тёмную заглушку. Сайт работает без единой фотографии.

---

## Список изображений и промпты для генерации

### HERO — фоновые слайды (3 штуки)

---

#### `hero-bg1.jpg`
**Где используется:** Hero, первый слайд фона  
**Размер:** 1920×1080 px (или шире)

**Промпт:**
```
A dramatic close-up of an exotic luxury bouquet on a dark olive-green background. 
Lush garden roses, black calla lilies, and eucalyptus branches arranged artistically. 
Moody, cinematic lighting with soft rim light. Dark atmospheric photography, 
editorial fashion style. Deep shadows, muted jewel tones. No people. 
High-end florist studio aesthetic. Shot on medium format camera.
```

---

#### `hero-bg2.jpg`
**Где используется:** Hero, второй слайд фона  
**Размер:** 1920×1080 px

**Промпт:**
```
Wide cinematic shot of an opulent floral arrangement on a dark wet asphalt background. 
White peonies, anthurium, dried pampas grass, silver foliage. 
Foggy garden atmosphere, soft morning mist. 
Low-key dramatic lighting. Luxury editorial photography, 
European loft aesthetic. Rich dark tones, ivory and sage accents. 
No people. Fashion magazine quality.
```

---

#### `hero-bg3.jpg`
**Где используется:** Hero, третий слайд фона  
**Размер:** 1920×1080 px

**Промпт:**
```
Overhead flat-lay of an avant-garde sculptural bouquet on a deep dark charcoal surface. 
Exotic tropical flowers: protea, bird of paradise, monstera leaves, dried lotus pods. 
Dramatic side lighting creating deep shadows. 
Artistic minimalist composition with negative space. 
Dark luxury aesthetic, art gallery style. No people.
```

---

### CATALOG — карточки коллекций (3 штуки)

---

#### `monochrome.jpg`
**Где используется:** Каталог, карточка «MONOCHROME»  
**Размер:** 800×1100 px (вертикальный)

**Промпт:**
```
Elegant monochrome bouquet in near-black and white tones. 
White peonies, dark anemones with black centers, silver eucalyptus. 
Desaturated, almost black and white photography with very subtle green tints. 
Clean graphic composition against deep dark background. 
High contrast, sculptural, architectural. 
Luxury still life photography, gallery quality. No people.
```

---

#### `wildwood.jpg`
**Где используется:** Каталог, карточка «WILD WOOD»  
**Размер:** 800×1100 px (вертикальный)

**Промпт:**
```
Wild forest-inspired luxury bouquet with earthy, organic feel. 
Hydrangea, fern fronds, dried grasses, thistle, berries and moss elements. 
Muted green, burgundy and ochre tones on a dark background. 
Moody forest atmosphere with soft diffused light. 
Rustic yet elevated editorial aesthetic. 
Close-up detailed photography showing textures. No people.
```

---

#### `avantgarde.jpg`
**Где используется:** Каталог, карточка «AVANT-GARDE»  
**Размер:** 800×1100 px (вертикальный)

**Промпт:**
```
Bold avant-garde architectural floral sculpture. 
Unusual exotic flowers with strange forms: pitcher plants, air plants, 
sculptural succulents, dark callas, twisted branches, geometric seed pods. 
Provocative asymmetrical composition. Dark studio backdrop. 
Dramatic harsh lighting. High fashion editorial photography. 
Art installation quality. No people.
```

---

### CONSTRUCTOR — поводы (4 штуки)

---

#### `love.jpg`
**Где используется:** Конструктор «Повод & Эмоция», раздел «Сказать Люблю»  
**Размер:** 900×1100 px (вертикальный)

**Промпт:**
```
Intimate romantic bouquet, not red roses — instead nude blush garden roses, 
dusty miller silver leaves, soft lavender astilbe and white ranunculus. 
Muted romantic palette, deep dark background. 
Soft ethereal lighting, dream-like quality. 
Luxury editorial still life. Whisper of romance without cliché. No people.
```

---

#### `sorry.jpg`
**Где используется:** Конструктор, раздел «Извиниться красиво»  
**Размер:** 900×1100 px

**Промпт:**
```
Minimalist delicate bouquet with soft apologetic feeling. 
Wild field flowers: chamomile, cotton, pale wheat stalks, soft baby's breath, 
pale green herbs. Very soft muted tones — cream, sage, pale lavender. 
Simple honest composition, nothing excessive. Dark moody background. 
Quiet beauty editorial photography. No people.
```

---

#### `status.jpg`
**Где используется:** Конструктор, раздел «Статусный комплимент»  
**Размер:** 900×1100 px

**Промпт:**
```
Opulent status-symbol luxury bouquet with rare exotic flowers. 
King protea, lotus flower, large bird of paradise, deep burgundy dahlias, 
gold-dusted leaves. Rich jewel tones against deep dark background. 
Powerful, memorable, unforgettable composition. 
High-end luxury editorial. Shot to impress. No people.
```

---

#### `interior.jpg`
**Где используется:** Конструктор, раздел «Декор интерьера»  
**Размер:** 900×1100 px

**Промпт:**
```
Timeless dried flower and preserved botanical arrangement for interior decor. 
Stabilized reindeer moss in dark green and grey, pampas grass, dried lunaria, 
preserved eucalyptus, dried lavender bundles, natural seed heads. 
Arranged in a dark ceramic or stone vase. 
Architect-designed interior in background, very blurred. 
Dark atmospheric editorial. No people.
```

---

## Технические заметки

- Все изображения рекомендуется сохранять в **WebP** или **JPG** с качеством 85-90
- Оптимальный размер файла: до 500 KB на изображение
- При отсутствии фото отображается тёмная заглушка — сайт полностью работоспособен без них
- Путь к изображениям: `public/images/[filename]`

---

## Что реализовано

| Секция | Функционал |
|---|---|
| **Hero** | Слайдер из 3 фото, световой луч за курсором, анимации при загрузке |
| **Каталог** | Горизонтальный drag-скролл, 3 карточки + тизер |
| **Конструктор** | 4 повода, интерактивная смена контента |
| **Таймлайн** | Золотая линия заполняется при скролле, 4 кликабельных шага |
| **Контакты** | Форма с toast-уведомлением, WhatsApp/Telegram ссылки, карта-плейсхолдер |
| **Глобально** | Кастомный курсор, fade-in анимации при скролле, навигация с blur |
