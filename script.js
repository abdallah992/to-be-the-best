// بيانات اللغات مع صور رمزية
const languagesData = [
    {
        name: "الألمانية",
        img: "https://flagcdn.com/w320/de.png",
        youtube: [
            {title: "Madrasetna Breaktime", url: "https://www.youtube.com/@Madrasetnabreaktime"},
            {title: "Deutsch für Araber الألمانيّة للعرب", url: "https://youtube.com/@deutsch.fuer.araber?si=gT0-qwL0ZACEUdCB"},
            {title: "Deutsch Für Araber", url: "https://youtube.com/@deutschmitarabien?si=7NVe2L0uXeDFWlKs"},
            {title: "Yousif Nasser", url: "https://youtube.com/@yousifnasser8685?si=DxVkrcTOLm9AKORO"}
        ],
        platforms: [
            {title: "ادراك", url: "https://www.edraak.org/"},
            {title: "Busuu", url: "https://www.busuu.com/"},
            {title: "Memrise", url: "https://www.memrise.com/"}
        ],
        downloads: [
            {title: "ملزمة الماني 1", url: "https://www.mediafire.com/file/72j0q3to1f4o5sj/Bildwörterbuch+Die+1.000+wichtigsten+Wörter+in+Bildern+erklärt.pdf/file"},
            {title: "ملزمة الماني 2", url: "https://www.mediafire.com/file/i6zpqng4eebvfkm/Leitfaden.pdf/file"}
        ],
        apps: [
            {title: "تطبيق Duolingo للألمانية", url: "https://play.google.com/store/apps/details?id=com.duolingo"},
            {title: "تطبيق Babbel للألمانية", url: "https://www.babbel.com/ar/app"}
        ],
        app: [
            {title: "تطبيق Duolingo للألمانية", url: "https://apps.microsoft.com/detail/9WZDNCRCV5XN?hl=en-us&gl=EG&ocid=pdpshare"}
        ]
    },
    {
        name: "الفرنسية",
        img: "https://flagcdn.com/w320/fr.png",
        youtube: [
            {title: "Madrasetna Breaktime", url: "https://www.youtube.com/@Madrasetnabreaktime"},
            {title: "Cours Bouchra", url: "https://youtube.com/@coursbouchra?si=2L31bnlR4S-OxsDP"},
            {title: "Learn English & French with Asmae", url: "https://youtube.com/@learnenglishwithasmae?si=nKTisgP5s-TX6Knu"},

        ],

        platforms: [
            {title: "ادراك", url: "https://www.edraak.org/"},
            {title: "رواق", url: "https://www.rwaq.org/"},
            {title: "Busuu", url: "https://www.busuu.com/"},
            {title: "Memrise", url: "https://www.memrise.com/"},
        ],
        downloads: [
            {title: "ملزمة فرنسي 1", url: "https://www.mediafire.com/file/qtu01oe2vq7xjmd/Noor-Book.com++تعليم+اللغة+الفرنسية+3000+كلمة+2+.pdf/file"}
        ],
        apps: [
            {title: "تطبيق Mondly للفرنسية", url: "https://play.google.com/store/apps/details?id=com.atistudios.mondly.fr"},
            {title: "تطبيق Busuu للفرنسية", url: "https://www.busuu.com/ar/app"}
        ],
        app: [
            {title: "تطبيق Duolingo للفرنسية", url: "https://apps.microsoft.com/detail/9WZDNCRCV5XN?hl=en-us&gl=EG&ocid=pdpshare"}
        ]
    },
    {
        name: "الإيطالية",
        img: "https://flagcdn.com/w320/it.png",
        youtube: [
            {title: "Madrasetna Breaktime", url: "https://www.youtube.com/@Madrasetnabreaktime"},
            {title: "Monde de Nadia Chikhaoui", url: "https://youtube.com/@mondedenadiachikhaoui5849?si=MZWyb_5Kr2s7yAS5"},
            {title: "The Segurendos", url: "https://youtube.com/@thesegurendos?si=jJ-0bLGVcXTwZn2e"}
        ],
        platforms: [
            {title: "ادراك", url: "https://www.edraak.org/"},
            {title: "رواق", url: "https://www.rwaq.org/"},
            {title: "Busuu", url: "https://www.busuu.com/"},
            {title: "Memrise", url: "https://www.memrise.com/"}
        ],
        apps: [
            {title: "تطبيق Duolingo للإيطالية", url: "https://play.google.com/store/apps/details?id=com.duolingo"},
            {title: "تطبيق Busuu للإيطالية", url: "https://www.busuu.com/ar/app"}
        ],
        app: [
            {title: "تطبيق Duolingo للإيطالية", url: "https://apps.microsoft.com/detail/9WZDNCRCV5XN?hl=en-us&gl=EG&ocid=pdpshare"}
        ]
    },
    {
        name: "الإسبانية",
        img: "https://flagcdn.com/w320/es.png",
        youtube: [
            {title: "Madrasetna Breaktime", url: "https://www.youtube.com/@Madrasetnabreaktime"},
            {title: "What's up Spain", url: "https://youtube.com/channel/UCtDAIVlTPeB1L9CORifGS1Q?si=RFnNz1D2tZHOe_q2"},
            {title: "Learn Spanish With EyaKh", url: "https://youtube.com/@learnspanish_with_eyakhas?si=IqtGYBq-PkV-Ytmv"}
        ],
        platforms: [
            {title: "ادراك", url: "https://www.edraak.org/"},
            {title: "Busuu", url: "https://www.busuu.com/"},
            {title: "Memrise", url: "https://www.memrise.com/"}
        ],
        downloads: [
            {title: "ملزمة اسباني 1", url: "https://www.mediafire.com/file/ec24skey2f6f1i9/Noor-Book.com++تعلم+الأسبانية.pdf/file"}
        ],
        apps: [
            {title: "تطبيق Duolingo للإسبانية", url: "https://play.google.com/store/apps/details?id=com.duolingo"},
            {title: "تطبيق Mondly للإسبانية", url: "https://play.google.com/store/apps/details?id=com.atistudios.mondly.es"}
        ],
        app: [
            {title: "تطبيق Duolingo للاسبانية", url: "https://apps.microsoft.com/detail/9WZDNCRCV5XN?hl=en-us&gl=EG&ocid=pdpshare"}
        ]
    },
    {
        name: "الصينية",
        img: "https://flagcdn.com/w320/cn.png",
        youtube: [
            {title: "Madrasetna Breaktime", url: "https://www.youtube.com/@Madrasetnabreaktime"},
            {title: "Chinese with Yanyan", url: "https://youtube.com/@chinesewithyanyan?si=NKjQrLjPI4d7zntE"}
        ],
        platforms: [
            {title: "ادراك", url: "https://www.edraak.org/"},
            {title: "رواق", url: "https://www.rwaq.org/"},
            {title: "Busuu", url: "https://www.busuu.com/"},
            {title: "Memrise", url: "https://www.memrise.com/"}
        ],
        apps: [
            {title: "تطبيق HelloChinese للصينية", url: "https://play.google.com/store/apps/details?id=com.hellochinese"},
            {title: "تطبيق Duolingo للصينية", url: "https://play.google.com/store/apps/details?id=com.duolingo"}
        ],
        app: [
            {title: "تطبيق Duolingo للصينية", url: "https://apps.microsoft.com/detail/9WZDNCRCV5XN?hl=en-us&gl=EG&ocid=pdpshare"}
        ]
    }
];

