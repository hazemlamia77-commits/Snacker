import type { CategoryId, Lang, LocalText, MenuItem } from '../types';

export const txt = (ar: string, fr: string, en: string, tr: string): LocalText => ({ ar, fr, en, tr });
export const same = (value: string): LocalText => txt(value, value, value, value);

const make = (
  id: string,
  category: CategoryId,
  name: LocalText | string,
  price: number,
  extra: Partial<MenuItem> = {},
): MenuItem => ({
  id,
  category,
  name: typeof name === 'string' ? same(name) : name,
  price,
  ...extra,
});

export const categoryLabels: Record<CategoryId, LocalText> = {
  turkish: txt('المطبخ التركي', 'Spécialités turques', 'Turkish specialties', 'Türk mutfağı'),
  burgers: txt('البرغر', 'Nos burgers', 'Our burgers', 'Burgerlerimiz'),
  tacos: txt('التاكوس', 'Nos tacos', 'Our tacos', 'Tacoslarımız'),
  fajitas: txt('الفاهيتا', 'Nos fajitas', 'Our fajitas', 'Fajitalarımız'),
  tenders: txt('التندرز', 'Nos tenders', 'Our tenders', 'Tenderslarımız'),
  plats: txt('الأطباق', 'Nos plats', 'Our plates', 'Tabaklarımız'),
  sandwiches: txt('ساندويش الشاورما', 'Sandwichs shawarma', 'Shawarma sandwiches', 'Shawarma sandviçleri'),
  salads: txt('السلطات', 'Nos salades', 'Our salads', 'Salatalarımız'),
  hot: txt('المقبلات الساخنة', 'Entrées chaudes', 'Hot starters', 'Sıcak başlangıçlar'),
  drinks: txt('المشروبات', 'Boissons', 'Drinks', 'İçecekler'),
  desserts: txt('الحلويات', 'Desserts', 'Desserts', 'Tatlılar'),
};

export const categoryDescriptions: Record<CategoryId, LocalText> = {
  turkish: txt('نكهات تركية أصيلة، مشاوي ومزة تُحضّر للمشاركة.', 'Des saveurs turques authentiques, grillades et mezzés à partager.', 'Authentic Turkish flavours, grills and mezze made for sharing.', 'Paylaşmak için hazırlanan otantik Türk lezzetleri, ızgaralar ve mezeler.'),
  burgers: txt('لحم طازج، خبز طري وصلصة البيت.', 'Viande fraîche, pain moelleux et sauces maison.', 'Fresh meat, soft buns and house sauces.', 'Taze et, yumuşak ekmek ve ev yapımı soslar.'),
  tacos: txt('تاكوس سخي بالجبن والصلصة والمكونات الطازجة.', 'Un tacos généreux, du fromage, de la sauce et des ingrédients frais.', 'A generous tacos with cheese, sauce and fresh ingredients.', 'Peynir, sos ve taze malzemelerle cömert bir tacos.'),
  fajitas: txt('شرائح مشوية، خضار ملونة وخبز دافئ.', 'Émincé grillé, légumes colorés et pain chaud.', 'Grilled strips, colourful vegetables and warm bread.', 'Izgara şeritler, renkli sebzeler ve sıcak ekmek.'),
  tenders: txt('دجاج مقرمش مع بطاطس مقلية ذهبية.', 'Poulet croustillant accompagné de frites dorées.', 'Crispy chicken with golden fries.', 'Altın renkli patates kızartmasıyla çıtır tavuk.'),
  plats: txt('أطباق كاملة تجمع الشاورما والأرز والسلطة.', 'Des assiettes complètes avec shawarma, riz et salade.', 'Complete plates with shawarma, rice and salad.', 'Shawarma, pilav ve salatalı komplet tabaklar.'),
  sandwiches: txt('شاورما طريّة في خبز لبناني، مطلوة أو خبز صغير.', 'Shawarma tendre dans un pain libanais, matloua ou petit pain.', 'Tender shawarma in Lebanese bread, matloua or a small roll.', 'Lavaş, matloua veya küçük ekmek içinde yumuşak shawarma.'),
  salads: txt('خضار طازجة وصلصات متوازنة.', 'Des légumes frais et des assaisonnements équilibrés.', 'Fresh vegetables and balanced dressings.', 'Taze sebzeler ve dengeli soslar.'),
  hot: txt('بداية دافئة تناسب كل الأوقات.', 'Une entrée chaude pour tous les moments.', 'A warm starter for every moment.', 'Her an için sıcak bir başlangıç.'),
  drinks: txt('قهوة، شاي، عصائر طازجة وموكتيلز.', 'Café, thé, jus naturels et mocktails.', 'Coffee, tea, fresh juices and mocktails.', 'Kahve, çay, taze meyve suları ve mocktailler.'),
  desserts: txt('لمسة حلوة تركية وأوروبية لإنهاء اللحظة.', 'Une touche sucrée turque et européenne pour finir le moment.', 'A Turkish and European sweet finish to the moment.', 'Anı tatlı bir Türk ve Avrupa dokunuşuyla bitirin.'),
};

