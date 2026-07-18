/* ==========================================================
   PARTIDOS
   ========================================================== */
const MATCHES = [
    {
        id: "brasil", img: "img/bra.jpg",
        es: { rival: "Brasil", cardDate: "20 Julio", cardPlace: "Tokio", fecha: "20 de Julio de 2026", hora: "18:30 (Hora Local)", lugar: "Ariake Arena, Tokio", extra: "Clásico mundial de alto voltaje. ¡Duelo imperdible de opuestas!" },
        en: { rival: "Brazil", cardDate: "July 20", cardPlace: "Tokyo", fecha: "July 20, 2026", hora: "6:30 PM (Local Time)", lugar: "Ariake Arena, Tokyo", extra: "A high-voltage world classic. A can't-miss duel between opposite hitters!" },
        tr: { rival: "Brezilya", cardDate: "20 Temmuz", cardPlace: "Tokyo", fecha: "20 Temmuz 2026", hora: "18:30 (Yerel Saat)", lugar: "Ariake Arena, Tokyo", extra: "Yüksek gerilimli bir dünya klasiği. Çaprazlar arasında kaçırılmayacak bir düello!" }
    },
    {
        id: "italia", img: "img/ital.jpg",
        es: { rival: "Italia", cardDate: "25 Julio", cardPlace: "Roma", fecha: "25 de Julio de 2026", hora: "20:00 (Hora Local)", lugar: "Palazzetto dello Sport, Roma", extra: "Encuentro crucial para asegurar el liderato del grupo europeo." },
        en: { rival: "Italy", cardDate: "July 25", cardPlace: "Rome", fecha: "July 25, 2026", hora: "8:00 PM (Local Time)", lugar: "Palazzetto dello Sport, Rome", extra: "A crucial match to secure the lead in the European group." },
        tr: { rival: "İtalya", cardDate: "25 Temmuz", cardPlace: "Roma", fecha: "25 Temmuz 2026", hora: "20:00 (Yerel Saat)", lugar: "Palazzetto dello Sport, Roma", extra: "Avrupa grubunda liderliği garantilemek için kritik bir karşılaşma." }
    },
    {
        id: "usa", img: "img/usa.avif",
        es: { rival: "USA", cardDate: "30 Julio", cardPlace: "París", fecha: "30 de Julio de 2026", hora: "17:00 (Hora Local)", lugar: "South Paris Arena, París", extra: "Revancha de las semifinales anteriores. Estrategia y potencia pura." },
        en: { rival: "USA", cardDate: "July 30", cardPlace: "Paris", fecha: "July 30, 2026", hora: "5:00 PM (Local Time)", lugar: "South Paris Arena, Paris", extra: "A rematch of the previous semifinal. Pure strategy and power." },
        tr: { rival: "ABD", cardDate: "30 Temmuz", cardPlace: "Paris", fecha: "30 Temmuz 2026", hora: "17:00 (Yerel Saat)", lugar: "South Paris Arena, Paris", extra: "Önceki yarı finalin rövanşı. Saf strateji ve güç." }
    },
    {
        id: "china", img: "img/china.avif",
        es: { rival: "China", cardDate: "16 Noviembre", cardPlace: "Beijing", fecha: "16 de Noviembre de 2026", hora: "19:15 (Hora Local)", lugar: "Capital Indoor Stadium, Beijing", extra: "Cierre de la gira asiática frente a la muralla defensiva china." },
        en: { rival: "China", cardDate: "November 16", cardPlace: "Beijing", fecha: "November 16, 2026", hora: "7:15 PM (Local Time)", lugar: "Capital Indoor Stadium, Beijing", extra: "The closing match of the Asian tour against China's defensive wall." },
        tr: { rival: "Çin", cardDate: "16 Kasım", cardPlace: "Pekin", fecha: "16 Kasım 2026", hora: "19:15 (Yerel Saat)", lugar: "Capital Indoor Stadium, Pekin", extra: "Çin'in savunma duvarına karşı Asya turunun kapanış maçı." }
    }
];

/* ==========================================================
   JUGADORAS
   ========================================================== */
