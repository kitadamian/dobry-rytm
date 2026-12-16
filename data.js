/* Dane gry: źródła, ciekawostki, karty decyzji, quiz, baza grup. */

const SOURCES = {
  'who-pa': {
    org: 'WHO',
    title: 'Physical activity — fact sheet',
    url: 'https://www.who.int/news-room/fact-sheets/detail/physical-activity',
    scope: 'Aktywność fizyczna: korzyści, ryzyko bierności, czas siedzenia, skala problemu.',
    date: '4 listopada 2026'
  },
  'who-diet': {
    org: 'WHO',
    title: 'Healthy diet — fact sheet',
    url: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet',
    scope: 'Zasady zdrowej diety, warzywa i owoce, błonnik, cukry wolne, węglowodany.',
    date: '26 stycznia 2026'
  },
  'who-sodium': {
    org: 'WHO',
    title: 'Sodium reduction — fact sheet',
    url: 'https://www.who.int/news-room/fact-sheets/detail/salt-reduction',
    scope: 'Sól i sód: zalecenia, średnie spożycie, źródła sodu w diecie.',
    date: '11 maja 2026'
  },
  'who-guidelines': {
    org: 'WHO',
    title: 'WHO guidelines on physical activity and sedentary behaviour',
    url: 'https://www.who.int/publications/i/item/9789240015128',
    scope: 'Pełne wytyczne WHO dotyczące aktywności fizycznej i zachowań sedenteryjnych.',
    date: '2020'
  },
  'nfz-diety': {
    org: 'Narodowy Fundusz Zdrowia',
    title: 'Diety NFZ',
    url: 'https://diety.nfz.gov.pl/',
    scope: 'Bezpłatne jadłospisy do 28 dni, lista zakupów, dzienniczek, kalkulator BMI, wyzwanie DASH.',
    date: 'dostęp: grudzień 2026'
  },
  'nfz-akademia': {
    org: 'Narodowy Fundusz Zdrowia',
    title: 'Akademia NFZ',
    url: 'https://akademia.nfz.gov.pl/',
    scope: 'Portal edukacyjny: artykuły o profilaktyce, multimedia, kalendarz badań, katalog usług.',
    date: 'dostęp: grudzień 2026'
  },
  'nfz-org': {
    org: 'Narodowy Fundusz Zdrowia',
    title: 'Organizacje pacjentów',
    url: 'https://www.nfz.gov.pl/dla-pacjenta/skorzystaj-z-pomocy-organizacji-pacjentow/organizacje-pacjentow/',
    scope: 'Wykaz organizacji pacjentów pogrupowany według schorzeń, m.in. grupy samopomocowe.',
    date: 'dostęp: grudzień 2026'
  },
  'ncez': {
    org: 'NCEŻ (NIZP PZH – PIB)',
    title: 'Narodowe Centrum Edukacji Żywieniowej',
    url: 'https://ncez.pzh.gov.pl/',
    scope: 'Talerz Zdrowego Żywienia, e-booki, przepisy, materiały edukacyjne i zalecenia żywieniowe.',
    date: 'dostęp: grudzień 2026'
  },
  'pzh': {
    org: 'NIZP PZH – PIB',
    title: 'Narodowy Instytut Zdrowia Publicznego PZH',
    url: 'https://www.pzh.gov.pl/',
    scope: 'Instytut badawczy: normy żywienia, zdrowie publiczne, publikacje naukowe.',
    date: 'dostęp: grudzień 2026'
  },
  'gis': {
    org: 'Główny Inspektorat Sanitarny',
    title: 'GIS — portal gov.pl',
    url: 'https://www.gov.pl/web/gis',
    scope: 'Bezpieczeństwo żywności i wody, higiena, komunikaty sanitarne.',
    date: 'dostęp: grudzień 2026'
  },
  'mz': {
    org: 'Ministerstwo Zdrowia',
    title: 'Ministerstwo Zdrowia — portal gov.pl',
    url: 'https://www.gov.pl/web/zdrowie',
    scope: 'Polityka zdrowotna, programy profilaktyczne, komunikaty i publikacje.',
    date: 'dostęp: grudzień 2026'
  },
  'pacjent': {
    org: 'Portal rządowy',
    title: 'pacjent.gov.pl',
    url: 'https://pacjent.gov.pl/',
    scope: 'Informacje dla pacjentów o systemie ochrony zdrowia i świadczeniach.',
    date: 'dostęp: grudzień 2026'
  },
  'eu-code': {
    org: 'Europejski kodeks walki z rakiem',
    title: 'Europejski kodeks walki z rakiem (wersja polska)',
    url: 'https://cancer-code-europe.iarc.fr/index.php/pl/',
    scope: 'Zalecenia profilaktyki nowotworów, w tym dotyczące stylu życia.',
    date: 'dostęp: grudzień 2026'
  },
  'jakrzucicpalenie': {
    org: 'Serwis o rzucaniu palenia',
    title: 'jakrzucicpalenie.pl',
    url: 'https://www.jakrzucicpalenie.pl/',
    scope: 'Materiały i wsparcie dla osób rzucających palenie.',
    date: 'dostęp: grudzień 2026'
  },
  'psd': {
    org: 'Polskie Stowarzyszenie Diabetyków',
    title: 'diabetyk.org.pl',
    url: 'https://diabetyk.org.pl/',
    scope: 'Edukacja diabetologiczna, oddziały i koła, grupy samopomocowe (wg wykazu NFZ).',
    date: 'dostęp: grudzień 2026'
  },
  'federacja': {
    org: 'Federacja Diabetyków',
    title: 'federacjadiabetykow.pl',
    url: 'https://federacjadiabetykow.pl/',
    scope: 'Organizacja pacjentów: edukacja i materiały o cukrzycy.',
    date: 'dostęp: grudzień 2026'
  },
  'celiakia': {
    org: 'Polskie Stowarzyszenie Osób z Celiakią i na Diecie Bezglutenowej',
    title: 'celiakia.pl',
    url: 'http://www.celiakia.pl',
    scope: 'Stowarzyszenie pacjentów: wydarzenia, lista produktów i program MENU BEZ GLUTENU.',
    date: 'dostęp: grudzień 2026'
  },
  'sfd': {
    org: 'Forum społecznościowe',
    title: 'SFD.pl — Forum',
    url: 'https://www.sfd.pl/Forum',
    scope: 'Duże forum o treningu, fitnessie i odżywianiu. Treści nieoficjalne, bez nadzoru instytucji.',
    date: 'dostęp: grudzień 2026'
  },
  'ptk': {
    org: 'Polskie Towarzystwo Kardiologiczne',
    title: 'ptkardio.pl',
    url: 'https://www.ptkardio.pl/',
    scope: 'Towarzystwo naukowe kardiologów w Polsce.',
    date: 'dostęp: grudzień 2026'
  }
};