// إنشاء واجهة الموقع ديناميكياً مع مؤثرات دخول
const container = document.querySelector('.languages-container');

languagesData.forEach((lang, idx) => {
    // قسم اللغة
    const section = document.createElement('div');
    section.className = 'language-section';

    // عنوان وصورة اللغة
    const titleDiv = document.createElement('div');
    titleDiv.className = 'language-title';

    const img = document.createElement('img');
    img.className = 'language-img';
    img.src = lang.img;
    img.alt = `رمز ${lang.name}`;
    titleDiv.appendChild(img);

    // اسم اللغة
    const titleText = document.createElement('span');
    titleText.textContent = lang.name;
    titleDiv.appendChild(titleText);

    section.appendChild(titleDiv);

    // الفئات الخمسه
    [
        {key: 'youtube', label: 'قنوات يوتيوب'},
        {key: 'platforms', label: 'منصات تعليمية'},
        {key: 'downloads', label: 'روابط تنزيل الملازم'},
        {key: 'apps', label: ' تطبيقات لتعلم اللغة للهاتف'},
        {key: 'app', label: ' تطبيقات لتعلم اللغة للويندوز'}
    ].forEach(cat => {
        // إظهار القسم فقط لو فيه بيانات
        if (lang[cat.key] && Array.isArray(lang[cat.key]) && lang[cat.key].length > 0) {
            const categoryDiv = document.createElement('div');
            categoryDiv.className = 'links-category';

            const categoryTitle = document.createElement('div');
            categoryTitle.className = 'category-title';
            categoryTitle.textContent = cat.label;
            categoryDiv.appendChild(categoryTitle);

            const list = document.createElement('ul');
            list.className = 'links-list';

            lang[cat.key].forEach((link, i) => {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = link.url;
                a.target = '_blank';
                a.textContent = link.title;
                a.rel = "noopener noreferrer";
                li.appendChild(a);
                list.appendChild(li);
            });

            categoryDiv.appendChild(list);
            section.appendChild(categoryDiv);
        }
    });

    container.appendChild(section);
});

// مؤثر دخول لجميع الأقسام بشكل متتالي
window.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.language-section');
    sections.forEach((sec, i) => {
        setTimeout(() => {
            sec.classList.add('visible');
        }, 350 + i * 250); // تأخير زمني بين ظهور كل قسم
    });
});
// زر تفعيل الوضع الليلي
const darkBtn = document.getElementById('toggle-dark');

darkBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    // حفظ حالة الوضع الليلي في localStorage
    if(document.body.classList.contains('dark-mode')){
        localStorage.setItem('dark-mode', 'on');
        darkBtn.textContent = 'الوضع العادي';
    } else {
        localStorage.setItem('dark-mode', 'off');
        darkBtn.textContent = 'الوضع الليلي';
    }
});

// عند فتح الموقع، استرجع حالة الوضع الليلي
window.addEventListener('DOMContentLoaded', () => {
    if(localStorage.getItem('dark-mode') === 'on'){
        document.body.classList.add('dark-mode');
        darkBtn.textContent = 'الوضع العادي';
    }
});