const PLAYERS = [
    {
        id: "karakurt", img: "img/ebrar.jpeg", nombre: "Ebrar Karakurt",
        es: { posicion: "Opuesta", nombreCompleto: "Ebrar Karakurt", edad: "26 años", cumpleanos: "17 de enero de 2000",
            hobbie: "DJ en fiestas privadas, coleccionar zapatillas urbanas de edición limitada y los videojuegos de carrera.",
            ingreso: "Formada en las categorías juveniles del VakifBank SK, debutó con la selección mayor en 2018 tras brillar en los campeonatos mundiales Sub-18 y Sub-23.",
            personalidad: "Extrovertida, apasionada y sumamente expresiva. Es conocida por su energía contagiosa, sus celebraciones eufóricas y su fuerte conexión emocional con la tribuna.",
            info: "Es una de las jugadoras más icónicas y determinantes del voley moderno. Tras consolidarse en la liga turca, llevó su talento a las ligas de Italia y Rusia, manteniéndose como un pilar ofensivo indispensable para las 'Sultanas de la Red' gracias a su potente remate y versatilidad." },
        en: { posicion: "Opposite Hitter", nombreCompleto: "Ebrar Karakurt", edad: "26 years old", cumpleanos: "January 17, 2000",
            hobbie: "DJing at private parties, collecting limited-edition sneakers, and racing video games.",
            ingreso: "Trained in VakıfBank SK's youth ranks, she debuted with the senior national team in 2018 after shining at the U18 and U23 World Championships.",
            personalidad: "Outgoing, passionate, and highly expressive. Known for her contagious energy, euphoric celebrations, and strong bond with the crowd.",
            info: "One of the most iconic and decisive players in modern volleyball. After establishing herself in the Turkish league, she took her talent to the Italian and Russian leagues, remaining an essential offensive pillar for the 'Sultans of the Net' thanks to her powerful spike and versatility." },
        tr: { posicion: "Pasör Çaprazı", nombreCompleto: "Ebrar Karakurt", edad: "26 yaşında", cumpleanos: "17 Ocak 2000",
            hobbie: "Özel partilerde DJ'lik yapmak, limitli üretim spor ayakkabı koleksiyonu ve yarış video oyunları.",
            ingreso: "VakıfBank SK altyapısında yetişti; 18 Yaş Altı ve 23 Yaş Altı dünya şampiyonalarında parladıktan sonra 2018'de A Milli Takım'a debüt yaptı.",
            personalidad: "Dışa dönük, tutkulu ve son derece anlatımcı. Bulaşıcı enerjisi, coşkulu kutlamaları ve tribünle kurduğu güçlü bağla tanınır.",
            info: "Modern voleybolun en ikonik ve belirleyici oyuncularından biri. Türkiye liginde kendini kanıtladıktan sonra yeteneğini İtalya ve Rusya liglerine taşıdı; güçlü smaçı ve çok yönlülüğü sayesinde 'Filenin Sultanları' için vazgeçilmez bir hücum gücü olmaya devam ediyor." }
    },
    {
        id: "erdem", img: "img/eda-erdem.jpg", nombre: "Eda Erdem",
        es: { posicion: "Bloqueo Central", nombreCompleto: "Eda Erdem Dündar", edad: "38 años", cumpleanos: "22 de junio de 1987",
            hobbie: "La pintura al óleo, la jardinería botánica y participar activamente en fundaciones de rescate animal",
            ingreso: "Se unió a la selección nacional absoluta en 2005, tras consolidarse rápidamente como la mejor bloqueadora de la liga local con el Beşiktaş.",
            personalidad: "Líder natural, serena y disciplinada. Transmite una enorme seguridad y respeto tanto dentro como fuera de la cancha, siendo la mentora de las nuevas generaciones.",
            info: "Es la legendaria e histórica capitana de la selección de Turquía y del Fenerbahçe SK (donde juega desde 2008 y tiene una estatua en su honor). Ha liderado al país en múltiples Juegos Olímpicos y fue pieza fundamental en la histórica racha de oro del equipo en el Campeonato Europeo y la Nations League." },
        en: { posicion: "Middle Blocker", nombreCompleto: "Eda Erdem Dündar", edad: "38 years old", cumpleanos: "June 22, 1987",
            hobbie: "Oil painting, botanical gardening, and actively volunteering with animal rescue foundations.",
            ingreso: "She joined the senior national team in 2005 after quickly establishing herself as the best blocker in the domestic league with Beşiktaş.",
            personalidad: "A natural leader, calm and disciplined. She conveys enormous confidence and respect both on and off the court, mentoring the newer generations.",
            info: "The legendary, historic captain of both the Turkish national team and Fenerbahçe SK (where she has played since 2008 and has a statue in her honor). She has led the country through multiple Olympic Games and was a key piece in the team's historic golden run at the European Championship and the Nations League." },
        tr: { posicion: "Orta Oyuncu", nombreCompleto: "Eda Erdem Dündar", edad: "38 yaşında", cumpleanos: "22 Haziran 1987",
            hobbie: "Yağlı boya resim, botanik bahçecilik ve hayvan kurtarma vakıflarında aktif gönüllülük.",
            ingreso: "Beşiktaş'ta yerel ligin en iyi blokörü olarak kısa sürede öne çıktıktan sonra 2005'te A Milli Takım'a katıldı.",
            personalidad: "Doğal bir lider; sakin ve disiplinli. Sahada ve sahne dışında büyük bir güven ve saygı yayar, yeni nesillere mentorluk yapar.",
            info: "Türkiye Milli Takımı'nın ve Fenerbahçe SK'nın (2008'den beri forma giydiği, onuruna heykeli olan) efsanevi ve tarihi kaptanı. Ülkeyi birçok Olimpiyat Oyunları'nda temsil etti ve takımın Avrupa Şampiyonası ile Milletler Ligi'ndeki tarihi altın serisinde kilit bir parça oldu." }
    },
    {
        id: "vargas", img: "img/melissa-vargas.jpg", nombre: "Melissa Vargas",
        es: { posicion: "Opuesta", nombreCompleto: "Melissa Teresa Vargas Abreu", edad: "26 años", cumpleanos: "16 de octubre de 1999",
            hobbie: "Cambiar drásticamente de estilo y color de cabello, bailar ritmos caribeños y jugar baloncesto callejero.",
            ingreso: "Tras recibir la ciudadanía turca en 2021 de manos del propio presidente del país, cumplió el periodo de espera de la FIVB y debutó oficialmente con la selección en 2023.",
            personalidad: "Competitiva, carismática y de perfil humilde. Aunque es una superestrella mundial, mantiene un trato muy cercano y alegre que enamoró instantáneamente a la fanaticada.",
            info: "Considerada por muchos como la jugadora más dominante del planeta. Debutó con la selección de Cuba a los 13 años antes de emigrar. Con su llegada a la selección de Turquía, el equipo dio el salto definitivo a la gloria internacional, logrando el MVP de la Liga de Naciones y el Campeonato Europeo gracias a sus remates y saques que superan los 100 km/h." },
        en: { posicion: "Opposite Hitter", nombreCompleto: "Melissa Teresa Vargas Abreu", edad: "26 years old", cumpleanos: "October 16, 1999",
            hobbie: "Drastically changing her hairstyle and color, dancing to Caribbean rhythms, and playing street basketball.",
            ingreso: "After receiving Turkish citizenship in 2021 from the country's own president, she completed the FIVB waiting period and officially debuted with the national team in 2023.",
            personalidad: "Competitive, charismatic, and down-to-earth. Although a global superstar, she keeps a warm, cheerful manner that instantly won over the fanbase.",
            info: "Considered by many to be the most dominant player on the planet. She debuted with the Cuban national team at age 13 before emigrating. With her arrival to Turkey's national team, the squad took the definitive leap to international glory, earning MVP honors at the Nations League and the European Championship thanks to spikes and serves that top 100 km/h." },
        tr: { posicion: "Pasör Çaprazı", nombreCompleto: "Melissa Teresa Vargas Abreu", edad: "26 yaşında", cumpleanos: "16 Ekim 1999",
            hobbie: "Saç stilini ve rengini sık sık kökten değiştirmek, Karayip ritimleriyle dans etmek ve sokak basketbolu oynamak.",
            ingreso: "2021'de ülkenin cumhurbaşkanından Türk vatandaşlığını aldıktan sonra FIVB bekleme süresini tamamladı ve 2023'te resmen Milli Takım'a debüt yaptı.",
            personalidad: "Rekabetçi, karizmatik ve alçakgönüllü bir profile sahip. Dünya çapında bir yıldız olmasına rağmen taraftarları anında kendine hayran bırakan sıcak ve neşeli bir tavrı var.",
            info: "Birçok kişi tarafından gezegenin en baskın oyuncusu olarak kabul ediliyor. Göç etmeden önce 13 yaşında Küba Milli Takımı ile debüt yaptı. Türkiye Milli Takımı'na katılımıyla birlikte takım uluslararası zafere kesin sıçramayı yaptı; 100 km/s'i aşan smaçları ve servisleri sayesinde Milletler Ligi ve Avrupa Şampiyonası'nda MVP ödülünü kazandı." }
    },
    {
        id: "gunes", img: "img/zehra-gunes.jpg", nombre: "Zehra Güneş",
        es: { posicion: "Bloqueo Central", nombreCompleto: "Zehra Güneş", edad: "26 años", cumpleanos: "7 de julio de 1999",
            hobbie: "La fotografía de moda, el modelaje para revistas internacionales y viajar a playas paradisíacas.",
            ingreso: "Ascendió de manera meteórica a través de la prestigiosa cantera del VakifBank SK y se ganó su convocatoria a la selección absoluta en la temporada 2018.",
            personalidad: "Enfocada, elegante y sumamente carismática. Posee una gran inteligencia táctica en el juego y es una de las atletas más influyentes a nivel mediático mundial.",
            info: "Se ha consolidado como una muralla defensiva implacable en la red y una de las mejores centrales del mundo. Multicampeona de la Champions League de voley con su club, su lectura de juego espectacular y agilidad para el bloqueo han sido cruciales para mantener a Turquía en la cima del ranking mundial." },
        en: { posicion: "Middle Blocker", nombreCompleto: "Zehra Güneş", edad: "26 years old", cumpleanos: "July 7, 1999",
            hobbie: "Fashion photography, modeling for international magazines, and traveling to paradise beaches.",
            ingreso: "She rose meteorically through VakıfBank SK's prestigious youth academy and earned her call-up to the senior national team in the 2018 season.",
            personalidad: "Focused, elegant, and highly charismatic. She has great tactical game intelligence and is one of the most media-influential athletes in the world.",
            info: "She has established herself as an unyielding defensive wall at the net and one of the best middle blockers in the world. A multiple-time Champions League winner with her club, her spectacular game reading and blocking agility have been crucial in keeping Turkey at the top of the world ranking." },
        tr: { posicion: "Orta Oyuncu", nombreCompleto: "Zehra Güneş", edad: "26 yaşında", cumpleanos: "7 Temmuz 1999",
            hobbie: "Moda fotoğrafçılığı, uluslararası dergiler için modellik ve cennet plajlarına seyahat etmek.",
            ingreso: "VakıfBank SK'nın prestijli altyapısında hızla yükseldi ve 2018 sezonunda A Milli Takım'a çağrıldı.",
            personalidad: "Odaklanmış, zarif ve son derece karizmatik. Oyunda büyük bir taktiksel zekaya sahip ve dünya çapında medyada en etkili sporculardan biri.",
            info: "Filede karşı konulmaz bir savunma duvarı ve dünyanın en iyi orta oyuncularından biri olarak kendini kanıtladı. Kulübüyle birlikte defalarca Şampiyonlar Ligi kazandı; olağanüstü oyun okuma yeteneği ve blok çevikliği, Türkiye'yi dünya sıralamasının zirvesinde tutmada kritik rol oynadı." }
    }
];