const FACTS = [
  {
    id: 'f-any',
    text: 'Każda aktywność jest lepsza niż żadna — WHO podkreśla, że liczy się każdy ruch, a wszystkie grupy wiekowe powinny ograniczać czas spędzany w pozycji siedzącej.',
    src: 'who-pa',
    topics: ['ruch']
  },
  {
    id: 'f-31',
    text: '31% dorosłych i 86% nastolatków na świecie nie osiąga zalecanego poziomu aktywności fizycznej.',
    src: 'who-pa',
    topics: ['ruch']
  },
  {
    id: 'f-risk',
    text: 'Osoby niewystarczająco aktywne mają o 20–30% wyższe ryzyko zgonu niż osoby wystarczająco aktywne.',
    src: 'who-pa',
    topics: ['ruch']
  },
  {
    id: 'f-cost',
    text: 'Bierność fizyczna ma kosztować systemy ochrony zdrowia prawie 300 mld USD w latach 2020–2030, czyli około 27 mld USD rocznie.',
    src: 'who-pa',
    topics: ['ruch']
  },
  {
    id: 'f-sed',
    text: 'U dorosłych większa ilość czasu siedzącego wiąże się z wyższą śmiertelnością całkowitą, sercowo-naczyniową i nowotworową.',
    src: 'who-pa',
    topics: ['ruch', 'nawyki']
  },
  {
    id: 'f-mind',
    text: 'Regularna aktywność fizyczna zmniejsza objawy depresji i lęku oraz wspiera zdrowie mózgu.',
    src: 'who-pa',
    topics: ['umysł', 'ruch']
  },
  {
    id: 'f-150',
    text: 'Globalne zalecenie WHO dla dorosłych to co najmniej 150 minut umiarkowanej aktywności fizycznej w tygodniu.',
    src: 'who-pa',
    topics: ['ruch']
  },
  {
    id: 'f-strength',
    text: 'WHO podkreśla, że wzmacnianie mięśni przynosi korzyści wszystkim grupom wiekowym.',
    src: 'who-pa',
    topics: ['ruch']
  },
  {
    id: 'f-400',
    text: 'Osoby powyżej 10. roku życia powinny jeść co najmniej 400 g warzyw i owoców dziennie. Dla dzieci 2–5 lat to co najmniej 250 g, a dla 6–9 lat — 350 g.',
    src: 'who-diet',
    topics: ['dieta']
  },
  {
    id: 'f-fiber',
    text: 'Osobom powyżej 10. roku życia WHO zaleca co najmniej 25 g błonnika pokarmowego dziennie, najlepiej naturalnie występującego w produktach.',
    src: 'who-diet',
    topics: ['dieta']
  },
  {
    id: 'f-sugar',
    text: 'Cukry wolne powinny dostarczać mniej niż 10% dziennej energii — przy 2000 kcal to około 50 g. Zejście do 5% może dać dodatkowe korzyści.',
    src: 'who-diet',
    topics: ['dieta']
  },
  {
    id: 'f-juice',
    text: 'Sok owocowy, nawet bez dodanego cukru, zawiera znaczne ilości cukrów wolnych — WHO zaleca ich ograniczanie.',
    src: 'who-diet',
    topics: ['dieta']
  },
  {
    id: 'f-principles',
    text: 'Cztery zasady zdrowej diety według WHO to adekwatność, równowaga, umiar i różnorodność.',
    src: 'who-diet',
    topics: ['dieta']
  },
  {
    id: 'f-salt',
    text: 'WHO rekomenduje dorosłym mniej niż 5 g soli dziennie, co odpowiada około 2000 mg sodu.',
    src: 'who-sodium',
    topics: ['dieta']
  },
  {
    id: 'f-saltavg',
    text: 'Średnie spożycie sodu u dorosłych na świecie w 2021 r. odpowiadało około 11 g soli dziennie — ponad dwukrotności zalecenia.',
    src: 'who-sodium',
    topics: ['dieta']
  },
  {
    id: 'f-salt-src',
    text: 'W wielu krajach wysokiego dochodu znacząca część sodu w diecie pochodzi z żywności przetworzonej, m.in. pieczywa, mięsa przetworzonego i przekąsek.',
    src: 'who-sodium',
    topics: ['dieta']
  },
  {
    id: 'f-salt-deaths',
    text: 'Szacuje się, że w 2023 r. 1,7 mln zgonów było związanych ze zbyt wysokim spożyciem sodu.',
    src: 'who-sodium',
    topics: ['dieta']
  },
  {
    id: 'f-nfz',
    text: 'Diety NFZ oferują bezpłatne jadłospisy nawet na 28 dni, listę zakupów, dzienniczek żywieniowy i pomiary postępów.',
    src: 'nfz-diety',
    topics: ['dieta', 'nawyki']
  },
  {
    id: 'f-ncez',
    text: 'Narodowe Centrum Edukacji Żywieniowej udostępnia Talerz Zdrowego Żywienia, e-booki, przepisy i materiały edukacyjne.',
    src: 'ncez',
    topics: ['dieta']
  },
  {
    id: 'f-groups',
    text: 'Wykaz organizacji pacjentów NFZ pozwala znaleźć stowarzyszenia i grupy samopomocowe, m.in. dla osób z cukrzycą czy na diecie bezglutenowej.',
    src: 'nfz-org',
    topics: ['wsparcie']
  },
  {
    id: 'f-akademia',
    text: 'Akademia NFZ to portal edukacyjny NFZ z artykułami, multimediami, kalendarzem badań i katalogiem usług profilaktycznych.',
    src: 'nfz-akademia',
    topics: ['wsparcie']
  },
  {
    id: 'f-eu',
    text: 'Europejski kodeks walki z rakiem to zestaw zaleceń dotyczących profilaktyki nowotworów.',
    src: 'eu-code',
    topics: ['profilaktyka']
  },
  {
    id: 'f-who-guidelines',
    text: 'Pełne wytyczne WHO z 2020 r. obejmują aktywność fizyczną i zachowania sedenteryjne dla dzieci, młodzieży, dorosłych, seniorów, kobiet w ciąży i po porodzie oraz osób z chorobami przewlekłymi.',
    src: 'who-guidelines',
    topics: ['ruch']
  }
];