export const categoryImages: Record<CategoryId, string> = {
  turkish: '/images/grill.jpg',
  burgers: '/images/burger.jpg',
  tacos: '/images/shawarma.jpg',
  fajitas: '/images/grill.jpg',
  tenders: '/images/burger.jpg',
  plats: '/images/shawarma.jpg',
  sandwiches: '/images/shawarma.jpg',
  salads: '/images/hero-feast.jpg',
  hot: '/images/grill.jpg',
  drinks: '/images/drinks.jpg',
  desserts: '/images/baklava.jpg',
};

export const categories: { id: CategoryId | 'all'; label: LocalText }[] = [
  { id: 'all', label: txt('الكل', 'Tout', 'All', 'Tümü') },
  ...(['turkish', 'burgers', 'tacos', 'fajitas', 'tenders', 'plats', 'sandwiches', 'salads', 'hot', 'drinks', 'desserts'] as CategoryId[]).map((id) => ({ id, label: categoryLabels[id] })),
];

/**
 * Catalogue transcribed from the supplied Snacker menu photographs.
 * Proper names are kept close to the source; UI and descriptions are localized.
 */
export const menuItems: MenuItem[] = [
  // Turkish kitchen — Sandviçlerimiz / Yemeklerimiz / Meze / İçecekler
  make('balik-durum', 'turkish', txt('لفافة السمك · Balık Dürüm', 'Balık Dürüm', 'Fish wrap', 'Balık Dürüm'), 650, { featured: true, popular: true, image: '/images/grill.jpg', description: txt('لفافة سمك تركية مع خضار طازجة.', 'Wrap de poisson turc aux légumes frais.', 'Turkish fish wrap with fresh vegetables.', 'Taze sebzeli Türk balık dürüm.') }),
  make('gozleme-et', 'turkish', txt('غوزلمه لحم', 'Gözleme : Et', 'Beef gözleme', 'Etli Gözleme'), 450, { popular: true }),
  make('gozleme-ispanak', 'turkish', txt('غوزلمه سبانخ', 'Gözleme : Ispanak', 'Spinach gözleme', 'Ispanaklı Gözleme'), 200, { vegetarian: true }),
  make('gozleme-peynir', 'turkish', txt('غوزلمه جبن', 'Gözleme : Peynir', 'Cheese gözleme', 'Peynirli Gözleme'), 350, { vegetarian: true }),
  make('gozleme-domates', 'turkish', txt('غوزلمه طماطم', 'Gözleme : Domates', 'Tomato gözleme', 'Domatesli Gözleme'), 200, { vegetarian: true }),
  make('sis-tavuk', 'turkish', txt('٢ شيش طاووق', '2 Şiş Tavuk', '2 chicken skewers', '2 Şiş Tavuk'), 800, { featured: true, popular: true, image: '/images/grill.jpg' }),
  make('kepab', 'turkish', txt('٢ شيش كباب', '2 Kepab', '2 kebabs', '2 Kepab'), 1000, { popular: true, spicy: true }),
  make('kofte', 'turkish', txt('٤ كفتة', '4 Köfte', '4 köfte', '4 Köfte'), 750),
  make('kanat', 'turkish', txt('٤ أجنحة دجاج', '4 Kanat', '4 chicken wings', '4 Kanat'), 500, { spicy: true }),
  make('tavuk-but', 'turkish', txt('١ فخذ دجاج', '1 Tavuk but', '1 chicken leg', '1 Tavuk but'), 600),
  make('karisik-izgara-tabagi', 'turkish', txt('طبق مشاوي مشكلة', 'Karışık Izgara Tabağı', 'Mixed grill platter', 'Karışık Izgara Tabağı'), 5000, { featured: true, popular: true, image: '/images/hero-feast.jpg', description: txt('تشكيلة سخية من المشاوي التركية للمشاركة.', 'Une généreuse sélection de grillades turques à partager.', 'A generous selection of Turkish grills to share.', 'Paylaşmak için cömert bir Türk ızgara seçkisi.') }),
  make('testi-guvec', 'turkish', txt('قلة فخارية · Testi Güveç', 'Testi Güveç', 'Testi güveç', 'Testi Güveç'), 3500, { isNew: true }),
  make('turk-meze', 'turkish', txt('مزة تركية — حصة واحدة', 'Türk Mezeleri · 1 Meze', 'Turkish mezze · 1 portion', 'Türk Mezeleri · 1 Meze'), 100, { vegetarian: true, description: txt('اختر واحدة: شكشوكة، حمص، لبنة بالثوم والأعشاب، سلطة الباذنجان، باذنجان بلبنة أو سلطة شمندر.', 'Choisissez une meze : Şakşuka, Humus, Haydari, Patlıcan Salatası, Yoğurtlu Patlıcan ou Pancar Mezesi.', 'Choose one: Şakşuka, Humus, Haydari, Patlıcan Salatası, Yoğurtlu Patlıcan or Pancar Mezesi.', 'Bir meze seçin: Şakşuka, Humus, Haydari, Patlıcan Salatası, Yoğurtlu Patlıcan veya Pancar Mezesi.') }),
  make('karisik-meze', 'turkish', txt('طبق مزة مشكلة', 'Karışık Meze Tabağı', 'Mixed mezze platter', 'Karışık Meze Tabağı'), 600, { vegetarian: true, popular: true }),
  make('gas-1l', 'turkish', txt('مشروب غازي ١ لتر', 'Boisson gaz 1 l', 'Soft drink 1 L', 'Gazlı içecek 1 L'), 150),
  make('water-1l', 'turkish', txt('ماء ١ لتر', "Bouteille d'eau 1 l", 'Water 1 L', 'Su 1 L'), 100),
  make('water-05l', 'turkish', txt('ماء ٠٫٥ لتر', "Bouteille d'eau 0,5 l", 'Water 0.5 L', 'Su 0,5 L'), 50),
  make('jus-1l-turkish', 'turkish', txt('عصير ١ لتر', 'Jus 1 l', 'Juice 1 L', 'Meyve suyu 1 L'), 150),
  make('jus-33cl', 'turkish', txt('عصير ٣٣ سل', 'Jus 33 cl', 'Juice 33 cl', 'Meyve suyu 33 cl'), 100),
  make('canette', 'turkish', txt('علبة مشروب', 'Canette', 'Can', 'Kutu içecek'), 100),
  make('ayran', 'turkish', txt('عيران', 'Ayran', 'Ayran', 'Ayran'), 150, { vegetarian: true }),

  // Burgers
  make('smash-burger', 'burgers', txt('سماش برغر', 'Smash burger', 'Smash burger', 'Smash burger'), 300, { featured: true, popular: true, image: '/images/burger.jpg', description: txt('لحم سماش طازج، جبن ذائب وصوص البيت.', 'Fresh smashed beef, melted cheese and house sauce.', 'Fresh smashed beef, melted cheese and house sauce.', 'Taze smash et, eriyen peynir ve ev sosu.') }),
  make('double-smash', 'burgers', txt('دبل سماش برغر', 'Double smash burger', 'Double smash burger', 'Double smash burger'), 500, { popular: true, image: '/images/burger.jpg' }),
  make('shawarma-burger', 'burgers', txt('برغر شاورما', 'Shawarma burger', 'Shawarma burger', 'Shawarma burger'), 350, { image: '/images/burger.jpg' }),
  make('crispy-burger', 'burgers', txt('كريسبي برغر', 'Crispy burger', 'Crispy burger', 'Crispy burger'), 350, { popular: true, isNew: true, image: '/images/burger.jpg' }),

  // Tacos
  make('tacos-poulet', 'tacos', txt('تاكوس دجاج', 'Tacos Poulet', 'Chicken tacos', 'Tavuklu tacos'), 450, { popular: true, image: '/images/shawarma.jpg' }),
  make('tacos-shawarma', 'tacos', txt('تاكوس شاورما', 'Tacos Shawarma', 'Shawarma tacos', 'Shawarma tacos'), 450, { image: '/images/shawarma.jpg' }),
  make('tacos-viande', 'tacos', txt('تاكوس لحم', 'Tacos Viande', 'Beef tacos', 'Etli tacos'), 550),
  make('tacos-mixte', 'tacos', txt('تاكوس مشكل', 'Tacos Mixte', 'Mixed tacos', 'Karışık tacos'), 600, { popular: true }),

  // Fajitas
  make('fajitas-poulet', 'fajitas', txt('فاهيتا دجاج', 'Fajitas Poulet', 'Chicken fajitas', 'Tavuk fajita'), 300),
  make('fajitas-crispy', 'fajitas', txt('فاهيتا كريسبي', 'Fajitas Crispy', 'Crispy fajitas', 'Crispy fajita'), 350, { popular: true }),
  make('fajitas-viande', 'fajitas', txt('فاهيتا لحم', 'Fajitas Viande', 'Beef fajitas', 'Et fajita'), 400),

  // Tenders
  make('tenders-3', 'tenders', txt('٣ تندرز + بطاطس', '3 Tenders + frites', '3 tenders + fries', '3 Tenders + patates'), 750),
  make('tenders-5', 'tenders', txt('٥ تندرز + بطاطس', '5 Tenders + frites', '5 tenders + fries', '5 Tenders + patates'), 900, { popular: true }),
  make('tenders-8', 'tenders', txt('٨ تندرز + بطاطس', '8 Tenders + frites', '8 tenders + fries', '8 Tenders + patates'), 1450),

  // Plates and hot starters
  make('plat-shawarma', 'plats', txt('طبق شاورما', 'Plat Shawarma', 'Shawarma plate', 'Shawarma tabağı'), 700, { popular: true, image: '/images/shawarma.jpg', description: txt('سلطة، أرز، بطاطس وشاورما.', 'Salade, riz, frites et shawarma.', 'Salad, rice, fries and shawarma.', 'Salata, pilav, patates ve shawarma.') }),
  make('assiette-shawarma-riz', 'plats', txt('طبق شاورما وأرز', 'Assiette Shawarma & Riz', 'Shawarma & rice plate', 'Shawarma & pilav tabağı'), 800, { description: txt('شاورما مع أرز.', 'Shawarma accompagné de riz.', 'Shawarma served with rice.', 'Pilav eşliğinde shawarma.') }),
  make('soupe-jour', 'hot', txt('شوربة اليوم', 'Soupe du Jour', 'Soup of the day', 'Günün çorbası'), 250, { vegetarian: true }),
  make('barquette-frites', 'hot', txt('سلة بطاطس مقلية', 'Barquette de Frites', 'Basket of fries', 'Patates kızartması sepeti'), 100, { vegetarian: true }),
  make('assiette-riz', 'hot', txt('طبق أرز', 'Assiette de Riz', 'Plate of rice', 'Pilav tabağı'), 200, { vegetarian: true }),

  // Shawarma sandwiches and salads
  make('libanais-shawarma', 'sandwiches', txt('لبناني بالشاورما', 'Libanais au Shawarma', 'Lebanese shawarma bread', 'Lavaş shawarma'), 350, { popular: true, image: '/images/shawarma.jpg' }),
  make('matlona-shawarma', 'sandwiches', txt('مطلوة بالشاورما', 'Matloua au Shawarma', 'Matloua shawarma', 'Matloua shawarma'), 350),
  make('petit-pain-shawarma', 'sandwiches', txt('خبز صغير بالشاورما', 'Petit pain au shawarma', 'Small roll shawarma', 'Küçük ekmek shawarma'), 350),
  make('salade-cesar', 'salads', txt('سلطة سيزر', 'Salade César', 'Caesar salad', 'Sezar salata'), 700, { popular: true }),
  make('salade-algerienne', 'salads', txt('سلطة جزائرية', 'Salade Algérienne', 'Algerian salad', 'Cezayir salatası'), 300, { vegetarian: true }),

  // Hot drinks
  make('cappuccino', 'drinks', txt('كابتشينو', 'Cappuccino', 'Cappuccino', 'Cappuccino'), 500, { popular: true }),
  make('mocha', 'drinks', txt('موكا', 'Mocha', 'Mocha', 'Mocha'), 400),
  make('matcha', 'drinks', txt('ماتشا', 'Matcha', 'Matcha', 'Matcha'), 500, { vegetarian: true }),
  make('flat-white', 'drinks', txt('فلات وايت', 'Flat White', 'Flat White', 'Flat White'), 400),
  make('infusion', 'drinks', txt('منقوع أعشاب', 'Infusion', 'Herbal infusion', 'Bitki çayı'), 200, { vegetarian: true }),
  make('cafe', 'drinks', txt('قهوة', 'Café', 'Coffee', 'Kahve'), 200),
  make('the', 'drinks', txt('شاي', 'Thé', 'Tea', 'Çay'), 200, { vegetarian: true }),
  // Cold drinks, milkshakes and natural juices
  make('iced-coffee', 'drinks', txt('آيس كوفي', 'Iced Coffee', 'Iced Coffee', 'Iced Coffee'), 450, { popular: true }),
  make('iced-tea', 'drinks', txt('آيس تي', 'Iced Tea', 'Iced Tea', 'Iced Tea'), 450),
  make('iced-matcha', 'drinks', txt('آيس ماتشا', 'Iced matcha', 'Iced matcha', 'Iced matcha'), 500),
  make('milkshake-nutella', 'drinks', txt('ميلك شيك نوتيلا', 'MilkShake Nutella', 'Nutella milkshake', 'Nutellalı milkshake'), 500, { popular: true }),
  make('milkshake-oreo', 'drinks', txt('ميلك شيك أوريو', 'MilkShake Oreo', 'Oreo milkshake', 'Oreo milkshake'), 450),
  make('milkshake-caramel', 'drinks', txt('ميلك شيك كراميل', 'MilkShake Caramel', 'Caramel milkshake', 'Karamelli milkshake'), 500),
  make('milkshake-lotus', 'drinks', txt('ميلك شيك لوتس', 'MilkShake Lotus', 'Lotus milkshake', 'Lotus milkshake'), 500),
  make('jus-citron', 'drinks', txt('عصير ليمون طبيعي', 'Jus Naturel Citron', 'Fresh lemon juice', 'Taze limon suyu'), 450, { vegetarian: true }),
  make('jus-orange', 'drinks', txt('عصير برتقال طبيعي', 'Jus Naturel Orange', 'Fresh orange juice', 'Taze portakal suyu'), 450, { vegetarian: true }),
  make('jus-banane', 'drinks', txt('عصير موز طبيعي', 'Jus Naturel Banane', 'Fresh banana juice', 'Taze muz suyu'), 500, { vegetarian: true }),
  make('jus-saison', 'drinks', txt('عصير فواكه الموسم', 'Jus Naturel Fruits de saison', 'Seasonal fruit juice', 'Mevsim meyve suyu'), 450, { vegetarian: true }),
  make('jus-avocat', 'drinks', txt('عصير أفوكادو', 'Jus Naturel Avocat', 'Avocado juice', 'Avokado suyu'), 600, { vegetarian: true }),
  make('jus-cocktail', 'drinks', txt('كوكتيل فواكه', 'Jus Naturel Cocktail', 'Fruit cocktail juice', 'Meyve kokteyli'), 500, { vegetarian: true }),
  // Mojito / mocktails (served without alcohol in this concept)
  make('mojito-menthe', 'drinks', txt('موجيتو ليمون بالنعناع', 'Mojito Citron à la Menthe', 'Lemon mint mojito', 'Limonlu nane mojito'), 400, { vegetarian: true }),
  make('mojito-classique', 'drinks', txt('موجيتو كلاسيك', 'Mojito Classique', 'Classic mojito', 'Klasik mojito'), 450, { vegetarian: true }),
  make('blue-mojito', 'drinks', txt('بلو موجيتو', 'Blue Mojito', 'Blue mojito', 'Blue mojito'), 500, { vegetarian: true, popular: true }),
  make('red-mojito', 'drinks', txt('ريد موجيتو', 'Red Mojito', 'Red mojito', 'Red mojito'), 500, { vegetarian: true }),
  make('pina-colada', 'drinks', txt('بينيا كولادا', 'Pina Colada', 'Piña colada mocktail', 'Pina colada mocktail'), 500, { vegetarian: true }),
  make('ice-berg', 'drinks', txt('آيس بيرغ', 'Ice Berg', 'Ice Berg mocktail', 'Ice Berg mocktail'), 500, { vegetarian: true }),
  make('blue-lagoon', 'drinks', txt('بلو لاغون', 'Blue Lagoon', 'Blue Lagoon mocktail', 'Blue Lagoon mocktail'), 500, { vegetarian: true, featured: true }),
  make('bora-bora', 'drinks', txt('بورا بورا', 'Bora Bora', 'Bora Bora mocktail', 'Bora Bora mocktail'), 500, { vegetarian: true }),
  make('hawaii', 'drinks', txt('هاواي', 'Hawaii', 'Hawaii mocktail', 'Hawaii mocktail'), 500, { vegetarian: true }),
  make('florida', 'drinks', txt('فلوريدا', 'Florida', 'Florida mocktail', 'Florida mocktail'), 550, { vegetarian: true }),
  make('pink-lady', 'drinks', txt('بينك ليدي', 'Pink Lady', 'Pink Lady mocktail', 'Pink Lady mocktail'), 550, { vegetarian: true }),

  // Desserts
  make('cascada', 'desserts', txt('كاسكادا', 'Cascada', 'Cascada', 'Cascada'), 400),
  make('creme-dessert', 'desserts', txt('كريم ديسير', 'Crème dessert', 'Cream dessert', 'Kremalı tatlı'), 400),
  make('cake-jour', 'desserts', txt('كيك اليوم', 'Cake du Jour', 'Cake of the day', 'Günün keki'), 600, { isNew: true }),
  make('fruits-petite', 'desserts', txt('طبق فواكه صغير', 'Assiette de fruits · Petite', 'Small fruit platter', 'Küçük meyve tabağı'), 600, { vegetarian: true }),
  make('fruits-grande', 'desserts', txt('طبق فواكه كبير', 'Assiette de fruits · Grande', 'Large fruit platter', 'Büyük meyve tabağı'), 1700, { vegetarian: true }),
  make('fruits-exotique', 'desserts', txt('طبق فواكه استوائية', 'Assiette de fruits · Exotique', 'Exotic fruit platter', 'Egzotik meyve tabağı'), 2500, { vegetarian: true, description: txt('فاكهة التنين، أناناس، كيوي، مانجو وفواكه مجففة.', 'Fruit dragon, ananas, kiwi, mangue et fruits secs déshydratés.', 'Dragon fruit, pineapple, kiwi, mango and dried fruits.', 'Ejder meyvesi, ananas, kivi, mango ve kurutulmuş meyveler.') }),
  make('fruits-secs-simple', 'desserts', txt('فواكه جافة بسيطة', 'Fruits secs · Simple', 'Simple dried fruits', 'Sade kuru meyve'), 500, { vegetarian: true }),
  make('fruits-secs-tea', 'desserts', txt('فواكه جافة + شاي', 'Fruits secs · Simple + tea', 'Dried fruits + tea', 'Kuru meyve + çay'), 700, { vegetarian: true }),
  make('salade-fruits', 'desserts', txt('سلطة فواكه', 'Salade de Fruits', 'Fruit salad', 'Meyve salatası'), 400, { vegetarian: true }),
  make('cheesecake-classic', 'desserts', txt('تشيز كيك كلاسيك', 'Cheesecake', 'Classic cheesecake', 'Klasik cheesecake'), 400, { featured: true, popular: true, image: '/images/cheesecake.jpg' }),
  make('cheesecake-nutella', 'desserts', txt('تشيز كيك نوتيلا', 'Cheesecake Nutella', 'Nutella cheesecake', 'Nutellalı cheesecake'), 450, { image: '/images/cheesecake.jpg' }),
  make('cheesecake-oreo', 'desserts', txt('تشيز كيك أوريو', 'Cheesecake Oreo', 'Oreo cheesecake', 'Oreo cheesecake'), 450, { image: '/images/cheesecake.jpg' }),
  make('cheesecake-lotus', 'desserts', txt('تشيز كيك لوتس', 'Cheesecake Lotus', 'Lotus cheesecake', 'Lotus cheesecake'), 450, { image: '/images/cheesecake.jpg' }),
  make('cheesecake-bueno', 'desserts', txt('تشيز كيك بوينو', 'Cheesecake Bueno', 'Bueno cheesecake', 'Bueno cheesecake'), 450, { image: '/images/cheesecake.jpg' }),
  make('cheesecake-pistache', 'desserts', txt('تشيز كيك فستق', 'Cheesecake Pistache', 'Pistachio cheesecake', 'Antep fıstıklı cheesecake'), 500, { image: '/images/cheesecake.jpg' }),
  make('crepe-nutella', 'desserts', txt('كريب نوتيلا', 'Crêpe / Pancake / Gaufre · Nutella', 'Nutella crêpe / pancake / waffle', 'Nutellalı krep / pancake / waffle'), 350, { vegetarian: true }),
  make('crepe-banane', 'desserts', txt('كريب موز', 'Crêpe / Pancake / Gaufre · Banane', 'Banana crêpe / pancake / waffle', 'Muzlu krep / pancake / waffle'), 450, { vegetarian: true }),
  make('crepe-fruits', 'desserts', txt('كريب فواكه', 'Crêpe / Pancake / Gaufre · Fruits', 'Fruit crêpe / pancake / waffle', 'Meyveli krep / pancake / waffle'), 650, { vegetarian: true }),
  make('baklava', 'desserts', txt('بقلاوة', 'Baklava', 'Baklava', 'Baklava'), 250, { featured: true, popular: true, image: '/images/baklava.jpg', description: txt('طبقات مقرمشة، فستق وشراب متوازن.', 'Crisp layers, pistachio and balanced syrup.', 'Crisp layers, pistachio and balanced syrup.', 'Çıtır katmanlar, Antep fıstığı ve dengeli şerbet.') }),
  make('kunefe', 'desserts', txt('كنافة', 'Künefe', 'Künefe', 'Künefe'), 450, { popular: true, image: '/images/baklava.jpg' }),
  make('kazandibi', 'desserts', txt('كازانديبي', 'Kazandibi', 'Kazandibi', 'Kazandibi'), 250),
  make('san-sebastian', 'desserts', txt('سان سيباستيان', 'San Sebastian', 'San Sebastian cheesecake', 'San Sebastian cheesecake'), 600, { popular: true, image: '/images/cheesecake.jpg', description: txt('إضافة اختيارية +100 دج: شوكولاتة (نوتيلا)، فستق أو فراولة.', 'Supplément optionnel +100 DA : chocolat (Nutella), pistache ou framboise.', 'Optional +100 DA topping: chocolate (Nutella), pistachio or raspberry.', 'İsteğe bağlı +100 DA ekleme: çikolata (Nutella), fıstık veya ahududu.') }),
  make('tiramisu', 'desserts', txt('تيراميسو', 'Tiramisu', 'Tiramisu', 'Tiramisu'), 400, { popular: true, description: txt('إضافة اختيارية +100 دج: فراولة أو توت.', 'Supplément optionnel +100 DA : framboise ou mûre.', 'Optional +100 DA topping: raspberry or mulberry.', 'İsteğe bağlı +100 DA ekleme: ahududu veya dut.') }),
];

export const featuredItems = ['karisik-izgara-tabagi', 'smash-burger', 'libanais-shawarma', 'blue-lagoon', 'cheesecake-classic', 'baklava']
  .map((id) => menuItems.find((item) => item.id === id)!)
  .filter(Boolean);

export function itemName(item: MenuItem, lang: Lang): string {
  return item.name[lang] || item.name.en;
}

export function itemDescription(item: MenuItem, lang: Lang): string {
  return item.description?.[lang] || categoryDescriptions[item.category][lang];
}

export function formatPrice(price: number, lang: Lang): string {
  return `${new Intl.NumberFormat(lang === 'ar' ? 'ar-DZ' : lang === 'fr' ? 'fr-DZ' : lang === 'tr' ? 'tr-TR' : 'en-DZ').format(price)} ${lang === 'ar' ? 'دج' : 'DA'}`;
}
