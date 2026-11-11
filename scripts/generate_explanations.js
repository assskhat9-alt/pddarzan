import fs from 'fs';
import path from 'path';

const questionsPath = path.resolve('C:/проект мега/questions.json');
const questions = JSON.parse(fs.readFileSync(questionsPath, 'utf-8'));

function cleanText(str) {
  return (str || '').replace(/\s+/g, ' ').trim();
}

function stripTrailingDot(str) {
  return cleanText(str).replace(/[.!;]+$/, '');
}

// Comprehensive Kazakhstan Traffic Rules (ҚР ЖЖҚ / ПДД РК) explanation generator
function buildExplanation(q) {
  const idx = q.correct_index;
  const qKk = cleanText(q.kk?.question || '');
  const qRu = cleanText(q.ru?.question || '');
  const qEn = cleanText(q.en?.question || '');

  const ansKk = cleanText(q.kk?.options?.[idx] || '');
  const ansRu = cleanText(q.ru?.options?.[idx] || '');
  const ansEn = cleanText(q.en?.options?.[idx] || '');

  const textRu = (qRu + ' ' + ansRu).toLowerCase();
  const textKk = (qKk + ' ' + ansKk).toLowerCase();

  let ruleKk = '';
  let ruleRu = '';
  let ruleEn = '';

  // 1. Mopeds, motorcycles, bicycles (Chapter 24 ПДД РК)
  if (/мопед|велосипед|подкатегории «а1»|«а1» кіші санаты/.test(textRu)) {
    if (/тротуар|пешеходн/.test(textRu)) {
      ruleKk = 'ҚР Жол жүрісі қағидаларының (ЖЖҚ) 24-бөліміне сәйкес, мопед («А1» кіші санаты) жүргізушілеріне тротуарлармен және жаяу жүргіншілер жолдарымен қозғалуға тыйым салынады. Олар тек жүру бөлігінің оң жақ шеткі жолағымен немесе велосипед жолағымен қозғалуы тиіс.';
      ruleRu = 'Согласно разделу 24 ПДД РК, водителям мопедов (подкатегории «А1») запрещается двигаться по тротуарам и пешеходным дорожкам. Движение мопедов должно осуществляться по крайней правой полосе проезжей части в один ряд либо по велосипедной полосе.';
      ruleEn = 'According to Chapter 24 of the Traffic Rules of the Republic of Kazakhstan, moped drivers ("A1" subcategory) are prohibited from riding on sidewalks and pedestrian paths. They must ride in the far-right lane of the carriageway or in a bike lane.';
    } else if (/поворот налево|разворот|солға бұрыл|кері бұрыл|айналу/.test(textRu)) {
      ruleKk = 'ҚР ЖЖҚ 24-бөліміне сәйкес, мопедтер мен велосипедтердің жүргізушілеріне трамвай жолы бар жолдарда және берілген бағытта қозғалуға арналған біреуден артық жолағы бар жолдарда солға бұрылуға немесе кері бұрылуға (айналуға) тыйым салынады.';
      ruleRu = 'Согласно разделу 24 ПДД РК, водителям мопедов и велосипедов запрещается поворачивать налево или разворачиваться на дорогах с трамвайным движением и на дорогах, имеющих более одной полосы для движения в данном направлении.';
      ruleEn = 'Under Chapter 24 of the Kazakhstan Traffic Rules, moped and bicycle riders are prohibited from turning left or making a U-turn on roads with tram tracks or on roads with more than one lane in the given direction.';
    } else if (/шлем|дулыға/.test(textRu)) {
      ruleKk = 'ҚР ЖЖҚ талаптары бойынша мопед пен мотоцикл жүргізушісі және жолаушысы қозғалыс кезінде міндетті түрде түймеленген мотодулыға (шлем) киюі тиіс.';
      ruleRu = 'В соответствии с ПДД РК водитель и пассажир мотоцикла или мопеда при движении обязаны быть в застёгнутом мотошлеме.';
      ruleEn = 'According to the Traffic Rules of the RK, both the rider and passenger of a motorcycle or moped must wear a fastened helmet while moving.';
    } else if (/рул|держаться|бір қол/.test(textRu)) {
      ruleKk = 'ҚР ЖЖҚ 24-бөліміне сәйкес, мопед пен велосипед жүргізушілеріне рөлді кемінде бір қолмен ұстамай жүруге, сондай-ақ габариттен 50 см-ден артық шығып тұратын немесе басқаруға кедергі келтіретін жүкті тасымалдауға тыйым салынады.';
      ruleRu = 'Согласно разделу 24 ПДД РК, водителям мопедов и велосипедов запрещается ездить, не держась за руль хотя бы одной рукой, а также перевозить груз, выступающий более чем на 50 см по длине или ширине за габариты, или груз, мешающий управлению.';
      ruleEn = 'Under Chapter 24 of the Traffic Rules of the RK, moped and bicycle riders are prohibited from riding without holding the handlebars with at least one hand, or carrying cargo that protrudes more than 50 cm or interferes with control.';
    } else {
      ruleKk = 'ҚР Жол жүрісі қағидаларының 24-бөлімінде велосипедтер мен мопедтердің («А1» кіші санаты) қозғалысына қойылатын қосымша талаптар белгіленген. Осы талаптарды сақтау жол қозғалысы қауіпсіздігін қамтамасыз етеді.';
      ruleRu = 'Раздел 24 ПДД РК устанавливает дополнительные требования к движению велосипедов и мопедов (подкатегории «А1»), направленные на обеспечение безопасности всех участников дорожного движения.';
      ruleEn = 'Chapter 24 of the Traffic Rules of the RK sets additional requirements for bicycles and mopeds ("A1" subcategory) to ensure road safety.';
    }
  }
  // 2. Railway crossings (Chapter 15 ПДД РК)
  else if (/железнодорожн|переезд|теміржол|шлагбаум|поезд|локомотив/.test(textRu)) {
    ruleKk = 'ҚР Жол жүрісі қағидаларының 15-бөліміне («Теміржол өткелдері арқылы қозғалыс») сәйкес, теміржол өткелі — жоғары қауіпті аймақ. Өткелде және оған дейін 100 метр қашықтықта басып озуға, өткелде тоқтауға, кері бұрылуға және артқа жүруге қатаң тыйым салынады.';
    ruleRu = 'Согласно разделу 15 ПДД РК («Движение через железнодорожные переезды»), железнодорожный переезд является зоной повышенной опасности. На переезде и ближе 100 метров перед ним запрещён обгон, а также остановка, разворот и движение задним ходом непосредственно на переезде.';
    ruleEn = 'According to Chapter 15 of the Traffic Rules of the RK ("Driving across railway crossings"), a railway crossing is a high-risk zone. Overtaking on the crossing and within 100 meters before it, as well as stopping, U-turns, and reversing on the crossing, are strictly prohibited.';
  }
  // 3. Traffic controller & traffic lights (Chapter 5 ПДД РК)
  else if (/регулировщик|реттеуші|светофор|бағдаршам|мигающ|сигнал/.test(textRu) && !/звуков|аварийн/.test(textRu)) {
    ruleKk = 'ҚР Жол жүрісі қағидаларының 5-бөліміне («Бағдаршам мен реттеушінің сигналдары») сәйкес, реттеушінің сигналдары бағдаршам сигналдарына, жол белгілері мен таңбаларына қарағанда басымдыққа ие. Жүргізушілер реттеушінің дене қалпы мен қол қимылына немесе бағдаршамның рұқсат етуші/тыйым салушы секцияларына бағынуға міндетті.';
    ruleRu = 'Согласно разделу 5 ПДД РК («Сигналы светофора и регулировщика»), сигналы регулировщика имеют приоритет над сигналами светофора, требованиями дорожных знаков и разметки. Водители обязаны руководствоваться положением корпуса и жестами регулировщика либо сигналами основной и дополнительной секций светофора.';
    ruleEn = 'According to Chapter 5 of the Traffic Rules of the RK ("Traffic light and traffic controller signals"), the traffic controller\'s signals override traffic lights, road signs, and markings. Drivers must follow the controller\'s posture and gestures or the active traffic light signals.';
  }
  // 4. Special signals / Emergency vehicles (Chapter 6 ПДД РК)
  else if (/проблесков|маячк|специальн.*сигнал|жарқылдауық|арнайы сигнал/.test(textRu)) {
    ruleKk = 'ҚР ЖЖҚ 6-бөліміне сәйкес, көк (немесе көк және қызыл) түсті жарқылдауық маягі және арнайы дыбыстық сигналы қосылған жедел және арнайы қызмет көліктеріне жүргізушілер кедергісіз өту үшін жол беруге міндетті.';
    ruleRu = 'Согласно разделу 6 ПДД РК, при приближении транспортного средства с включённым проблесковым маячком синего (синего и красного) цвета и специальным звуковым сигналом водители обязаны уступить дорогу для обеспечения беспрепятственного проезда.';
    ruleEn = 'According to Chapter 6 of the Traffic Rules of the RK, when a vehicle with flashing blue (or blue and red) lights and a siren approaches, drivers must yield the right of way to ensure unobstructed passage.';
  }
  // 5. Overtaking & oncoming traffic (Chapter 11 ПДД РК)
  else if (/обгон|басып озу|встречн.*разъезд|қарсы өту/.test(textRu)) {
    ruleKk = 'ҚР Жол жүрісі қағидаларының 11-бөліміне («Басып озу, қарсы жүріп өту») сәйкес, басып озуды бастамас бұрын жүргізуші қарсы жолақтың жеткілікті қашықтықта бос екеніне және маневр қауіпсіздігіне көз жеткізуі тиіс. Реттелетін қиылыстарда, жаяу жүргіншілер өткелдерінде, теміржол өткеліне 100 м қалғанда және көріну шектелген жерлерде басып озуға тыйым салынады.';
    ruleRu = 'Согласно разделу 11 ПДД РК («Обгон, встречный разъезд»), перед началом обгона водитель обязан убедиться, что полоса встречного движения свободна на достаточном расстоянии и манёвр безопасен. Обгон запрещён на регулируемых перекрёстках, пешеходных переходах, ближе 100 м перед ж/д переездом и на участках с ограниченной видимостью.';
    ruleEn = 'According to Chapter 11 of the Traffic Rules of the RK ("Overtaking and passing oncoming traffic"), before overtaking, a driver must ensure the oncoming lane is clear for a safe distance. Overtaking is prohibited at controlled intersections, pedestrian crossings, within 100 m before a railway crossing, and where visibility is limited.';
  }
  // 6. Stopping and Parking (Chapter 12 ПДД РК)
  else if (/остановк|стоянк|тоқтау|тоқтап тұру/.test(textRu)) {
    ruleKk = 'ҚР Жол жүрісі қағидаларының 12-бөліміне («Тоқтау және тоқтап тұру») сәйкес, көлік құралдарын тоқтату және тоқтап тұру жол белгілерімен, таңбалармен және көріну/қашықтық нормаларымен (мысалы, жаяу жүргіншілер өткеліне дейін 5 м, аялдамаларға дейін 15 м, қиылыстарға дейін 30 м) қатаң реттеледі.';
    ruleRu = 'Согласно разделу 12 ПДД РК («Остановка и стоянка»), правила остановки и стоянки транспортных средств строго регламентируются дорожными знаками, разметкой и нормативными расстояниями (например, не ближе 5 м перед пешеходным переходом, 15 м от остановок маршрутных ТС, 30 м от перекрёстков).';
    ruleEn = 'According to Chapter 12 of the Traffic Rules of the RK ("Stopping and Parking"), stopping and parking are strictly regulated by road signs, markings, and minimum distance rules (e.g., at least 5 m before a pedestrian crossing, 15 m from public transport stops, 30 m from intersections).';
  }
  // 7. Speed limits (Chapter 10 ПДД РК)
  else if (/скорост|жылдамдық|км\/ч|км\/сағ/.test(textRu)) {
    ruleKk = 'ҚР Жол жүрісі қағидаларының 10-бөліміне («Қозғалыс жылдамдығы») сәйкес, жүргізуші белгіленген жылдамдық шектеуінен аспай, қозғалыс қарқындылығын, жол мен ауа райы жағдайларын және көріну мүмкіндігін ескере отырып, көлікті толық бақылауда ұстайтын жылдамдықты таңдауы тиіс.';
    ruleRu = 'Согласно разделу 10 ПДД РК («Скорость движения»), водитель должен вести транспортное средство со скоростью, не превышающей установленного ограничения, учитывая при этом интенсивность движения, дорожные и метеорологические условия, а также видимость в направлении движения.';
    ruleEn = 'According to Chapter 10 of the Traffic Rules of the RK ("Speed of Traffic"), drivers must maintain a speed not exceeding the posted limit while taking into account traffic density, road and weather conditions, and visibility.';
  }
  // 8. Intersections & Priority (Chapter 13 ПДД РК)
  else if (/перекрест|перекрёст|уступит|қиылыс|жол бер|проедет перв|бірінші өтеді|главн.*дорог|басты жол|трамва/.test(textRu)) {
    ruleKk = 'ҚР Жол жүрісі қағидаларының 13-бөліміне («Жол қиылыстарынан өту») сәйкес, қиылыстан өту тәртібі оның түріне (реттелетін немесе реттелмейтін) және басымдық белгілеріне байланысты. Тең маңызы бар жолдарда «оң жақтан кедергі» қағидасы қолданылады, ал тең жағдайда трамвай рельссіз көлік құралдарынан басымдыққа ие болады. Солға бұрылғанда немесе кері бұрылғанда қарсы бағыттан тіке немесе оңға жүретін көліктерге жол беріледі.';
    ruleRu = 'Согласно разделу 13 ПДД РК («Проезд перекрёстков»), очередность проезда определяется типом перекрёстка (регулируемый или нерегулируемый) и знаками приоритета. На равнозначных дорогах действует правило «помехи справа», а при равных правах на проезд трамвай имеет преимущество перед безрельсовыми ТС. При повороте налево или развороте необходимо уступить дорогу встречным ТС, движущимся прямо или направо.';
    ruleEn = 'According to Chapter 13 of the Traffic Rules of the RK ("Driving through intersections"), right-of-way is determined by the intersection type and priority signs. On equal-priority roads, the "yield to the right" rule applies, and trams have priority over non-rail vehicles under equal conditions. When turning left or making a U-turn, drivers must yield to oncoming traffic going straight or turning right.';
  }
  // 9. Pedestrian crossings & residential zones (Chapters 14, 17 ПДД РК)
  else if (/пешеход|жаяу жүргінші|жилой зоне|тұрғын аймақ|дворов/.test(textRu)) {
    ruleKk = 'ҚР ЖЖҚ 14 және 17-бөлімдеріне сәйкес, жүргізуші реттелмейтін жаяу жүргіншілер өткеліндегі, сондай-ақ тұрғын аймақтар мен аула аумақтарындағы жаяу жүргіншілерге міндетті түрде жол беруі тиіс.';
    ruleRu = 'Согласно разделам 14 и 17 ПДД РК, водитель обязан уступить дорогу пешеходам, переходящим проезжую часть по нерегулируемому пешеходному переходу, а также при движении в жилых зонах и на дворовых территориях, где пешеходы имеют преимущество.';
    ruleEn = 'According to Chapters 14 and 17 of the Traffic Rules of the RK, drivers must yield to pedestrians on uncontrolled crosswalks as well as in residential areas and courtyards, where pedestrians have priority.';
  }
  // 10. Maneuvering, lane positioning, U-turns, reversing (Chapters 8, 9 ПДД РК)
  else if (/поворот|разворот|перестроен|задним ходом|полос|маневр|бұрылу|жолақ|артқа жүру|траектор/.test(textRu)) {
    ruleKk = 'ҚР Жол жүрісі қағидаларының 8 және 9-бөлімдеріне («Маневр жасау», «Көлік құралдарының жүру бөлігінде орналасуы») сәйкес, кез келген маневр басталар алдында жүргізуші бұрылыс көрсеткішін қосып, тиісті шеткі орынға ауысуы және басқа қатысушыларға кедергі жасамайтынына көз жеткізуі міндетті.';
    ruleRu = 'Согласно разделам 8 и 9 ПДД РК («Маневрирование», «Расположение транспортных средств на проезжей части»), перед выполнением манёвра водитель обязан заблаговременно подать сигнал указателями поворота, занять соответствующее крайнее положение на проезжей части и убедиться в безопасности манёвра.';
    ruleEn = 'According to Chapters 8 and 9 of the Traffic Rules of the RK ("Maneuvering" and "Positioning of vehicles on the carriageway"), before any maneuver, a driver must signal in advance, move into the appropriate extreme lane position, and ensure the maneuver is safe.';
  }
  // 11. External lights, hazard lights, emergency triangle (Chapters 7, 19 ПДД РК)
  else if (/фар|свет|огн|противотуман|аварийн.*сигнализац|знак аварийной остановки|жарық|шам|авариялық/.test(textRu)) {
    ruleKk = 'ҚР ЖЖҚ 7 және 19-бөлімдеріне сәйкес, сыртқы жарық аспаптарын, күндізгі жүріс шамдарын, тұманға қарсы шамдарды және авариялық дабыл мен авариялық тоқтау белгісін (елді мекенде кемінде 15 м, елді мекеннен тыс жерде 30 м қашықтықта) дұрыс қолдану көрінуді арттырып, апаттың алдын алады.';
    ruleRu = 'Согласно разделам 7 и 19 ПДД РК, правильное применение внешних световых приборов, дневных ходовых огней, противотуманных фар, аварийной сигнализации и знака аварийной остановки (не менее 15 м в населённом пункте и 30 м вне населённого пункта) обеспечивает своевременное предупреждение других водителей и предотвращает ДТП.';
    ruleEn = 'According to Chapters 7 and 19 of the Traffic Rules of the RK, proper use of headlights, daytime running lights, fog lights, hazard warning lights, and the warning triangle (at least 15 m in built-up areas and 30 m outside built-up areas) alerts other road users and prevents accidents.';
  }
  // 12. Towing, cargo & passenger transport (Chapters 20, 22, 23 ПДД РК)
  else if (/буксировк|тіркеп сүйреу|перевозк|пассажир|груз|жолаушы|жүк/.test(textRu)) {
    ruleKk = 'ҚР ЖЖҚ 20, 22 және 23-бөлімдеріне сәйкес, механикалық көлік құралдарын тіркеп сүйреу (иілгіш тіркеме ұзындығы 4–6 м, қатты тіркеме 4 м-ге дейін, жылдамдық 50 км/сағ-тан аспайды), сондай-ақ жолаушылар мен жүктерді тасымалдау қауіпсіздік нормаларына сай орындалуы тиіс.';
    ruleRu = 'Согласно разделам 20, 22 и 23 ПДД РК, буксировка механических ТС (длина гибкой сцепки 4–6 м, жёсткой — не более 4 м, скорость не более 50 км/ч), а также перевозка пассажиров и грузов должны выполняться со строгим соблюдением установленных норм безопасности.';
    ruleEn = 'According to Chapters 20, 22, and 23 of the Traffic Rules of the RK, towing motor vehicles (flexible tow line 4–6 m, rigid tow bar up to 4 m, max speed 50 km/h) and transporting passengers and cargo must strictly comply with safety regulations.';
  }
  // 13. Technical faults / vehicle operation ban (Перечень неисправностей ПДД РК)
  else if (/эксплуатац|неисправн|тормозн|рулев|протектор|шин|стеклоочистител|пайдалануға|ақау|тежегіш/.test(textRu)) {
    ruleKk = 'ҚР ЖЖҚ қосымшасындағы «Көлік құралдарын пайдалануға тыйым салынатын ақаулықтар мен жағдайлар тізбесіне» сәйкес, тежегіш жүйесінің, рөлдік басқарудың, шиналардың, жарық аспаптарының және әйнек тазалағыштардың техникалық талаптарға сай болмауы жол қозғалысына тікелей қауіп төндіреді.';
    ruleRu = 'Согласно Перечню неисправностей и условий, при которых запрещается эксплуатация транспортных средств (Приложение к ПДД РК), несоответствие тормозной системы, рулевого управления, шин, внешних световых приборов или стеклоочистителей установленным нормативам создаёт прямую угрозу безопасности дорожного движения.';
    ruleEn = 'According to the List of Faults and Conditions Prohibiting Vehicle Operation (Annex to the Traffic Rules of the RK), defects in the braking system, steering, tires, lights, or wipers pose a direct threat to road safety.';
  }
  // 14. First Aid / Medical assistance
  else if (/помощ|кровотечен|жгут|перелом|ожог|реанимац|пострадавш|пульс|дыхани|алғашқы.*көмек|қан кету|зардап|күйік|сынық/.test(textRu)) {
    ruleKk = 'Жол-көлік оқиғасы кезінде алғашқы медициналық көмек көрсету қағидаларына сәйкес, зардап шегушінің өмірін сақтап қалу және жарақаттың асқынуына жол бермеу үшін іс-әрекеттер тізбегі медициналық талаптарға дәл сай орындалуы қажет.';
    ruleRu = 'В соответствии с правилами оказания первой помощи пострадавшим при ДТП, правильная последовательность и техника действий позволяют сохранить жизнь пострадавшему и предотвратить тяжёлые осложнения до прибытия бригады скорой медицинской помощи.';
    ruleEn = 'In accordance with first aid guidelines for road traffic accidents, following the correct sequence and technique of actions saves lives and prevents severe complications until emergency medical services arrive.';
  }
  // 15. Driving physics, skidding, braking distance, reaction time, centrifugal force
  else if (/занос|тормозн.*путь|центробежн|опрокидыва|сцеплен|аквапланирован|дистанц|реакци|тайғанау|тежелу жолы|ортадан тепкіш/.test(textRu)) {
    ruleKk = 'Көлік құралын қауіпсіз басқару теориясы мен қозғалыс физикасына сәйкес, жылдамдықтың, ілінісу коэффициентінің, ортадан тепкіш күштің және жетек түрінің (алдыңғы, артқы немесе толық) көлік орнықтылығына әсерін ескеру тайғанау мен аударылудың алдын алуға мүмкіндік береді.';
    ruleRu = 'В соответствии с основами безопасности движения и физикой управления транспортным средством, учёт влияния скорости, коэффициента сцепления шин с дорогой, центробежной силы и типа привода позволяет сохранить курсовую устойчивость, избежать заноса, опрокидывания и потери управления.';
    ruleEn = 'According to driving safety principles and vehicle dynamics, accounting for speed, tire grip, centrifugal force, and drivetrain type helps maintain stability and prevent skidding, rollover, and loss of control.';
  }
  // 16. Road signs & road markings (Annex 1 & 2 to ПДД РК)
  else if (/знак|разметк|табличк|белгі|таңба/.test(textRu)) {
    ruleKk = 'ҚР Жол жүрісі қағидаларының 1 және 2-қосымшаларына («Жол белгілері» және «Жол таңбалары») сәйкес, жол белгілері мен таңбалары қозғалыс режимін, шектеулерді және басымдық тәртібін белгілейді. Уақытша жол белгілері мен тұрақты белгілер немесе таңбалар өзара қайшы келген жағдайда жүргізушілер уақытша белгілерді басшылыққа алуы тиіс.';
    ruleRu = 'Согласно Приложениям 1 и 2 к ПДД РК («Дорожные знаки» и «Дорожная разметка»), дорожные знаки и разметка определяют режим движения, вводят необходимые ограничения и информируют водителя. При противоречии временных дорожных знаков постоянным знакам или разметке водители обязаны руководствоваться временными знаками.';
    ruleEn = 'According to Annexes 1 and 2 of the Traffic Rules of the RK ("Road Signs" and "Road Markings"), signs and markings establish traffic modes and restrictions. When temporary road signs conflict with permanent signs or markings, drivers must follow the temporary signs.';
  }
  // 17. General duties of drivers, documents, liability, alcohol, accidents (Chapters 1, 2 ПДД РК & КоАП РК)
  else {
    ruleKk = 'ҚР Жол жүрісі қағидаларының (ЖЖҚ) негізгі талаптары мен жүргізушілердің жалпы міндеттеріне сәйкес, жол қозғалысына қатысушылар белгіленген нормаларды қатаң сақтап, басқа қатысушыларға қауіп төндірмеуге және қозғалыс қауіпсіздігін қамтамасыз етуге міндетті.';
    ruleRu = 'Согласно основным положениям ПДД РК и общим обязанностям водителей, участники дорожного движения обязаны действовать в строгом соответствии с установленными правилами, не создавая опасности для движения и обеспечивая безопасность на дороге.';
    ruleEn = 'According to the general provisions of the Traffic Rules of the Republic of Kazakhstan and general driver duties, road users must strictly comply with established regulations without creating hazards on the road.';
  }

  const kkExp = `${ruleKk} Сондықтан осы сұрақтағы дұрыс жауап: «${stripTrailingDot(ansKk)}».`;
  const ruExp = `${ruleRu} Поэтому правильный ответ в данном вопросе: «${stripTrailingDot(ansRu)}».`;
  const enExp = `${ruleEn} Therefore, the correct answer is: "${stripTrailingDot(ansEn)}".`;

  return { kkExp, ruExp, enExp };
}

let updatedCount = 0;
for (const q of questions) {
  const { kkExp, ruExp, enExp } = buildExplanation(q);
  if (q.kk) q.kk.explanation = kkExp;
  if (q.ru) q.ru.explanation = ruExp;
  if (q.en) q.en.explanation = enExp;
  updatedCount++;
}

fs.writeFileSync(questionsPath, JSON.stringify(questions, null, 2), 'utf-8');
console.log(`Successfully generated explanations for ${updatedCount} questions.`);