const CARDS = [
  {
    day: 1,
    slot: 'Rano',
    prompt: 'Budzik. Do wyjścia masz 20 minut. Co robisz z tym czasem?',
    options: [
      { label: 'Krótki spacer wokół bloku, 10 minut', effects: { energia: 4, forma: 6, spokoj: 3, rytm: 4 }, outcome: 'Lekki ruch na świeżym powietrzu liczy się do tygodniowej puli aktywności — nawet jeśli to tylko 10 minut.' },
      { label: 'Przewijasz telefon w łóżku', effects: { energia: -3, forma: -2, spokoj: -4, rytm: 0 }, outcome: 'Poranek zaczyna się od bodźców, a nie od ruchu. To nie katastrofa — ale dzień nie zyskuje aktywności.' },
      { label: '5 minut mobilności i spokojny oddech przy oknie', effects: { energia: 2, forma: 3, spokoj: 5, rytm: 3 }, outcome: 'Niski próg wejścia bywa skuteczniejszy niż ambitny plan. Ruch nie musi być intensywny, żeby się liczył.' }
    ],
    fact: 'f-any'
  },
  {
    day: 1,
    slot: 'Południe',
    prompt: 'Lunch poza domem. Bar obok ma trzy opcje.',
    options: [
      { label: 'Kanapka z pełnoziarnistego pieczywa, warzywa, jajko', effects: { energia: 5, forma: 4, spokoj: 2, rytm: 5 }, outcome: 'Warzywa i pełne ziarna dają błonnik, a białko wydłuża sytość. Taki zestaw łatwo powtórzyć.' },
      { label: 'Zestaw z frytkami i słodkim napojem', effects: { energia: 6, forma: -5, spokoj: 1, rytm: -4 }, outcome: 'Szybka energia, ale dużo soli i cukrów wolnych. Nie musi być zakazany — warto, żeby był wyjątkiem, nie codziennością.' },
      { label: 'Tylko kawa, obiad później', effects: { energia: -4, forma: -1, spokoj: -3, rytm: -2 }, outcome: 'Odkładanie posiłku często kończy się wieczornym podjadaniem. Regularność bywa ważniejsza niż idealny skład.' }
    ],
    fact: 'f-400'
  },
  {
    day: 1,
    slot: 'Wieczór',
    prompt: '21:30. Jutro wstajesz wcześnie.',
    options: [
      { label: 'Odkładasz telefon na godzinę i czytasz', effects: { energia: 4, forma: 0, spokoj: 6, rytm: 5 }, outcome: 'Mniej czasu z ekranem i spokojniejsze zakończenie dnia.' },
      { label: 'Serial do późna', effects: { energia: -5, forma: -1, spokoj: -2, rytm: -3 }, outcome: 'Krótszy sen i więcej siedzenia. WHO zwraca uwagę, że długi czas siedzący wiąże się u dorosłych z gorszymi wynikami zdrowotnymi.' },
      { label: 'Spacer 15 minut po kolacji', effects: { energia: 2, forma: 5, spokoj: 4, rytm: 4 }, outcome: 'Krótki spacer po posiłku to jeden z najłatwiejszych sposobów na dodanie ruchu do dnia.' }
    ],
    fact: 'f-sed'
  },
  {
    day: 2,
    slot: 'Rano',
    prompt: 'Sklep jest 700 m od domu. Kończy się pieczywo.',
    options: [
      { label: 'Idziesz pieszo z listą', effects: { energia: 3, forma: 6, spokoj: 2, rytm: 5 }, outcome: 'Marsz po zakupy to aktywność, której nie trzeba wpisywać w plan treningowy.' },
      { label: 'Zamawiasz dostawę', effects: { energia: 2, forma: -4, spokoj: 1, rytm: -3 }, outcome: 'Wygodnie, ale mniej ruchu w codzienności. Czasem to jedyne możliwe rozwiązanie — wtedy warto dodać ruch gdzie indziej.' },
      { label: 'Jedziesz samochodem, ale parkujesz dalej', effects: { energia: 1, forma: 5, spokoj: 0, rytm: 2 }, outcome: 'Każdy dodatkowy odcinek marszu się liczy. Małe odległości sumują się w tygodniu.' }
    ],
    fact: 'f-150'
  },
  {
    day: 2,
    slot: 'Południe',
    prompt: '16:00, spadek energii. Co bierzesz?',
    options: [
      { label: 'Garść orzechów i jogurt naturalny', effects: { energia: 4, forma: 2, spokoj: 2, rytm: 4 }, outcome: 'Białko i tłuszcz wydłużają sytość. Orzechy są kaloryczne, więc liczy się garść, nie cała paczka.' },
      { label: 'Batonik i słodki napój', effects: { energia: 5, forma: -4, spokoj: 1, rytm: -4 }, outcome: 'Słodki napój to cukry wolne w formie, którą najłatwiej przeoczyć.' },
      { label: 'Nic, przetrzymasz do kolacji', effects: { energia: -3, forma: 0, spokoj: -3, rytm: -2 }, outcome: 'Bardzo długie przerwy często kończą się większym posiłkiem wieczorem. Głodzenie się nie jest warunkiem zdrowej diety.' }
    ],
    fact: 'f-sugar'
  },
  {
    day: 2,
    slot: 'Wieczór',
    prompt: 'Masz 20 minut i trochę miejsca w pokoju.',
    options: [
      { label: 'Dwie serie przysiadów, pompek i wznosów bioder', effects: { energia: 3, forma: 7, spokoj: 2, rytm: 5 }, outcome: 'Wzmacnianie mięśni WHO wskazuje jako element przydatny wszystkim grupom wiekowym.' },
      { label: 'Tylko stretching', effects: { energia: 2, forma: 2, spokoj: 4, rytm: 2 }, outcome: 'Dobre dla ruchomości i wyciszenia, ale nie zastąpi pracy siłowej.' },
      { label: 'Odpoczywasz — dziś nic', effects: { energia: 3, forma: -2, spokoj: 3, rytm: -1 }, outcome: 'Regeneracja jest częścią planu. Jedna spokojna noc nie zepsuje tygodnia.' }
    ],
    fact: 'f-strength'
  },
  {
    day: 3,
    slot: 'Rano',
    prompt: 'Śniadanie przed wyjściem.',
    options: [
      { label: 'Owsianka z owocami i orzechami', effects: { energia: 5, forma: 3, spokoj: 2, rytm: 5 }, outcome: 'Pełne ziarna i owoce to błonnik; orzechy dodają tłuszczu i białka.' },
      { label: 'Bułka z dżemem i słodka kawa', effects: { energia: 3, forma: -3, spokoj: 1, rytm: -3 }, outcome: 'Mało błonnika i sporo cukrów wolnych — sytość minie szybciej, niż się wydaje.' },
      { label: 'Tylko kawa', effects: { energia: -2, forma: -1, spokoj: -2, rytm: -2 }, outcome: 'Brak śniadania nie jest grzechem, ale warto zadbać, żeby dzienny bilans błonnika i białka się zgadzał.' }
    ],
    fact: 'f-fiber'
  },
  {
    day: 3,
    slot: 'Południe',
    prompt: 'Obiad w barze. Zupa czeka na doprawienie.',
    options: [
      { label: 'Prosisz o mniej soli i dokładkę surówki', effects: { energia: 4, forma: 4, spokoj: 2, rytm: 5 }, outcome: 'Sól w daniach gotowych łatwo przekracza zalecenia, a warzywa zwiększają objętość posiłku.' },
      { label: 'Dosypujesz sól i polewasz sosem', effects: { energia: 4, forma: -3, spokoj: 1, rytm: -3 }, outcome: 'WHO rekomenduje dorosłym mniej niż 5 g soli dziennie. Dania przetworzone to częste źródło sodu.' },
      { label: 'Zupa i bułka, bez zastanowienia', effects: { energia: 2, forma: -1, spokoj: 2, rytm: 0 }, outcome: 'Ciepły posiłek jest w porządku, ale taki zestaw bywa ubogi w warzywa i białko.' }
    ],
    fact: 'f-salt'
  },
  {
    day: 3,
    slot: 'Wieczór',
    prompt: 'Trudny dzień. Głowa potrzebuje przerwy.',
    options: [
      { label: '10 minut spaceru i spokojny oddech', effects: { energia: 2, forma: 4, spokoj: 7, rytm: 4 }, outcome: 'Aktywność fizyczna wiąże się z mniejszym nasileniem objawów depresji i lęku.' },
      { label: 'Godzina scrollowania', effects: { energia: -2, forma: -2, spokoj: -5, rytm: -3 }, outcome: 'Ekran nie jest zły sam w sobie, ale nie daje tego, co daje ruch i wyciszenie.' },
      { label: 'Rozmowa z kimś bliskim', effects: { energia: 2, forma: 0, spokoj: 6, rytm: 3 }, outcome: 'Kontakt z ludźmi to część zdrowia psychicznego, nie dodatek do planu treningowego.' }
    ],
    fact: 'f-mind'
  },
  {
    day: 4,
    slot: 'Rano',
    prompt: 'Przed tobą dzień przy biurku.',
    options: [
      { label: 'Przerwa 2 minuty co 45 minut', effects: { energia: 4, forma: 5, spokoj: 3, rytm: 5 }, outcome: 'Przerywanie siedzenia to prosty sposób, by ograniczyć czas w bezruchu.' },
      { label: 'Cztery godziny bez wstawania', effects: { energia: 2, forma: -6, spokoj: -2, rytm: -4 }, outcome: 'Długie bloki siedzenia męczą plecy i obniżają dzienną aktywność.' },
      { label: 'Stojące biurko przez cały dzień', effects: { energia: 0, forma: 2, spokoj: -2, rytm: 1 }, outcome: 'Stanie bywa lepsze niż siedzenie, ale najlepiej działa zmiana pozycji w ciągu dnia.' }
    ],
    fact: 'f-sed'
  },
  {
    day: 4,
    slot: 'Południe',
    prompt: 'Spotkanie zespołu i ciasto od kolegi.',
    options: [
      { label: 'Jeden kawałek, bez wyrzutów', effects: { energia: 3, forma: 0, spokoj: 4, rytm: 3 }, outcome: 'Umiar i różnorodność to jedne z czterech zasad zdrowej diety według WHO. Zakazywanie sobie wszystkiego rzadko działa długo.' },
      { label: 'Trzy kawałki, bo okazja', effects: { energia: 5, forma: -5, spokoj: -1, rytm: -4 }, outcome: 'Okazje się zdarzają, ale warto zauważyć, ile cukru i tłuszczu dochodzi wtedy do dnia.' },
      { label: 'Nic, bo dieta', effects: { energia: -1, forma: -1, spokoj: -4, rytm: -2 }, outcome: 'Sztywne zasady bywają kosztowne psychicznie. Elastyczność jest częścią trwałych nawyków.' }
    ],
    fact: 'f-principles'
  },
  {
    day: 4,
    slot: 'Wieczór',
    prompt: 'Jutro dłuższy dzień. Co przygotowujesz?',
    options: [
      { label: 'Lunch i ubrania na spacer', effects: { energia: 3, forma: 4, spokoj: 4, rytm: 7 }, outcome: 'Gotowy jadłospis i lista zakupów zmniejszają liczbę decyzji w ciągu dnia — dlatego NFZ udostępnia je bezpłatnie.' },
      { label: 'Planujesz w głowie', effects: { energia: 1, forma: 1, spokoj: 1, rytm: 2 }, outcome: 'Plan w głowie łatwo znika pod presją dnia.' },
      { label: 'Zostawiasz wszystko na jutro', effects: { energia: 1, forma: -2, spokoj: -1, rytm: -4 }, outcome: 'Brak przygotowania zwiększa szansę na przypadkowe wybory.' }
    ],
    fact: 'f-nfz'
  },
  {
    day: 5,
    slot: 'Rano',
    prompt: 'Wolny poranek. Co robisz z pierwszymi dwiema godzinami?',
    options: [
      { label: 'Spacer z rodziną lub znajomym', effects: { energia: 3, forma: 6, spokoj: 6, rytm: 5 }, outcome: 'Ruch w towarzystwie łatwiej utrzymać — i zwykle trwa dłużej niż samotny.' },
      { label: 'Sam, ale dłuższy marsz', effects: { energia: 3, forma: 6, spokoj: 3, rytm: 3 }, outcome: 'Też dobrze. Kluczowa jest regularność, nie forma towarzystwa.' },
      { label: 'Kawa i kanapa', effects: { energia: 4, forma: -4, spokoj: 2, rytm: -3 }, outcome: 'Odpoczynek jest potrzebny, ale cały dzień bez ruchu obniża tygodniową sumę.' }
    ],
    fact: 'f-150'
  },
  {
    day: 5,
    slot: 'Południe',
    prompt: 'Co pijesz w ciągu dnia?',
    options: [
      { label: 'Woda lub herbata bez cukru', effects: { energia: 3, forma: 2, spokoj: 1, rytm: 5 }, outcome: 'Najprostszy sposób, by nie dodawać cukrów wolnych do dnia.' },
      { label: 'Sok owocowy bez dodatku cukru', effects: { energia: 3, forma: 2, spokoj: 1, rytm: 0 }, outcome: 'Sok bez dodatku cukru wciąż zawiera znaczne ilości cukrów wolnych — WHO zaleca ich ograniczanie.' },
      { label: 'Słodki napój gazowany', effects: { energia: 4, forma: -4, spokoj: 1, rytm: -4 }, outcome: 'Płynne cukry nie sycą tak jak posiłek, a zwiększają dzienną podaż energii.' }
    ],
    fact: 'f-juice'
  },
  {
    day: 5,
    slot: 'Wieczór',
    prompt: 'Kolacja zjedzona. Zostaje wieczór.',
    options: [
      { label: '15 minut spaceru', effects: { energia: 2, forma: 5, spokoj: 3, rytm: 4 }, outcome: 'Krótki spacer to najmniej wymagający sposób na ograniczenie czasu siedzenia.' },
      { label: 'Leżysz z telefonem', effects: { energia: -2, forma: -3, spokoj: -3, rytm: -2 }, outcome: 'Siedzenie i ekrany wieczorem kumulują się z resztą dnia.' },
      { label: 'Intensywny trening bez rozgrzewki', effects: { energia: -3, forma: 4, spokoj: -2, rytm: 0 }, outcome: 'Intensywność bez przygotowania zwiększa ryzyko urazu. Lepiej zacząć spokojniej.' }
    ],
    fact: 'f-any'
  },
  {
    day: 6,
    slot: 'Rano',
    prompt: 'Sobota. Pogoda zachęca, ale masz też zaległy serial.',
    options: [
      { label: '2 godziny marszu w terenie', effects: { energia: 4, forma: 8, spokoj: 4, rytm: 5 }, outcome: 'Taka wycieczka sama pokrywa znaczną część tygodniowej puli ruchu.' },
      { label: 'Kino', effects: { energia: 4, forma: -3, spokoj: 3, rytm: -2 }, outcome: 'Kino jest w porządku. Pytanie, co robisz z resztą dnia.' },
      { label: '30 minut w parku i 10 minut siły', effects: { energia: 3, forma: 6, spokoj: 4, rytm: 6 }, outcome: 'Krótko, ale regularnie — taki układ łatwiej powtarzać co tydzień.' }
    ],
    fact: 'f-31'
  },
  {
    day: 6,
    slot: 'Południe',
    prompt: 'Zakupy spożywcze na kilka dni.',
    options: [
      { label: 'Czytasz etykiety i wybierasz mniej soli', effects: { energia: 2, forma: 3, spokoj: 2, rytm: 6 }, outcome: 'Pieczywo, wędliny i przekąski to częste źródła sodu. Etykieta mówi więcej niż opakowanie.' },
      { label: 'Kupujesz to, co w promocji', effects: { energia: 3, forma: -3, spokoj: 1, rytm: -3 }, outcome: 'Promocje kształtują koszyk. Warto patrzeć nie tylko na cenę.' },
      { label: 'Kupujesz z listą i warzywa na kilka dni', effects: { energia: 3, forma: 4, spokoj: 3, rytm: 6 }, outcome: 'Lista ogranicza impulsy, a warzywa w domu zwiększają szansę, że faktycznie trafią na talerz.' }
    ],
    fact: 'f-salt-src'
  },
  {
    day: 6,
    slot: 'Wieczór',
    prompt: 'Podsumowujesz tydzień.',
    options: [
      { label: 'Zapisujesz posiłki i ruch', effects: { energia: 1, forma: 2, spokoj: 3, rytm: 6 }, outcome: 'Dzienniczek pomaga zauważyć wzorce. NFZ udostępnia go w serwisie Diety NFZ.' },
      { label: 'Nic nie zapisujesz', effects: { energia: 1, forma: 0, spokoj: 1, rytm: -3 }, outcome: 'Bez notatek trudniej dostrzec, co naprawdę działa.' },
      { label: 'Porównujesz się z innymi w sieci', effects: { energia: -1, forma: -1, spokoj: -4, rytm: -2 }, outcome: 'Porównania z cudzymi wynikami rzadko pomagają w budowaniu własnego rytmu.' }
    ],
    fact: 'f-nfz'
  },
  {
    day: 7,
    slot: 'Rano',
    prompt: 'Ostatni dzień tygodnia. Jak go domykasz?',
    options: [
      { label: 'Krótki trening i spacer', effects: { energia: 3, forma: 6, spokoj: 3, rytm: 5 }, outcome: 'Umiarkowany wysiłek wystarcza, by utrzymać ciągłość.' },
      { label: 'Nadrabiasz cały tydzień w jednym dniu', effects: { energia: -4, forma: 4, spokoj: -3, rytm: -2 }, outcome: 'Jednorazowe nadrabianie obciąża bardziej niż rozłożenie ruchu na kilka dni.' },
      { label: 'Dzień bez treningu', effects: { energia: 4, forma: -2, spokoj: 3, rytm: 0 }, outcome: 'Czasem regeneracja jest najlepszą decyzją. Ważne, żeby nie stała się domyślną opcją.' }
    ],
    fact: 'f-strength'
  },
  {
    day: 7,
    slot: 'Południe',
    prompt: 'Chcesz utrzymać zmianę po tygodniu.',
    options: [
      { label: 'Dołączasz do grupy lub forum i sprawdzasz źródła', effects: { energia: 1, forma: 2, spokoj: 5, rytm: 5 }, outcome: 'Grupy samopomocowe i organizacje pacjentów pomagają utrzymać zmianę. Informacje medyczne warto weryfikować w źródłach oficjalnych.' },
      { label: 'Czytasz przypadkowe porady w sieci', effects: { energia: 0, forma: 0, spokoj: -2, rytm: -3 }, outcome: 'Nie każda rada z internetu ma źródło. Szczególnie przy chorobach przewlekłych.' },
      { label: 'Nic, radzisz sobie sam', effects: { energia: 1, forma: 0, spokoj: -1, rytm: -2 }, outcome: 'Samodzielność jest w porządku, ale wsparcie bywa dźwignią, gdy motywacja spada.' }
    ],
    fact: 'f-groups'
  },
  {
    day: 7,
    slot: 'Wieczór',
    prompt: 'Wybierasz nawyk żywieniowy na kolejny tydzień.',
    options: [
      { label: 'Dodajesz warzywa do jednego posiłku dziennie', effects: { energia: 2, forma: 4, spokoj: 3, rytm: 7 }, outcome: 'Jeden konkretny nawyk łatwiej utrzymać niż lista zakazów. Warzywa i owoce to podstawa zaleceń WHO.' },
      { label: 'Pięć postanowień jednocześnie', effects: { energia: -2, forma: 1, spokoj: -3, rytm: -3 }, outcome: 'Zbyt wiele zmian naraz zwiększa ryzyko porzucenia wszystkich.' },
      { label: 'Żadnych postanowień', effects: { energia: 1, forma: -2, spokoj: 1, rytm: -4 }, outcome: 'Bez konkretnego planu trudno ocenić, co się zmieniło.' }
    ],
    fact: 'f-400'
  }
];