/* ==========================================================
   VIAJES
   ========================================================== */
const TRIPS = [
    {
        id: "roma", img: "img/roma.jpg",
        es: { titulo: "Viaje a Roma", subtitulo: "Incluye entrada + hotel", estadia: "6 Días / 5 Noches", hotel: "Hotel Artemide (4 Estrellas Premium - Centro Urbano)", tours: "Coliseo Romano, Fontana di Trevi, Panteón de Agripa y un tour gastronómico privado por el barrio de Trastevere.", costo: "$1,850 USD por persona (Sujeto a cambios)", detalles: "El paquete te asegura boletos VIP preferenciales en primera fila para los partidos de la selección, traslados directos privados hotel-estadio-hotel y seguro de viaje internacional integral." },
        en: { titulo: "Trip to Rome", subtitulo: "Ticket + hotel included", estadia: "6 Days / 5 Nights", hotel: "Hotel Artemide (4-Star Premium - City Center)", tours: "Roman Colosseum, Trevi Fountain, Pantheon of Agrippa, and a private food tour through the Trastevere neighborhood.", costo: "$1,850 USD per person (Subject to change)", detalles: "The package guarantees preferential VIP front-row tickets to the national team's matches, private hotel-stadium-hotel transfers, and comprehensive international travel insurance." },
        tr: { titulo: "Roma Gezisi", subtitulo: "Bilet + otel dahil", estadia: "6 Gün / 5 Gece", hotel: "Hotel Artemide (4 Yıldız Premium - Şehir Merkezi)", tours: "Roma Kolezyumu, Trevi Çeşmesi, Agrippa Pantheon'u ve Trastevere semtinde özel bir gastronomi turu.", costo: "Kişi başı 1.850 USD (Değişikliğe tabidir)", detalles: "Paket, milli takım maçları için ön sırada ayrıcalıklı VIP bilet, özel otel-stadyum-otel transferleri ve kapsamlı uluslararası seyahat sigortası garanti eder." }
    },
    {
        id: "tokio", img: "img/tok.jpg",
        es: { titulo: "Viaje a Tokio", subtitulo: "Tour completo + partido", estadia: "8 Días / 7 Noches", hotel: "Shinjuku Granbell Hotel (Ubicación tecnológica céntrica)", tours: "Cruce de Shibuya, Templo Senso-ji en Asakusa, subida a la Tokyo Skytree y un recorrido guiado por el barrio electrónico de Akihabara.", costo: "$2,900 USD por persona (Incluye vuelos)", detalles: "Incluye pasajes de avión ida y vuelta, traslados en el tren bala (Shinkansen), entrada garantizada en zona preferencial para los encuentros de voley y asistencia bilingüe 24/7." },
        en: { titulo: "Trip to Tokyo", subtitulo: "Full tour + match", estadia: "8 Days / 7 Nights", hotel: "Shinjuku Granbell Hotel (Centrally located, tech-district hub)", tours: "Shibuya Crossing, Senso-ji Temple in Asakusa, a ride up the Tokyo Skytree, and a guided tour of the Akihabara electronics district.", costo: "$2,900 USD per person (Flights included)", detalles: "Includes round-trip flights, Shinkansen bullet train transfers, guaranteed premium-zone seating for the volleyball matches, and 24/7 bilingual support." },
        tr: { titulo: "Tokyo Gezisi", subtitulo: "Tam tur + maç", estadia: "8 Gün / 7 Gece", hotel: "Shinjuku Granbell Hotel (Teknoloji semtinde merkezi konum)", tours: "Shibuya Kavşağı, Asakusa'daki Senso-ji Tapınağı, Tokyo Skytree çıkışı ve Akihabara elektronik semtinde rehberli bir tur.", costo: "Kişi başı 2.900 USD (Uçak dahil)", detalles: "Gidiş-dönüş uçak biletleri, Shinkansen hızlı tren transferleri, voleybol maçları için garantili ayrıcalıklı bölge koltuğu ve 7/24 iki dilli destek dahildir." }
    },
    {
        id: "paris", img: "img/par.jpeg",
        es: { titulo: "Viaje a París", subtitulo: "Experiencia premium", estadia: "5 Días / 4 Noches", hotel: "Les Jardins d'Eiffel (Con vista espectacular a la Torre Eiffel)", tours: "Museo del Louvre, Catedral de Notre-Dame, paseo nocturno en crucero por el río Sena y caminata por los Campos Elíseos.", costo: "$2,100 USD por persona", detalles: "Vive el glamour parisino combinando el deporte de élite con la cultura. El plan premium incluye una cena exclusiva de bienvenida, accesos rápidos 'Fast Pass' sin filas en los museos y asientos de categoría superior en el South Paris Arena." },
        en: { titulo: "Trip to Paris", subtitulo: "Premium experience", estadia: "5 Days / 4 Nights", hotel: "Les Jardins d'Eiffel (With a stunning view of the Eiffel Tower)", tours: "Louvre Museum, Notre-Dame Cathedral, a nighttime cruise on the Seine, and a walk along the Champs-Élysées.", costo: "$2,100 USD per person", detalles: "Experience Parisian glamour by combining elite sport with culture. The premium plan includes an exclusive welcome dinner, museum Fast Pass access with no lines, and upper-tier seating at the South Paris Arena." },
        tr: { titulo: "Paris Gezisi", subtitulo: "Premium deneyim", estadia: "5 Gün / 4 Gece", hotel: "Les Jardins d'Eiffel (Eyfel Kulesi'ne muhteşem manzaralı)", tours: "Louvre Müzesi, Notre-Dame Katedrali, Seine Nehri'nde gece turu ve Champs-Élysées'de bir yürüyüş.", costo: "Kişi başı 2.100 USD", detalles: "Elit sporu kültürle birleştirerek Paris'in ışıltısını yaşayın. Premium plan; özel bir karşılama yemeği, müzelerde sırasız 'Fast Pass' girişi ve South Paris Arena'da üst kategori koltukları içerir." }
    },
    {
        id: "beijing", img: "img/beijing.jpeg",
        es: { titulo: "Viaje a Beijing", subtitulo: "Experiencia VIP", estadia: "7 Días / 6 Noches", hotel: "The Grand New Century Hotel Beijing (Lujo de Categoría Superior)", tours: "La Gran Muralla China (Sección Mutianyu), La Ciudad Prohibida, el Palacio de Verano y un recorrido por la Villa Olímpica.", costo: "$2,650 USD por persona", detalles: "Un viaje exclusivo diseñado para nuestros clientes VIP. Cuenta con traductores especializados de habla hispana, transporte privado de lujo, boletos en Palco Ejecutivo para los partidos y un pase único de acceso para ver los entrenamientos a puerta cerrada de la selección." },
        en: { titulo: "Trip to Beijing", subtitulo: "VIP experience", estadia: "7 Days / 6 Nights", hotel: "The Grand New Century Hotel Beijing (Top-tier luxury)", tours: "The Great Wall of China (Mutianyu Section), the Forbidden City, the Summer Palace, and a tour of the Olympic Village.", costo: "$2,650 USD per person", detalles: "An exclusive trip designed for our VIP clients. It includes specialized Spanish-speaking translators, private luxury transportation, Executive Box tickets for the matches, and a unique access pass to watch the national team's closed-door training sessions." },
        tr: { titulo: "Pekin Gezisi", subtitulo: "VIP deneyim", estadia: "7 Gün / 6 Gece", hotel: "The Grand New Century Hotel Beijing (Üst düzey lüks)", tours: "Çin Seddi (Mutianyu Bölümü), Yasak Şehir, Yazlık Saray ve Olimpiyat Köyü turu.", costo: "Kişi başı 2.650 USD", detalles: "VIP misafirlerimiz için özel olarak tasarlanmış bir gezi. İspanyolca konuşan uzman tercümanlar, özel lüks ulaşım, maçlar için loca bileti ve milli takımın kapalı kapılar ardındaki antrenmanlarını izleme ayrıcalığı sunar." }
    }
];

