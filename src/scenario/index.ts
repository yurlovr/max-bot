export type ScenarioNode = {
  id: string;
  branch: string;
  branchName: string;
  title: string;
  text: string;
  buttons: { text: string; target: string }[];
};

export const scenarioData: Record<string, ScenarioNode> = {
  start: {
    id: 'start',
    branch: 'start',
    branchName: 'Старт',
    title: '🏁 Стартовый экран',
    text: 'Здравствуйте! Я ваш гид по культуре Владимирской области.\n\n Здесь вы можете узнать о доступных льготах, работе мессенджера MAX или о бесплатных мероприятиях для участников СВО. \n\n Выберите тему, которая вас интересует:',
    buttons: [
      { text: '🎫 Льготы на культурные события', target: 'branch_benefits' },
      { text: '📱 MAX в культуре', target: 'branch_max' },
      { text: '🎖️ Культура для участников СВО', target: 'branch_svo' },
    ],
  },
  branch_benefits: {
    id: 'branch_benefits',
    branch: 'benefits',
    branchName: 'Льготы',
    title: '🎫 Категории льгот',
    text: 'Льготы зависят от того, кто вы.\n\nВыберите подходящую категорию:',
    buttons: [
      { text: 'Школьник / студент (14–22)', target: 'benefits_student' },
      { text: 'Пенсионер', target: 'benefits_pensioner' },
      { text: 'Многодетная семья', target: 'benefits_large_family' },
      { text: 'Человек с инвалидностью', target: 'benefits_disability' },
      { text: '🏠 Вернуться в главное меню', target: 'start' },
    ],
  },
  benefits_student: {
    id: 'benefits_student',
    branch: 'benefits',
    branchName: 'Льготы',
    title: '🎓 Школьник / студент (14–22)',
    text: 'Для вас работает государственная программа **Пушкинская карта**.\n\nВы можете посещать театры, музеи и концерты за счёт государства. Номинал карты **5000** рублей, из которых 2000 рублей можно потратить на кино. \n\nКарта оформляется через Госуслуги. Обязательно уточните в учреждении, участвует ли оно в программе.',
    buttons: [
      {
        text: 'Как оформить Пушкинскую карту?',
        target: 'benefits_pushkin_how',
      },
      {
        text: '🎭 События по Пушкинской карте',
        target: 'benefits_pushkin_events',
      },
      { text: '↩️ Вернуться к льготам', target: 'branch_benefits' },
      { text: '🏠 Вернуться в главное меню', target: 'start' },
    ],
  },
  benefits_pushkin_how: {
    id: 'benefits_pushkin_how',
    branch: 'benefits',
    branchName: 'Льготы',
    title: '💳 Инструкция: Пушкинская карта',
    text: 'Зарегистрируйте и подтвердите аккаунт на Госуслугах. После скачайте приложение «Госуслуги Культура» и выпустите карту.\n\nТакже виртуальную карту можно оформить в приложении «ВТБ Онлайн». Пластиковые карты выдают только в отделениях банка.',
    buttons: [
      { text: '↩️ Вернуться к льготам', target: 'branch_benefits' },
      { text: '🏠 Вернуться в главное меню', target: 'start' },
    ],
  },
  benefits_pushkin_events: {
    id: 'benefits_pushkin_events',
    branch: 'benefits',
    branchName: 'Льготы',
    title: '🎭 События по Пушкинской карте',
    text: 'Афишу мероприятий, доступных по Пушкинской карте во Владимирской области, можно посмотреть на портале «Золотые ворота культуры» в разделе «Пушкинская карта»:\n\n<a href="https://vladimirculture.ru/events/tag-pushkinskaya-karta" target="_blank" rel="noopener noreferrer">https://vladimirculture.ru/events/tag-pushkinskaya-karta</a>\n\nТам же можно отфильтровать события по городу, дате и типу (театр, музей, концерт).',
    buttons: [
      { text: '↩️ Вернуться к Пушкинской карте', target: 'benefits_student' },
      { text: '↩️ Вернуться к льготам', target: 'branch_benefits' },
      { text: '🏠 Вернуться в главное меню', target: 'start' },
    ],
  },
  benefits_pensioner: {
    id: 'benefits_pensioner',
    branch: 'benefits',
    branchName: 'Льготы',
    title: '👴 Пенсионер',
    text: 'Многие учреждения культуры Владимирской области предоставляют скидки пенсионерам.\n\nРазмер скидки и условия зависят от конкретного учреждения. Рекомендую уточнить на сайте или по телефону учреждения, которое хотите посетить.',
    buttons: [
      { text: '↩️ Вернуться к льготам', target: 'branch_benefits' },
      { text: '🏠 Вернуться в главное меню', target: 'start' },
    ],
  },
  benefits_large_family: {
    id: 'benefits_large_family',
    branch: 'benefits',
    branchName: 'Льготы',
    title: '👨‍👩‍👧‍👦 Многодетная семья',
    text: 'Многодетные семьи могут посещать учреждения культуры бесплатно или со скидкой.\n\nУсловия устанавливает каждое учреждение отдельно. Размер скидки уточните в конкретном учреждении.',
    buttons: [
      {
        text: 'Как подтвердить статус?',
        target: 'benefits_large_family_confirm',
      },
      { text: '↩️ Вернуться к льготам', target: 'branch_benefits' },
      { text: '🏠 Вернуться в главное меню', target: 'start' },
    ],
  },
  benefits_large_family_confirm: {
    id: 'benefits_large_family_confirm',
    branch: 'benefits',
    branchName: 'Льготы',
    title: '📄 Подтверждение статуса',
    text: 'Статус многодетной семьи подтверждается бумажным удостоверением или цифровым ID в мессенджере MAX.\n\nУточните в учреждении, какой именно формат подтверждения они принимают.',
    buttons: [
      { text: '↩️ Вернуться к льготам', target: 'branch_benefits' },
      { text: '🏠 Вернуться в главное меню', target: 'start' },
    ],
  },
  benefits_disability: {
    id: 'benefits_disability',
    branch: 'benefits',
    branchName: 'Льготы',
    title: '♿ Человек с инвалидностью',
    text: 'Для людей с инвалидностью действуют льготы при посещении учреждений культуры.\n\nУсловия и размер скидки зависят от учреждения и категории. Рекомендую позвонить в учреждение заранее.\n\nТакже во Владимирской области проводятся мероприятия по социокультурной реабилитации.',
    buttons: [
      {
        text: 'Какие предоставляются льготы и нужно ли сопровождение',
        target: 'benefits_disability_details',
      },
      {
        text: '♿ Подробнее о социокультурной реабилитации',
        target: 'benefits_socio_cultural',
      },
      { text: '↩️ Вернуться к льготам', target: 'branch_benefits' },
      { text: '🏠 Вернуться в главное меню', target: 'start' },
    ],
  },
  benefits_disability_details: {
    id: 'benefits_disability_details',
    branch: 'benefits',
    branchName: 'Льготы',
    title: '📋 Льготы и сопровождение',
    text: 'Обычно инвалиды **I и II групп** посещают музеи и выставки бесплатно, как правило, с правом бесплатного прохода одного сопровождающего. Инвалиды **III группы** и дети-инвалиды — по условиям учреждения (скидка или бесплатно).\n\n При посещении возьмите **справку об инвалидности** и паспорт. Если нужен сопровождающий — уточните в учреждении, предусмотрено ли для него бесплатное посещение.\n\nРекомендую позвонить заранее: там подскажут, какие документы нужны и есть ли доступная среда (пандус, лифт, тактильные экспонаты).',
    buttons: [
      {
        text: '♿ Социокультурная реабилитация',
        target: 'benefits_socio_cultural',
      },
      { text: '↩️ Вернуться к льготам', target: 'branch_benefits' },
      { text: '🏠 Вернуться в главное меню', target: 'start' },
    ],
  },
  benefits_socio_cultural: {
    id: 'benefits_socio_cultural',
    branch: 'benefits',
    branchName: 'Льготы',
    title: '♿ Социокультурная реабилитация',
    text: 'Социокультурная реабилитация — это комплекс мероприятий, которые помогают людям с инвалидностью и другим людям с ограничениями по здоровью включаться в культурную жизнь.\n\nЭто могут быть выставки, концерты, спектакли, творческие мастерские и экскурсии, помогающие общаться и находить новые интересы.\n\nМероприятия владимирских учреждений культуры для людей с инвалидностью можно посмотреть по ссылке:\n<a href="https://vladimirculture.ru/events/tag-sociokulturnaya-reabilitaciya" target="_blank" rel="noopener noreferrer">https://vladimirculture.ru/events/tag-sociokulturnaya-reabilitaciya</a>',
    buttons: [
      { text: '↩️ Вернуться к льготам', target: 'branch_benefits' },
      { text: '🏠 Вернуться в главное меню', target: 'start' },
    ],
  },
  branch_max: {
    id: 'branch_max',
    branch: 'max',
    branchName: 'MAX',
    title: '📱 Мессенджер MAX',
    text: 'MAX — российский мессенджер.\n\nУчреждения культуры используют его для публикации афиш, новостей и ответов на вопросы. Через MAX также можно подтвердить статус для получения льгот (цифровой ID).',
    buttons: [
      { text: 'Как найти учреждение в MAX?', target: 'max_find' },
      { text: 'Как подтвердить льготу через MAX?', target: 'max_confirm' },
      { text: '🏠 Вернуться в главное меню', target: 'start' },
    ],
  },
  max_find: {
    id: 'max_find',
    branch: 'max',
    branchName: 'МАКС',
    title: '🔍 Поиск учреждения в MAX',
    text: 'Введите название учреждения в поисковой строке мессенджера или проверьте ссылку на сайте.\n\nА чтобы всегда быть в курсе главных культурных событий региона, подписывайтесь на канал проекта «Золотые ворота культуры» в MAX:\n<a href="https://max.ru/channel_kultura33" target="_blank" rel="noopener noreferrer">https://max.ru/channel_kultura33</a>',
    buttons: [{ text: '🏠 Вернуться в главное меню', target: 'start' }],
  },
  max_confirm: {
    id: 'max_confirm',
    branch: 'max',
    branchName: 'МАКС',
    title: '🪪 Подтверждение льготы через MAX',
    text: 'В MAX есть раздел **«Цифровой ID»**. Чтобы подтвердить льготу:\n\n1. **Откройте «Цифровой ID»** в приложении MAX и нажмите «Показать ID».\n2. **Покажите QR-код контролёру.** Он отсканирует его через сканер или мобильное приложение билетной системы.\n3. **Результат проверки** появится сразу на экране. Если льгота подтверждена — вас пропустят.\n\n**Какие категории подтверждаются:** студент, многодетный, пенсионер, инвалид.',
    buttons: [
      { text: 'Я участник СВО', target: 'max_svo' },
      { text: '🏠 Вернуться в главное меню', target: 'start' },
    ],
  },
  max_svo: {
    id: 'max_svo',
    branch: 'max',
    branchName: 'МАКС',
    title: '🎖️ Участник СВО в MAX',
    text: 'Для участников СВО статус подтверждается QR-кодом через Госуслуги.\n\nПодробнее об этом — в разделе «Культура для участников СВО».',
    buttons: [
      { text: 'Перейти в раздел СВО', target: 'branch_svo' },
      { text: '🏠 Вернуться в главное меню', target: 'start' },
    ],
  },
  branch_svo: {
    id: 'branch_svo',
    branch: 'svo',
    branchName: 'СВО',
    title: '🎖️ Культура для участников СВО',
    text: 'Участники СВО и члены их семей имеют право на **бесплатное посещение** мероприятий в учреждениях культуры.\n\nЭто федеральная мера поддержки, которая действует и во Владимирской области. \n\nПраво на бесплатное посещение имеют:\n• **участники СВО**;\n• **ветераны боевых действий** из числа участников СВО;\n• **члены их семей**.',
    buttons: [
      { text: 'Как подтвердить статус?', target: 'svo_confirm' },
      { text: 'Какие учреждения участвуют?', target: 'svo_places' },
      { text: '🏠 Вернуться в главное меню', target: 'start' },
    ],
  },
  svo_confirm: {
    id: 'svo_confirm',
    branch: 'svo',
    branchName: 'СВО',
    title: '📲 Подтверждение статуса СВО',
    text: 'С декабря 2025 года статус участника СВО можно подтвердить **QR-кодом через Госуслуги**.\n\nПросто покажите QR-код сотруднику учреждения культуры. Также принимаются бумажные документы, подтверждающие статус.',
    buttons: [
      { text: 'Где найти QR-код?', target: 'svo_qr_find' },
      { text: '↩️ Вернуться назад', target: 'branch_svo' },
      { text: '🏠 Вернуться в главное меню', target: 'start' },
    ],
  },
  svo_qr_find: {
    id: 'svo_qr_find',
    branch: 'svo',
    branchName: 'СВО',
    title: '🔍 Поиск QR-кода на Госуслугах',
    text: 'Зайдите в личный кабинет на **Госуслугах** и найдите сервис подтверждения статуса участника СВО.\n\nQR-код генерируется прямо там. Рекомендую сохранить его на телефон или распечатать.',
    buttons: [
      { text: '↩️ Вернуться назад', target: 'branch_svo' },
      { text: '🏠 Вернуться в главное меню', target: 'start' },
    ],
  },
  svo_places: {
    id: 'svo_places',
    branch: 'svo',
    branchName: 'СВО',
    title: '🏛️ Участвующие учреждения',
    text: 'Бесплатное посещение доступно в **государственных и муниципальных учреждениях культуры**.\n\nНа нашем портале вы можете ознакомиться со списком доступных событий. Для просмотра перейдите по ссылке:\n<a href="https://vladimirculture.ru/events/tag-uchastnikam-svo" target="_blank" rel="noopener noreferrer">https://vladimirculture.ru/events/tag-uchastnikam-svo</a>',
    buttons: [
      { text: '↩️ Вернуться назад', target: 'branch_svo' },
      { text: '🏠 Вернуться в главное меню', target: 'start' },
    ],
  },
};