const QUIZ = [
  {
    q: 'Ile warzyw i owoców dziennie powinny jeść osoby powyżej 10. roku życia według WHO?',
    options: ['Co najmniej 200 g', 'Co najmniej 400 g', 'Co najmniej 800 g', 'Nie ma zalecenia'],
    answer: 1,
    why: 'WHO podaje co najmniej 400 g warzyw i owoców dziennie dla osób powyżej 10. roku życia. Dla młodszych dzieci zalecenia są niższe.',
    src: 'who-diet'
  },
  {
    q: 'Jaki limit soli dla dorosłych rekomenduje WHO?',
    options: ['Mniej niż 5 g dziennie', 'Mniej niż 10 g dziennie', 'Mniej niż 15 g dziennie', 'Około 20 g dziennie'],
    answer: 0,
    why: 'Mniej niż 5 g soli dziennie, czyli około 2000 mg sodu. Średnie spożycie na świecie jest ponad dwukrotnie wyższe.',
    src: 'who-sodium'
  },
  {
    q: 'Ile energii mogą dostarczać cukry wolne według zaleceń WHO?',
    options: ['Mniej niż 10% dziennej energii', 'Mniej niż 25% dziennej energii', 'Do 40% dziennej energii', 'Bez limitu, jeśli nie ma cukrzycy'],
    answer: 0,
    why: 'Cukry wolne powinny dawać mniej niż 10% energii — przy 2000 kcal to około 50 g. Zejście do 5% może przynieść dodatkowe korzyści.',
    src: 'who-diet'
  },
  {
    q: 'Ile błonnika pokarmowego dziennie zaleca WHO osobom powyżej 10. roku życia?',
    options: ['Co najmniej 10 g', 'Co najmniej 25 g', 'Co najmniej 50 g', 'Co najmniej 80 g'],
    answer: 1,
    why: 'Zalecenie to co najmniej 25 g błonnika dziennie, najlepiej naturalnie występującego w produktach, np. w pełnych ziarnach, warzywach i strączkach.',
    src: 'who-diet'
  },
  {
    q: 'Które zdanie jest zgodne z materiałem WHO o aktywności fizycznej?',
    options: ['Każda aktywność jest lepsza niż żadna', 'Aktywność liczy się tylko powyżej 60 minut', 'Wzmacnianie mięśni dotyczy tylko ludzi młodych', 'Czas siedzenia nie ma znaczenia'],
    answer: 0,
    why: 'WHO podkreśla, że każda aktywność jest lepsza niż żadna, wszystkie grupy wiekowe powinny ograniczać czas siedzenia, a wzmacnianie mięśni przynosi korzyści wszystkim.',
    src: 'who-pa'
  },
  {
    q: 'Co oznacza 31% w danych WHO o aktywności fizycznej?',
    options: ['Tylu dorosłych na świecie nie osiąga zalecanego poziomu aktywności', 'Tylu dorosłych ćwiczy codziennie', 'Tylu nastolatków uprawia sport wyczynowo', 'Tylu seniorów chodzi na siłownię'],
    answer: 0,
    why: 'Około 31% dorosłych na świecie jest niewystarczająco aktywnych, czyli nie osiąga globalnych zaleceń aktywności. Wśród nastolatków odsetek ten wynosi 86%.',
    src: 'who-pa'
  },
  {
    q: 'W którym serwisie znajdziesz bezpłatne jadłospisy nawet na 28 dni, listę zakupów i dzienniczek?',
    options: ['Diety NFZ', 'Europejski kodeks walki z rakiem', 'Akademia NFZ', 'Portal GIS'],
    answer: 0,
    why: 'Diety NFZ oferują bezpłatne diety nawet na 28 dni, listę zakupów, pomiary postępów i dzienniczek żywieniowy.',
    src: 'nfz-diety'
  },
  {
    q: 'Jakie są cztery zasady zdrowej diety według WHO?',
    options: ['Adekwatność, równowaga, umiar, różnorodność', 'Niskie kalorie, post, detoks, suplementy', 'Białko, tłuszcz, cukier, alkohol', 'Śniadanie, obiad, kolacja, przekąska'],
    answer: 0,
    why: 'WHO wskazuje adekwatność, równowagę, umiar i różnorodność jako podstawę każdej zdrowej diety. Dieta musi być też bezpieczna.',
    src: 'who-diet'
  },
  {
    q: 'Ile wynosiło średnie spożycie sodu na świecie w 2021 r. w przeliczeniu na sól?',
    options: ['Około 5 g dziennie', 'Około 8 g dziennie', 'Około 11 g dziennie', 'Około 20 g dziennie'],
    answer: 2,
    why: 'Średnie spożycie odpowiadało około 11 g soli dziennie, czyli ponad dwukrotności zalecenia dla dorosłych (mniej niż 5 g).',
    src: 'who-sodium'
  },
  {
    q: 'Ile minut umiarkowanej aktywności fizycznej tygodniowo to globalne zalecenie WHO dla dorosłych?',
    options: ['Co najmniej 60 minut', 'Co najmniej 150 minut', 'Co najmniej 300 minut', 'Co najmniej 600 minut'],
    answer: 1,
    why: 'Globalne zalecenie to co najmniej 150 minut umiarkowanej aktywności fizycznej w tygodniu. Pełne wytyczne WHO opisują też inne grupy wiekowe i intensywność.',
    src: 'who-pa'
  }
];