/* ==========================================================
   DESTINOS
   ========================================================== */
const DESTS = [
    {
        id: "ankara", img: "img/ankara.avif",
        es: { nombre: "Ankara", resena: "La imponente capital de Turquía, una mezcla perfecta de modernidad urbana y una profunda carga histórica y cultural.", lugares: "El Anitkabir (Mausoleo de Atatürk), el Castillo de Ankara con sus vistas panorámicas, y el Museo de las Civilizaciones de Anatolia.", zonas: "Barrio histórico de Altindağ (casas otomanas tradicionales), la moderna Plaza Kizilay y el tranquilo Parque Gençlik.", tipTour: "Ideal para los amantes de la historia, la arqueología y quienes desean conocer el centro administrativo y deportivo del país." },
        en: { nombre: "Ankara", resena: "Turkey's imposing capital, a perfect blend of urban modernity and deep historical and cultural weight.", lugares: "Anıtkabir (Atatürk's Mausoleum), Ankara Castle with its panoramic views, and the Museum of Anatolian Civilizations.", zonas: "The historic Altındağ district (traditional Ottoman houses), the modern Kızılay Square, and the tranquil Gençlik Park.", tipTour: "Ideal for history and archaeology lovers, and anyone who wants to see the country's administrative and sporting heart." },
        tr: { nombre: "Ankara", resena: "Türkiye'nin görkemli başkenti; kentsel modernlik ile derin tarihi ve kültürel mirasın kusursuz karışımı.", lugares: "Anıtkabir, panoramik manzaralı Ankara Kalesi ve Anadolu Medeniyetleri Müzesi.", zonas: "Geleneksel Osmanlı evleriyle tarihi Altındağ semti, modern Kızılay Meydanı ve huzurlu Gençlik Parkı.", tipTour: "Tarih ve arkeoloji severler ile ülkenin idari ve sportif kalbini görmek isteyenler için ideal." }
    },
    {
        id: "estambul", img: "img/ist.jpg",
        es: { nombre: "Estambul", resena: "La fascinante y mágica megalópolis que conecta literalmente dos continentes: Europa y Asia, divididos por el estrecho del Bósforo.", lugares: "La Mezquita Azul, la majestuosa Santa Sofía, el inmenso Palacio de Topkapi y el colorido Gran Bazar.", zonas: "Distrito histórico de Sultanahmet, el bohemio barrio de Galata, la avenida comercial Istiklal y las costas del Bósforo.", tipTour: "Perfecto para un choque cultural total, compras de especias y alfombras, y paseos en barco al atardecer." },
        en: { nombre: "Istanbul", resena: "The fascinating, magical megacity that literally connects two continents, Europe and Asia, split by the Bosphorus Strait.", lugares: "The Blue Mosque, the majestic Hagia Sophia, the immense Topkapı Palace, and the colorful Grand Bazaar.", zonas: "The historic district of Sultanahmet, the bohemian Galata neighborhood, İstiklal Avenue, and the shores of the Bosphorus.", tipTour: "Perfect for a full cultural immersion, shopping for spices and carpets, and sunset boat rides." },
        tr: { nombre: "İstanbul", resena: "Boğaz tarafından ikiye ayrılan, Avrupa ve Asya kıtalarını gerçek anlamda birbirine bağlayan büyüleyici, mistik megakent.", lugares: "Sultanahmet Camii (Mavi Cami), görkemli Ayasofya, devasa Topkapı Sarayı ve rengarenk Kapalıçarşı.", zonas: "Tarihi Sultanahmet bölgesi, bohem Galata semti, İstiklal Caddesi ve Boğaz kıyıları.", tipTour: "Tam bir kültürel deneyim, baharat ve halı alışverişi ve gün batımında tekne turları isteyenler için mükemmel." }
    },
    {
        id: "antalya", img: "img/antalya.jpg",
        es: { nombre: "Antalya", resena: "Conocida como la capital del turismo de la Riviera Turca, famosa por sus espectaculares paisajes marítimos bañados por el Mediterráneo.", lugares: "La monumental Puerta de Adriano, las impresionantes Cascadas Düden que caen directamente al mar, y el antiguo Teatro de Aspendos.", zonas: "Kaleiçi (el hermoso casco antiguo con calles empedradas), el puerto deportivo antiguo y la extensa Playa de Konyaalti.", tipTour: "Diseñado para quienes buscan combinar resorts de lujo, playas de aguas turquesas y ruinas arqueológicas imponentes." },
        en: { nombre: "Antalya", resena: "Known as the capital of tourism on the Turkish Riviera, famous for its spectacular Mediterranean coastal landscapes.", lugares: "The monumental Hadrian's Gate, the stunning Düden Waterfalls that plunge straight into the sea, and the ancient Aspendos Theatre.", zonas: "Kaleiçi (the beautiful old town with cobblestone streets), the old marina, and the long Konyaaltı Beach.", tipTour: "Designed for those looking to combine luxury resorts, turquoise-water beaches, and impressive archaeological ruins." },
        tr: { nombre: "Antalya", resena: "Akdeniz'in çarpıcı sahil manzaralarıyla ünlü, Türk Rivierası'nın turizm başkenti olarak bilinir.", lugares: "Görkemli Hadrianus Kapısı, doğrudan denize dökülen etkileyici Düden Şelaleleri ve antik Aspendos Tiyatrosu.", zonas: "Taş döşeli sokaklarıyla güzel eski şehir Kaleiçi, eski marina ve uzun Konyaaltı Plajı.", tipTour: "Lüks tatil köyleri, turkuaz sulu plajlar ve etkileyici arkeolojik kalıntıları bir arada yaşamak isteyenler için tasarlandı." }
    },
    {
        id: "esmirna", img: "img/esmir.jpg",
        es: { nombre: "Esmirna", resena: "La tercera ciudad más grande del país, considerada una joya liberal y relajada en la costa del espectacular Mar Egeo.", lugares: "La icónica Torre del Reloj en la Plaza Konak, el histórico ascensor público 'Asansör' y el antiguo Ágora romana al aire libre.", zonas: "El paseo marítimo de Kordon (ideal para caminar al atardecer), el vibrante mercado Kemeralti y el exclusivo barrio costero de Alsancak.", tipTour: "Excelente para paseos frente al mar, disfrutar de la gastronomía costera y usarla como puente para visitar las ruinas de Éfeso." },
        en: { nombre: "Izmir", resena: "The country's third-largest city, considered a relaxed, liberal gem on the coast of the spectacular Aegean Sea.", lugares: "The iconic Clock Tower in Konak Square, the historic 'Asansör' public elevator, and the ancient Roman Agora, open to the sky.", zonas: "The Kordon seaside promenade (ideal for a sunset walk), the vibrant Kemeraltı market, and the upscale coastal neighborhood of Alsancak.", tipTour: "Excellent for seaside walks, enjoying coastal cuisine, and using it as a gateway to visit the ruins of Ephesus." },
        tr: { nombre: "İzmir", resena: "Ülkenin üçüncü büyük kenti; muhteşem Ege Denizi kıyısında rahat ve özgür ruhlu bir inci olarak bilinir.", lugares: "Konak Meydanı'ndaki ikonik Saat Kulesi, tarihi 'Asansör' ve gökyüzüne açık antik Roma Agorası.", zonas: "Gün batımında yürüyüş için ideal Kordon sahili, canlı Kemeraltı çarşısı ve şık kıyı semti Alsancak.", tipTour: "Deniz kenarında yürüyüşler, kıyı mutfağının tadını çıkarmak ve Efes harabelerine geçiş noktası olarak kullanmak için mükemmel." }
    }
];
document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================================
       ESTADO DE IDIOMA
       ========================================================== */
    let currentLang = localStorage.getItem("idioma") || "es";

    function getPath(obj, path) {
        return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj);
    }

    function applyStaticTranslations() {
        const dict = T[currentLang];
        document.documentElement.lang = currentLang;
        document.getElementById("pageTitle").innerText = dict.pageTitle;

        document.querySelectorAll("[data-i18n]").forEach(el => {
            const value = getPath(dict, el.getAttribute("data-i18n"));
            if (value !== undefined) el.innerText = value;
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
            const value = getPath(dict, el.getAttribute("data-i18n-placeholder"));
            if (value !== undefined) el.setAttribute("placeholder", value);
        });

        document.querySelectorAll(".lang-btn").forEach(btn => {
            const active = btn.dataset.lang === currentLang;
            btn.classList.toggle("!bg-red-600", active);
            btn.classList.toggle("!text-white", active);
            btn.classList.toggle("!border-red-600", active);
        });

        if (usuarioLogueado) actualizarBotonLogin();
    }

    /* ==========================================================
       RENDER DE TARJETAS
       ========================================================== */
    function crearTarjeta(section, id, img, titulo, subtitulo, tall) {
        const div = document.createElement("div");
        div.dataset.section = section;
        div.dataset.id = id;
        div.className = "card group cursor-pointer w-60 rounded-xl overflow-hidden bg-white dark:bg-neutral-800 shadow-md hover:shadow-xl hover:-translate-y-2 hover:bg-zinc-50 dark:hover:bg-neutral-700 transition-all duration-300 flex flex-col items-center text-center pb-4";
        div.innerHTML = `
            <img src="${img}" alt="${titulo}" class="${tall ? 'h-80 card-img-tall' : 'h-36 card-img-normal'} w-full object-cover">
            <h3 class="mt-3 font-bold text-sm px-3">${titulo}</h3>
            ${subtitulo ? `<p class="text-zinc-500 dark:text-zinc-400 text-sm px-3 mt-1">${subtitulo}</p>` : ""}
        `;
        return div;
    }

    function renderCards() {
        const dict = T[currentLang];

        // Partidos
        const partidosGrid = document.getElementById("partidosGrid");
        partidosGrid.innerHTML = "";
        MATCHES.forEach(m => {
            const d = m[currentLang];
            const titulo = `${dict.teamPrefix} vs ${d.rival}`;
            const subtitulo = `${d.cardDate} - ${d.cardPlace}`;
            partidosGrid.appendChild(crearTarjeta("partidos", m.id, m.img, titulo, subtitulo, false));
        });

        // Jugadoras
        const jugadorasGrid = document.getElementById("jugadorasGrid");
        jugadorasGrid.innerHTML = "";
        PLAYERS.forEach(p => {
            const d = p[currentLang];
            jugadorasGrid.appendChild(crearTarjeta("jugadoras", p.id, p.img, p.nombre, `${dict.fields.jugadoras.posicion.replace("🏐 ", "")} ${d.posicion}`, true));
        });

        // Viajes
        const viajesGrid = document.getElementById("viajesGrid");
        viajesGrid.innerHTML = "";
        TRIPS.forEach(v => {
            const d = v[currentLang];
            viajesGrid.appendChild(crearTarjeta("viajes", v.id, v.img, d.titulo, d.subtitulo, false));
        });

        // Destinos
        const destinosGrid = document.getElementById("destinosGrid");
        destinosGrid.innerHTML = "";
        DESTS.forEach(dst => {
            const d = dst[currentLang];
            destinosGrid.appendChild(crearTarjeta("destinos", dst.id, dst.img, d.nombre, "", false));
        });
    }

    /* ==========================================================
       MODO CLARO / OSCURO
       ========================================================== */
    const btnTheme = document.getElementById("btnTheme");
    const temaGuardado = localStorage.getItem("tema");

    if (temaGuardado === "light") {
        document.documentElement.classList.remove("dark");
        btnTheme.innerText = "☀️";
    } else {
        document.documentElement.classList.add("dark");
        btnTheme.innerText = "🌙";
    }

    btnTheme.addEventListener("click", () => {
        document.documentElement.classList.toggle("dark");
        const esOscuro = document.documentElement.classList.contains("dark");
        btnTheme.innerText = esOscuro ? "🌙" : "☀️";
        localStorage.setItem("tema", esOscuro ? "dark" : "light");
    });

    /* ==========================================================
       SELECTOR DE IDIOMA
       ========================================================== */
    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            currentLang = btn.dataset.lang;
            localStorage.setItem("idioma", currentLang);
            applyStaticTranslations();
            renderCards();
            // Si hay un modal de info abierto, lo refrescamos para que no quede en el idioma anterior
            if (modal.classList.contains("flex") && modalAbiertoSeccion) {
                abrirModalTarjeta(modalAbiertoSeccion, modalAbiertoId);
            }
        });
    });

    /* ==========================================================
       MODAL DE INFORMACIÓN (partidos / jugadoras / viajes / destinos)
       ========================================================== */
    const modal = document.getElementById("modalViaje");
    const modalTitle = document.getElementById("modalTitle");
    const modalDescription = document.getElementById("modalDescription");
    const modalBodyContainer = document.getElementById("modalBodyContainer");
    const closeModal = document.querySelector(".close-modal");

    let modalAbiertoSeccion = null;
    let modalAbiertoId = null;

    const infoBoxClass = "text-left bg-zinc-50 dark:bg-neutral-950 p-4 rounded-lg border border-zinc-200 dark:border-neutral-700 leading-relaxed mb-2";
    const pClass = "mb-2 text-sm";
    const hrClass = "border-0 border-t border-zinc-200 dark:border-neutral-700 my-3";
    const extraClass = "text-zinc-500 dark:text-zinc-400 italic";
    const highlightClass = "text-red-600 font-bold";
    const justifyClass = "text-justify text-zinc-700 dark:text-zinc-200";

    function generarFormularioHTML(mensajePrompt) {
        const dict = T[currentLang];
        return `
            <p class="text-xs text-zinc-400 dark:text-zinc-500 mt-3 mb-1 text-left">${mensajePrompt}</p>
            <form id="modalForm" class="flex flex-col">
                <input type="text" placeholder="${dict.formName}" required class="w-full p-3 my-2 rounded-md border border-zinc-300 dark:border-neutral-600 bg-white dark:bg-neutral-950 text-inherit outline-none focus:border-red-600">
                <input type="email" placeholder="${dict.formEmail}" required class="w-full p-3 my-2 rounded-md border border-zinc-300 dark:border-neutral-600 bg-white dark:bg-neutral-950 text-inherit outline-none focus:border-red-600">
                <button type="submit" class="w-full p-3 mt-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-md transition">${dict.formSubmit}</button>
            </form>
        `;
    }

    document.body.addEventListener("submit", (e) => {
        if (e.target && e.target.id === "modalForm") {
            e.preventDefault();
            alert(T[currentLang].formAlert);
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        }
    });

    function abrirModalTarjeta(section, id) {
        const dict = T[currentLang];
        modalAbiertoSeccion = section;
        modalAbiertoId = id;
        modalDescription.innerText = dict.modalDesc[section] || "";

        if (section === "partidos") {
            const m = MATCHES.find(x => x.id === id);
            const d = m[currentLang];
            const f = dict.fields.partidos;
            modalTitle.innerText = `${dict.teamPrefix} vs ${d.rival}`;
            modalBodyContainer.innerHTML = `
                <div class="${infoBoxClass}">
                    <p class="${pClass}"><strong>${f.fecha}</strong> ${d.fecha}</p>
                    <p class="${pClass}"><strong>${f.hora}</strong> ${d.hora}</p>
                    <p class="${pClass}"><strong>${f.lugar}</strong> ${d.lugar}</p>
                    <hr class="${hrClass}">
                    <p class="${pClass} ${extraClass}"><strong>${f.extra}</strong> ${d.extra}</p>
                </div>
            `;
        } else if (section === "jugadoras") {
            const p = PLAYERS.find(x => x.id === id);
            const d = p[currentLang];
            const f = dict.fields.jugadoras;
            modalTitle.innerText = p.nombre;
            modalBodyContainer.innerHTML = `
                <div class="${infoBoxClass}">
                    <p class="${pClass} ${highlightClass}"><strong>${f.posicion}</strong> ${d.posicion}</p>
                    <p class="${pClass}"><strong>${f.nombre}</strong> ${d.nombreCompleto}</p>
                    <p class="${pClass}"><strong>${f.edad}</strong> ${d.edad} (${d.cumpleanos})</p>
                    <p class="${pClass}"><strong>${f.hobby}</strong> ${d.hobbie}</p>
                    <hr class="${hrClass}">
                    <p class="${pClass} ${justifyClass}"><strong>${f.ingreso}</strong> ${d.ingreso}</p>
                    <p class="${pClass} ${justifyClass}"><strong>${f.personalidad}</strong> ${d.personalidad}</p>
                    <p class="${pClass} ${justifyClass}"><strong>${f.trayectoria}</strong> ${d.info}</p>
                </div>
            `;
        } else if (section === "viajes") {
            const v = TRIPS.find(x => x.id === id);
            const d = v[currentLang];
            const f = dict.fields.viajes;
            modalTitle.innerText = d.titulo;
            modalBodyContainer.innerHTML = `
                <div class="${infoBoxClass} ${justifyClass}">
                    <p class="${pClass}"><strong>${f.estadia}</strong> ${d.estadia}</p>
                    <p class="${pClass}"><strong>${f.hotel}</strong> ${d.hotel}</p>
                    <p class="${pClass}"><strong>${f.tours}</strong> ${d.tours}</p>
                    <p class="${pClass}"><strong>${f.costo}</strong> ${d.costo}</p>
                    <hr class="${hrClass}">
                    <p class="${pClass} ${extraClass}"><strong>${f.detalles}</strong> ${d.detalles}</p>
                </div>
                ${generarFormularioHTML(dict.formPromptDefault)}
            `;
        } else if (section === "destinos") {
            const dst = DESTS.find(x => x.id === id);
            const d = dst[currentLang];
            const f = dict.fields.destinos;
            modalTitle.innerText = d.nombre;
            modalBodyContainer.innerHTML = `
                <div class="${infoBoxClass} ${justifyClass}">
                    <p class="${pClass}"><strong>${f.resena}</strong> ${d.resena}</p>
                    <p class="${pClass}"><strong>${f.lugares}</strong> ${d.lugares}</p>
                    <p class="${pClass}"><strong>${f.zonas}</strong> ${d.zonas}</p>
                    <hr class="${hrClass}">
                    <p class="${pClass} ${extraClass}"><strong>${f.tipTour}</strong> ${d.tipTour}</p>
                </div>
                ${generarFormularioHTML(dict.formPromptDestino)}
            `;
        }

        modal.classList.remove("hidden");
        modal.classList.add("flex");
    }

    // Delegación de clicks en las 4 grillas (funciona sin importar el idioma activo)
    ["partidosGrid", "jugadorasGrid", "viajesGrid", "destinosGrid"].forEach(gridId => {
        document.getElementById(gridId).addEventListener("click", (e) => {
            const tarjeta = e.target.closest(".card");
            if (!tarjeta) return;
            abrirModalTarjeta(tarjeta.dataset.section, tarjeta.dataset.id);
        });
    });

    closeModal.addEventListener("click", () => {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
    });

    /* ==========================================================
       LOGIN
       ========================================================== */
    const loginModal = document.getElementById("loginModal");
    const btnLogin = document.getElementById("btnLogin");
    const closeLogin = document.querySelector(".close-login");
    const loginForm = document.getElementById("loginForm");
    const loginModalContent = loginModal.firstElementChild;

    const btnTogglePassword = document.getElementById("btnTogglePassword");
    const inputClave = document.getElementById("clave");

    btnTogglePassword.addEventListener("click", () => {
        if (inputClave.type === "password") {
            inputClave.type = "text";
            btnTogglePassword.innerText = "🙈";
        } else {
            inputClave.type = "password";
            btnTogglePassword.innerText = "👁️";
        }
    });

    let usuarioLogueado = false;
    let nombreUsuarioActual = "";

    function activarBotonCerrarLogin() {
        const botonCerrar = loginModal.querySelector(".close-login");
        if (botonCerrar) {
            botonCerrar.addEventListener("click", () => {
                loginModal.classList.add("hidden");
                loginModal.classList.remove("flex");
            });
        }
    }
    activarBotonCerrarLogin();

    function actualizarBotonLogin() {
        if (usuarioLogueado) {
            btnLogin.innerText = `${T[currentLang].greetingPrefix} ${nombreUsuarioActual}`;
        } else {
            btnLogin.innerText = T[currentLang].login;
        }
    }

    btnLogin.addEventListener("click", () => {
        if (!usuarioLogueado) {
            loginModal.classList.remove("hidden");
            loginModal.classList.add("flex");
        }
    });

    function pintarBienvenida() {
        const dict = T[currentLang];
        loginModalContent.innerHTML = `
            <span class="close-login absolute top-4 right-5 text-2xl font-bold cursor-pointer text-zinc-400 hover:text-red-600">&times;</span>
            <h2 class="text-red-600 text-2xl font-bold text-center mt-4 pr-6">${dict.welcomeTitle.replace("{name}", nombreUsuarioActual)}</h2>
            <div class="text-center bg-zinc-50 dark:bg-neutral-950 p-4 rounded-lg border border-zinc-200 dark:border-neutral-700 leading-relaxed mt-4">
                <p class="mb-2 text-sm">${dict.welcomeThanks}</p>
                <p class="mb-2 text-sm">${dict.welcomePriority}</p>
            </div>
            <button class="w-full p-3 mt-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-md transition" id="btnEntendido">${dict.welcomeButton}</button>
        `;
        activarBotonCerrarLogin();
        const btnEntendido = loginModalContent.querySelector("#btnEntendido");
        if (btnEntendido) {
            btnEntendido.addEventListener("click", () => {
                loginModal.classList.add("hidden");
                loginModal.classList.remove("flex");
            });
        }
    }

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        nombreUsuarioActual = document.getElementById("usuario").value;
        usuarioLogueado = true;

        btnLogin.classList.add("!bg-transparent", "!text-inherit", "!px-0", "!py-0", "!cursor-default", "!scale-100", "underline", "decoration-red-600", "decoration-2", "underline-offset-4");
        actualizarBotonLogin();

        pintarBienvenida();
    });

    // Temporizador de 20 segundos
    setTimeout(() => {
        const modalViajeAbierto = modal.classList.contains("flex");
        if (!usuarioLogueado && !modalViajeAbierto) {
            const loginTitle = loginModal.querySelector("h2");
            if (loginTitle) loginTitle.innerText = T[currentLang].timerLoginTitle;
            loginModal.classList.remove("hidden");
            loginModal.classList.add("flex");
        }
    }, 20000);

    window.addEventListener("click", (e) => {
        if (e.target === modal) { modal.classList.add("hidden"); modal.classList.remove("flex"); }
        if (e.target === loginModal) { loginModal.classList.add("hidden"); loginModal.classList.remove("flex"); }
    });

    /* ==========================================================
       MENÚ HAMBURGUESA
       ========================================================== */
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const menuNav = document.getElementById("menuNav");
    const menuOverlay = document.getElementById("menuOverlay");
    const closeMenuBtn = document.getElementById("closeMenuBtn");

    function abrirMenu() {
        menuNav.classList.remove("translate-x-full");
        menuOverlay.classList.remove("hidden");
        hamburgerBtn.querySelectorAll(".hbar")[0].classList.add("translate-y-[9px]", "rotate-45", "!bg-red-600");
        hamburgerBtn.querySelectorAll(".hbar")[1].classList.add("opacity-0");
        hamburgerBtn.querySelectorAll(".hbar")[2].classList.add("-translate-y-[9px]", "-rotate-45", "!bg-red-600");
    }

    function cerrarMenu() {
        menuNav.classList.add("translate-x-full");
        menuOverlay.classList.add("hidden");
        hamburgerBtn.querySelectorAll(".hbar")[0].classList.remove("translate-y-[9px]", "rotate-45", "!bg-red-600");
        hamburgerBtn.querySelectorAll(".hbar")[1].classList.remove("opacity-0");
        hamburgerBtn.querySelectorAll(".hbar")[2].classList.remove("-translate-y-[9px]", "-rotate-45", "!bg-red-600");
    }

    hamburgerBtn.addEventListener("click", () => {
        menuNav.classList.contains("translate-x-full") ? abrirMenu() : cerrarMenu();
    });
    closeMenuBtn.addEventListener("click", cerrarMenu);
    menuOverlay.addEventListener("click", cerrarMenu);

    // Desplazamiento suave + auto-cierre del menú al elegir una sección
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", (e) => {
            const targetId = link.getAttribute("href");
            if (targetId && targetId.startsWith("#")) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                if (targetSection) targetSection.scrollIntoView({ behavior: "smooth" });
            }
            cerrarMenu();
        });
    });

    /* ==========================================================
       INICIALIZACIÓN
       ========================================================== */
    applyStaticTranslations();
    renderCards();
});