const DIRECTORY = [
  {
    name: 'Diety NFZ — jadłospisy i plany',
    type: 'instytucja publiczna',
    url: 'https://diety.nfz.gov.pl/',
    desc: 'Bezpłatne diety nawet na 28 dni, lista zakupów, dzienniczek, kalkulator BMI i wyzwanie DASH.',
    topics: ['dieta', 'jadłospisy', 'nawyki'],
    official: true
  },
  {
    name: 'Narodowe Centrum Edukacji Żywieniowej',
    type: 'instytucja publiczna',
    url: 'https://ncez.pzh.gov.pl/',
    desc: 'Talerz Zdrowego Żywienia, e-booki, przepisy i zalecenia żywieniowe przygotowane przez ekspertów NCEŻ.',
    topics: ['dieta', 'jadłospisy', 'edukacja'],
    official: true
  },
  {
    name: 'Akademia NFZ',
    type: 'instytucja publiczna',
    url: 'https://akademia.nfz.gov.pl/',
    desc: 'Artykuły o profilaktyce, multimedia, kalendarz badań i katalog poradni oraz infolinii. Sekcje tematyczne, m.in. ruch.',
    topics: ['edukacja', 'profilaktyka', 'ruch'],
    official: true
  },
  {
    name: 'Organizacje pacjentów NFZ',
    type: 'wykaz instytucji publicznej',
    url: 'https://www.nfz.gov.pl/dla-pacjenta/skorzystaj-z-pomocy-organizacji-pacjentow/organizacje-pacjentow/',
    desc: 'Wykaz organizacji pacjentów według schorzeń. Dobre miejsce, by znaleźć stowarzyszenie lub grupę samopomocową.',
    topics: ['grupy', 'wsparcie'],
    official: true
  },
  {
    name: 'Ministerstwo Zdrowia',
    type: 'instytucja publiczna',
    url: 'https://www.gov.pl/web/zdrowie',
    desc: 'Polityka zdrowotna, programy profilaktyczne i komunikaty. Punkt wyjścia do oficjalnych publikacji.',
    topics: ['profilaktyka', 'edukacja'],
    official: true
  },
  {
    name: 'Główny Inspektorat Sanitarny',
    type: 'instytucja publiczna',
    url: 'https://www.gov.pl/web/gis',
    desc: 'Bezpieczeństwo żywności i wody, higiena oraz komunikaty sanitarne.',
    topics: ['dieta', 'bezpieczeństwo'],
    official: true
  },
  {
    name: 'NIZP PZH – Państwowy Instytut Badawczy',
    type: 'instytucja publiczna',
    url: 'https://www.pzh.gov.pl/',
    desc: 'Instytut badawczy: normy żywienia, zdrowie publiczne, publikacje naukowe.',
    topics: ['edukacja', 'dieta', 'profilaktyka'],
    official: true
  },
  {
    name: 'WHO — aktywność fizyczna',
    type: 'organizacja międzynarodowa',
    url: 'https://www.who.int/news-room/fact-sheets/detail/physical-activity',
    desc: 'Korzyści z ruchu, ryzyko bierności, czas siedzenia, skala problemu i odsyłacze do wytycznych.',
    topics: ['ruch', 'edukacja'],
    official: true
  },
  {
    name: 'WHO — zdrowa dieta',
    type: 'organizacja międzynarodowa',
    url: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet',
    desc: 'Warzywa i owoce, błonnik, cukry wolne, węglowodany i cztery zasady zdrowej diety.',
    topics: ['dieta', 'edukacja'],
    official: true
  },
  {
    name: 'WHO — sód i sól',
    type: 'organizacja międzynarodowa',
    url: 'https://www.who.int/news-room/fact-sheets/detail/salt-reduction',
    desc: 'Zalecenia dotyczące soli, średnie spożycie i źródła sodu w diecie.',
    topics: ['dieta', 'edukacja'],
    official: true
  },
  {
    name: 'WHO — wytyczne o aktywności i siedzeniu',
    type: 'organizacja międzynarodowa',
    url: 'https://www.who.int/publications/i/item/9789240015128',
    desc: 'Pełny dokument wytycznych dla dzieci, młodzieży, dorosłych, seniorów, kobiet w ciąży i osób z chorobami przewlekłymi.',
    topics: ['ruch', 'edukacja'],
    official: true
  },
  {
    name: 'Europejski kodeks walki z rakiem',
    type: 'organizacja międzynarodowa',
    url: 'https://cancer-code-europe.iarc.fr/index.php/pl/',
    desc: 'Zalecenia profilaktyki nowotworów, w tym dotyczące stylu życia. Wersja polska.',
    topics: ['profilaktyka', 'edukacja'],
    official: true
  },
  {
    name: 'jakrzucicpalenie.pl',
    type: 'serwis wsparcia',
    url: 'https://www.jakrzucicpalenie.pl/',
    desc: 'Materiały i wsparcie dla osób rzucających palenie.',
    topics: ['palenie', 'wsparcie'],
    official: false
  },
  {
    name: 'Polskie Stowarzyszenie Diabetyków',
    type: 'organizacja pacjentów',
    url: 'https://diabetyk.org.pl/',
    desc: 'Edukacja diabetologiczna, oddziały i koła oraz grupy samopomocowe — według wykazu organizacji pacjentów NFZ.',
    topics: ['cukrzyca', 'grupy', 'wsparcie'],
    official: false
  },
  {
    name: 'Federacja Diabetyków',
    type: 'organizacja pacjentów',
    url: 'https://federacjadiabetykow.pl/',
    desc: 'Organizacja pacjentów: edukacja i materiały o cukrzycy, w tym treści dla osób żyjących z cukrzycą.',
    topics: ['cukrzyca', 'grupy', 'wsparcie'],
    official: false
  },
  {
    name: 'Polskie Stowarzyszenie Osób z Celiakią i na Diecie Bezglutenowej',
    type: 'organizacja pacjentów',
    url: 'http://www.celiakia.pl',
    desc: 'Stowarzyszenie osób z celiakią i na diecie bezglutenowej: wydarzenia, lista produktów, program MENU BEZ GLUTENU.',
    topics: ['bez glutenu', 'grupy', 'dieta'],
    official: false
  },
  {
    name: 'Polskie Towarzystwo Kardiologiczne',
    type: 'towarzystwo naukowe',
    url: 'https://www.ptkardio.pl/',
    desc: 'Towarzystwo naukowe kardiologów w Polsce. Strona dla środowiska medycznego i osób szukających wiedzy o sercu.',
    topics: ['serce', 'edukacja'],
    official: false
  },
  {
    name: 'SFD.pl — Forum',
    type: 'forum społecznościowe',
    url: 'https://www.sfd.pl/Forum',
    desc: 'Duże forum o treningu, fitnessie i odżywianiu. Treści nieoficjalne, bez nadzoru instytucji — sprawdzaj źródła.',
    topics: ['forum', 'ruch', 'dieta'],
    official: false
  },
  {
    name: 'pacjent.gov.pl',
    type: 'portal rządowy',
    url: 'https://pacjent.gov.pl/',
    desc: 'Informacje dla pacjentów o systemie ochrony zdrowia i świadczeniach.',
    topics: ['wsparcie', 'profilaktyka'],
    official: true
  }
];
