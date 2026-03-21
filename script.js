// Окремий об'єкт з розкладом для груп ПЗ на основі фото
const scheduleData = {
    "21-PZ": {
        1: [ // Понеділок
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Лінійна алгебра та анал. геометрія", teacher: "Васіна Л.С.", room: "25" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "ОП та алгоритм. мови / Фізична культура", teacher: "Стечкевич Л.К. / Наконечний А.І.", room: "22 / С/з" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "ОПЗ (Б) / ОП та АМ (А)", teacher: "Ногач М.М. / Стечкевич Л.К.", room: "22 / 27" }
        ],
        2: [ // Вівторок
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Основи Веб-прогр-ня / Архітектура комп'ютера", teacher: "Марунчин О.В. / Камінецький М.Я.", room: "41 / 42" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Математика", teacher: "Данчишин І.П.", room: "24" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Основи Веб-прогр-ня (А/Б) / Арх-ра комп-ра (Б/А)", teacher: "Марунчин О.В. / Камінецький М.Я.", room: "23 / 26" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "Фізична культура", teacher: "Наконечний А.І.", room: "С/з" }
        ],
        3: [ // Середа
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Основи Веб-прогр-ня (Б/А)", teacher: "Марунчин О.В.", room: "23" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Історія державності та культури України", teacher: "Орловський С.А.", room: "30" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Лінійна алгебра та анал. геометрія / Офісне ПЗ", teacher: "Васіна Л.С. / Ногач М.М.", room: "25 / 22" }
        ],
        4: [ // Четвер
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Фізична культура / ГКГ", teacher: "Наконечний А.І. / Овечкін О.Г.", room: "С/з / 47" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Історія України", teacher: "Орловський С.А.", room: "30" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Нім.мова (А/Б) / Пр-м з ОП та АМ (Б/А)", teacher: "Барнак Н.І. / Бойчук А.А.", room: "30б / 26" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "ОПЗ (А) / ОП та АМ (Б)", teacher: "Ногач М.М. / Стечкевич Л.К.", room: "22 / 27" }
        ],
        5: [ // П'ятниця
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Пр-м з ОП та АМ (Б)", teacher: "Бойчук А.А.", room: "26" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Українська мова", teacher: "Сновидович Б.Б.", room: "41" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Англ.мова (Б/А)", teacher: "Федина Н.Д. / Притула Г.Б.", room: "30а / 31" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "Пр-м з ОП та АМ (А)", teacher: "Бойчук А.А.", room: "26" }
        ]
    },
    "22-PZ": {
        1: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Практикум з ОП та АМ (А)", teacher: "Бойчук А.А.", room: "26" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Лінійна алгебра та анал. геометрія", teacher: "Васіна Л.С.", room: "25" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Історія державності та культури України", teacher: "Орловський С.А.", room: "46 / 35" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "ОПЗ (Б)", teacher: "Ногач М.М.", room: "22" }
        ],
        2: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Пр-м з ОП та АМ (Б) / ОП та АМ (А)", teacher: "Бойчук А.А. / Яцик Ю.О.", room: "26 / 23" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Основи Веб-прогр-ня / Архітектура комп'ютера", teacher: "Марунчин О.В. / Камінецький М.Я.", room: "41 / 42" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Фізична культура / Офісне ПЗ", teacher: "Наконечний А.І. / Ногач М.М.", room: "С/з / 22" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "ГКГ", teacher: "Левус Я.Ю.", room: "46" }
        ],
        3: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Архітектура комп'ютера (А/Б)", teacher: "Камінецький М.Я.", room: "34" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Фізична культура", teacher: "Наконечний А.І.", room: "С/з" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Англ.мова (А) / Основи Веб-прогр-ня (Б)", teacher: "Кірічкова Н.С. / Марунчин О.В.", room: "30б / 23" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "Основи Веб-прогр-ня (А)", teacher: "Марунчин О.В.", room: "23" }
        ],
        4: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Нім.мова (А/Б) / Пр-м з ОП та АМ (Б/А)", teacher: "Барнак Н.І. / Бойчук А.А.", room: "36 / 26" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Математика", teacher: "Терновий В.М.", room: "43" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Історія України", teacher: "Орловський С.А.", room: "41" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "Українська мова", teacher: "Кошелевська О.С.", room: "37" }
        ],
        5: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "ОП та АМ (Б)", teacher: "Яцик Ю.О.", room: "23" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Англ.мова (Б) / ОПЗ (А)", teacher: "Федина Н.Д. / Ногач М.М.", room: "30а / 22" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Лінійна алгебра та анал. геометрія / ОП та алгоритм. мови", teacher: "Васіна Л.С. / Левус Я.Ю.", room: "25 / 43" }
        ]
    },
    "23-PZ": {
        1: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Історія України", teacher: "Орловський С.А.", room: "30" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Англ.мова (Б) / Пр-м з ОП та АМ (А)", teacher: "Притула Г.Б. / Бойчук А.А.", room: "31 / 26" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Лінійна алгебра та анал. геометрія", teacher: "Васіна Л.С.", room: "25" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "Практикум з ОП та АМ (Б)", teacher: "Бойчук А.А.", room: "26" }
        ],
        2: [
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Архітектура комп'ютера / Основи Веб-прогр-ня", teacher: "Камінецький М.Я. / Марунчин О.В.", room: "42 / 41" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Математика", teacher: "Шеремет Х.Б.", room: "47" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "ОПЗ (А/Б) / Основи Веб-прогр-ня (Б/А)", teacher: "Ногач М.М. / Марунчин О.В.", room: "22 / 23" }
        ],
        3: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Українська мова", teacher: "Кошелевська О.С.", room: "39" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Арх-ра комп-ра (Б/А) / Основи Веб-прогр-ня (А/Б)", teacher: "Камінецький М.Я. / Марунчин О.В.", room: "34 / 23" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Фізична культура / Лінійна алгебра та анал. геометрія", teacher: "Тараненко М.С. / Васіна Л.С.", room: "С/з / 25" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "Англ.мова (А)", teacher: "Кірічкова Н.С.", room: "30б" }
        ],
        4: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "ОП та АМ (Б/А)", teacher: "Яцик Ю.О.", room: "23" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Нім.мова (А/Б) / Пр-м з ОП та АМ (Б/А)", teacher: "Барнак Н.І. / Бойчук А.А.", room: "36 / 26" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Основи програмування та алгоритм. мови / Офісне ПЗ", teacher: "Стечкевич Л.К. / Ногач М.М.", room: "36 / 22" }
        ],
        5: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Історія державності та культури України", teacher: "Тарабан В.М.", room: "47" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Фізична культура", teacher: "Тараненко М.С.", room: "С/з" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "ОП та АМ (А/Б) / ОПЗ (Б/А)", teacher: "Яцик Ю.О. / Ногач М.М.", room: "23 / 22" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "ГКГ", teacher: "Яцик Ю.О.", room: "42" }
        ]
    },
    "21-KI": {
        1: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Теорія ел. та магн. кіл (А/Б)", teacher: "Васильчишин І.І.", room: "35 / 35" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Теорія ел. та магн. кіл / Історія державності та культури України", teacher: "Васильчишин І.І. / Орловський С.А.", room: "35 / 42" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Історія України", teacher: "Тарабан В.М.", room: "43" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "Математика", teacher: "Шеремет Х.Б.", room: "25" }
        ],
        2: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Нім. мова (А/Б) / Програм-ня (Б/А)", teacher: "Барнак Н.І. / Левус Я.Ю.", room: "36 / 34" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Комп'ютерна логіка (лекц) / Комп'ютерна логіка (практ)", teacher: "Левус Я.Ю. / Левус Я.Ю.", room: "43 / 43" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Програмування (А/Б)", teacher: "Левус Я.Ю.", room: "34 / 34" }
        ],
        3: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Лінійна алгебра та аналітична геометрія", teacher: "Васіна Л.С.", room: "25" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Комп.ел-ка (А) / НП ел.радіовимір. (А) - Англ.мова (Б)", teacher: "Семенюк М.Б. / Бабик З.В. - Притула Г.Б.", room: "35/МС / 31" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Комп.ел-ка (Б) / НП ел.радіовимір. (Б) - Англ.мова (А)", teacher: "Семенюк М.Б. / Бабик З.В. - Притула Г.Б.", room: "35/МС / 31" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "Комп. електроніка / НП ел.радіо-вим. (Б)", teacher: "Семенюк М.Б. / Бабик З.В.", room: "35 / МС" }
        ],
        4: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Основи технічної механіки / НП ел.радіо-вим. (А)", teacher: "Брунець В.П. / Бабик З.В.", room: "40 / МС" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Українська мова", teacher: "Кошелевська О.С.", room: "42" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Фізична культура / Основи технічної механіки", teacher: "Тараненко М.В. / Брунець В.П.", room: "с / 40" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "ГКГ", teacher: "Притула Г.Б.", room: "31" }
        ],
        5: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Фізична культура", teacher: "Тараненко М.В.", room: "с" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Лінійна алгебра та аналітична геометрія / Програмування (ч. 1)", teacher: "Васіна Л.С. / Левус Я.Ю.", room: "25 / 43" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Історія державності та культури України / Теорія ел. та магн. кіл", teacher: "Орловський С.А. / Васильчишин І.І.", room: "43 / 35" }
        ]
    },
    "21-MK": {
        1: [
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Ціноутворення", teacher: "Цьорох А.І.", room: "37" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Математика", teacher: "Данчишин І.П.", room: "24" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "Англ.мова (Б) / Англ.мова (А)", teacher: "Федина Н.Д. / Кірічкова Н.С.", room: "30а / 30б" }
        ],
        2: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Статистика", teacher: "Боровик І.Ю.", room: "38" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Фізична культура / Філософія", teacher: "Наконечний А.І. / Коцюмбас О.Р.", room: "С/з / 37" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Вища математика", teacher: "Данчишин І.П.", room: "24" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "Філософія", teacher: "Коцюмбас О.Р.", room: "30" }
        ],
        3: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Мікроекономіка", teacher: "Скорик Г.І.", room: "35" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Статистика / Мікроекономіка", teacher: "Боровик І.Ю. / Скорик Г.І.", room: "37 / 35" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "НП зі статистики", teacher: "Боровик І.Ю.", room: "37" }
        ],
        4: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Економіка підприємства / Вища математика", teacher: "Іванська Л.В. / Данчишин І.П.", room: "38 / 24" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Економіка підприємства", teacher: "Іванська Л.В.", room: "38" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Фізична культура", teacher: "Наконечний А.І.", room: "С/з" }
        ],
        5: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Українська мова", teacher: "Сновидович Б.Б.", room: "37" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Історія державності та культури України", teacher: "Орловський С.А.", room: "42" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Історія України", teacher: "Коцюмбас О.Р.", room: "37 / 39" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "ГКГ", teacher: "Цьорох А.І.", room: "43" }
        ]
    },
    "21-PT": {
        1: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Веб програмування", teacher: "Лобур О.І.", room: "27" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Математика", teacher: "Шеремет Х.Б.", room: "47" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Фізична культура", teacher: "Наконечний А.І.", room: "С/з" }
        ],
        2: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Вища математика", teacher: "Данчишин І.П.", room: "24" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Інф. системи і технології на підприємстві", teacher: "Лянце Е.В.", room: "35" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Історико-культурна спадщина Львівщини", teacher: "Коцюмбас О.Р.", room: "30" }
        ],
        3: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Веб програмування / НП з розробки Веб-застосувань", teacher: "Лобур О.І.", room: "27" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "НП з розробки Веб-застосувань / Маркетинг", teacher: "Лобур О.І. / Боровик І.Ю.", room: "27 / 37" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Історія України", teacher: "Коцюмбас О.Р.", room: "30" }
        ],
        4: [
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "Українська мова", teacher: "Салаган С.Г.", room: "21" },
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Вища математика / Організація торгівлі", teacher: "Данчишин І.П. / Мамчин М.М.", room: "24 / ЛП" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Українська мова / Організація торгівлі", teacher: "Салаган С.Г. / Мамчин М.М.", room: "21 / ЛП" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Маркетинг / Організація торгівлі", teacher: "Боровик І.Ю. / Мамчин М.М.", room: "37 / ЛП" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "Історія державності та культури України", teacher: "Орловський С.А.", room: "21" }
        ],
        5: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Економіко-статистичні методи у торгівлі", teacher: "Савченко Ю.Т.", room: "39" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Англійська мова", teacher: "Равчина Т.В.", room: "24" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Фізична культура / Історія державності та культури України", teacher: "Наконечний А.І. / Орловський С.А.", room: "С/з / 42" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "ГКГ", teacher: "Тараненко М.С.", room: "46" }
        ]
    },
    "21-EM": {
        1: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Математика", teacher: "Шеремет Х.Б.", room: "47" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Історія України / Теоретичні основи електротехніки", teacher: "Орловський С.А. / Васильчишин І.І.", room: "42 / 35" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Теоретичні основи електротехніки / Вища математика", teacher: "Васильчишин І.І. / Шеремет Х.Б.", room: "35 / 47" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "ГКГ", teacher: "Сновидович Б.Б.", room: "36" }
        ],
        2: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Фізична культура (Б)", teacher: "Щукін В.Е.", room: "С/з" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Вища математика", teacher: "Шеремет Х.Б.", room: "47" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Фізична культура / Метрологія та електричні вимірювання", teacher: "Щукін В.Е. / Сівакова О.М.", room: "С/з / 47" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "НП з ПЕ і МКС (А) / НП з ПЕ і МКС (Б)", teacher: "Бабик З.В.", room: "МС" }
        ],
        3: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Фізична культура / Історія України", teacher: "Щукін В.Е. / Орловський С.А.", room: "С/з / 30" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Українська мова", teacher: "Сновидович Б.Б.", room: "41" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Вища математика", teacher: "Шеремет Х.Б.", room: "41" }
        ],
        4: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Промислова електроніка і мікросхемотехніка (Б)", teacher: "Мазяр Р.І.", room: "47" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Метрологія та електричні вимірювання (практ) / Промислова електроніка і мікросхемотехніка (лаб)", teacher: "Сівакова О.М. / Мазяр Р.І.", room: "35 / 47" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "НП з пром.електроніки і мікросхемотехніки (А) / НП з пром.електроніки і мікросхемотехніки (Б)", teacher: "Бабик З.В.", room: "МС" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "НП з пром.електроніки і мікросхемотехніки (А) / НП з пром.електроніки і мікросхемотехніки (Б)", teacher: "Бабик З.В.", room: "МС" }
        ],
        5: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Англійська мова", teacher: "Федина Н.Д.", room: "30а" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Історія державності та культури України", teacher: "Тарабан В.М.", room: "47" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Теор. основи електротехніки / Німецька мова", teacher: "Васильчишин І.І. / Барнак Н.І.", room: "35 / 36" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "Теор. основи електротехніки (лаб)", teacher: "Васильчишин І.І.", room: "35 / -" }
        ]
    },
    "21-AR": {
        1: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Фізична культура (Б)", teacher: "Щукін В.Е.", room: "С/з" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Історія України", teacher: "Тарабан В.М.", room: "43" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Комп.графіка та 3D моделювання / Комп'ютерні технології та програмування", teacher: "Сак М.А. / Овечкін О.Г.", room: "41 / 41" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "Комп.графіка та 3D моделювання (А) / Фізика (лаб)", teacher: "Сак М.А. / Кормило Г.П.", room: "34 / 33" }
        ],
        2: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "НП з монтажу ЕБА (А) / НП з монтажу ЕБА (Б)", teacher: "Бабик З.В.", room: "МС" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "НП з монтажу ЕБА (А) / Комп.технології (Б)", teacher: "Бабик З.В. / Овечкін О.Г.", room: "МС / 44" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "НП з монтажу ЕБА (Б) / Комп.технології (А)", teacher: "Бабик З.В. / Овечкін О.Г.", room: "МС / 44" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "Хімія (лекції) / Хімія (лаб. роботи)", teacher: "Косик Г.А.", room: "39" }
        ],
        3: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "ГКГ", teacher: "Гасько Л.З.", room: "47" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Вища математика", teacher: "Васіна Л.С.", room: "25" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Англійська мова", teacher: "Равчина Т.В.", room: "24" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "Історія державності та культури України", teacher: "Тарабан В.М.", room: "48" }
        ],
        4: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Математика", teacher: "Терновий В.М.", room: "43" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Фізика / Фізична культура", teacher: "Кормило Г.П. / Щукін В.Е.", room: "47 / С/з" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Українська мова", teacher: "Кошелевська О.С.", room: "42" },
            { time: "14:10 - 15:30", startTime: "14:10", endTime: "15:30", subject: "ГКГ (Б)", teacher: "Гасько Л.З.", room: "47" }
        ],
        5: [
            { time: "09:25 - 10:45", startTime: "09:25", endTime: "10:45", subject: "Вища математика / Комп.графіка та 3D моделювання", teacher: "Васіна Л.С. / Сак М.А.", room: "25 / 27" },
            { time: "10:55 - 12:15", startTime: "10:55", endTime: "12:15", subject: "Фізкультура / Німецька мова", teacher: "Щукін В.Е. / Барнак Н.І.", room: "С/з / 36" },
            { time: "12:40 - 14:00", startTime: "12:40", endTime: "14:00", subject: "Історія державності та культури України / Фізика", teacher: "Тарабан В.М. / Кормило Г.П.", room: "47 / 45" }
        ]
    }
};

// Встановлюємо значення по замовчуванню - 22 ПЗ
let currentGroup = "22-PZ";
const today = new Date();
let currentDay = today.getDay(); // getDay() повертає 0(Нд) - 6(Сб)
const realDay = currentDay; // Зберігаємо реальний день для підсвіток
let currentWeek = 1; // За замовчуванням 1 тиждень
let isShortTime = false; // Звичайний розклад за замовчуванням

// Мапа конвертації звичайного часу в скорочений (за фото користувача)
// Ми шукаємо по початку пари, щоб дізнатися, на який час її замінити
const shortTimeMap = {
    "09:25": { time: "09:25 - 10:25", startTime: "09:25", endTime: "10:25" }, // 1 пара
    "10:55": { time: "10:35 - 11:35", startTime: "10:35", endTime: "11:35" }, // 2 пара
    "12:40": { time: "11:45 - 12:45", startTime: "11:45", endTime: "12:45" }, // 3 пара
    "14:10": { time: "12:55 - 13:55", startTime: "12:55", endTime: "13:55" }, // 4 пара
    "15:40": { time: "14:05 - 15:05", startTime: "14:05", endTime: "15:05" }  // 5 пара (якщо є)
};

let currentSubgroup = "A"; // 'A', 'B'

// Зчитуємо тему з пам'яті браузера
let isDarkTheme = localStorage.getItem('theme') === 'dark';
if (isDarkTheme) document.body.setAttribute('data-theme', 'dark');

// Якщо субота або неділя - показуємо понеділок
if (currentDay === 0 || currentDay === 6) {
    currentDay = 1;
}

// Знаходимо всі потрібні елементи на сторінці
const groupSelect = document.getElementById("group-select");
const dayButtons = document.querySelectorAll(".day-btn");
const weekButtons = document.querySelectorAll(".week-btn");
const typeButtons = document.querySelectorAll(".type-btn");
const subgroupButtons = document.querySelectorAll(".subgroup-btn");
const scheduleBody = document.getElementById("schedule-body");
const scheduleTable = document.getElementById("schedule-table");
const noClassesDiv = document.getElementById("no-classes");
const themeToggle = document.getElementById("theme-toggle");
const clockElement = document.getElementById("live-clock");

// Додаємо крапочку над кнопкою, якщо це сьогодні
for (let btn of dayButtons) {
    if (parseInt(btn.getAttribute("data-day")) === realDay) {
        btn.classList.add("today");
        btn.title = "Сьогодні";
    }
}

// Встановлюємо правильну групу в select
groupSelect.value = "22-PZ";

// Функція для оновлення годинника
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    clockElement.textContent = `${hours}:${minutes}:${seconds}`;
}
setInterval(updateClock, 1000);
updateClock();

// Перевірка, чи зараз йде ця пара
function checkLessonStatus(startTimeStr, endTimeStr) {
    if (currentDay !== realDay) return "none";

    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const [startH, startM] = startTimeStr.split(':').map(Number);
    const startMins = startH * 60 + startM;

    const [endH, endM] = endTimeStr.split(':').map(Number);
    const endMins = endH * 60 + endM;

    if (currentMinutes >= startMins && currentMinutes < endMins) {
        return "active"; 
    } else if (currentMinutes < startMins) {
        return "waiting"; 
    } else {
        return "done"; 
    }
}

// Розумне розбиття пар на підгрупи та тижні
function getLessonDetailsForWeekAndSubgroup(lesson, weekNum, subgroup) {
    if (!lesson.subject) return { subject: "", teacher: "", room: "" };
    
    // Розділяємо на частини скісними рисками або дефісами 
    let sParts = lesson.subject.split(/\s+(?:\/|\-)\s+/);
    let tParts = (lesson.teacher || "").split(/\s+(?:\/|\-)\s+/);
    let rParts = (lesson.room || "").split(/\s+(?:\/|\-)\s+/);
    
    let activeIndices = [];
    let hasMarker = sParts.some(p => p.includes('(А') || p.includes('(Б') || p.includes('А групи') || p.includes('Б групи'));
    
    if (!hasMarker) {
        // Якщо немає міток підгруп, це просто 1 / 2 тиждень
        if (sParts.length === 1) {
            activeIndices.push(0);
        } else {
            activeIndices.push(weekNum === 1 ? 0 : 1);
        }
    } else {
        // Перебираємо всі предмети і дивимось, до якої групи та тижня вони належать
        for (let i = 0; i < sParts.length; i++) {
            let p = sParts[i];
            
            let appliesToA = false;
            let appliesToB = false;
            let appliesToWeek1 = false;
            let appliesToWeek2 = false;
            
            if (p.includes('(А/Б)')) {
                appliesToA = (weekNum === 1);
                appliesToB = (weekNum === 2);
                appliesToWeek1 = true;
                appliesToWeek2 = true;
            } else if (p.includes('(Б/А)')) {
                appliesToA = (weekNum === 2);
                appliesToB = (weekNum === 1);
                appliesToWeek1 = true;
                appliesToWeek2 = true;
            } else if (p.includes('(А)')) {
                appliesToA = true;
                let aPartsCount = sParts.filter(x => x.includes('(А)') && !x.includes('(А/Б)') && !x.includes('(Б/А)')).length;
                if (aPartsCount > 1) {
                    let order = sParts.filter(x => x.includes('(А)') && !x.includes('(А/Б)') && !x.includes('(Б/А)')).indexOf(p);
                    if (order === 0) appliesToWeek1 = true;
                    if (order === 1) appliesToWeek2 = true;
                } else {
                    appliesToWeek1 = true;
                    appliesToWeek2 = true;
                }
            } else if (p.includes('(Б)') || p.includes('(Б )')) {
                appliesToB = true;
                let bPartsCount = sParts.filter(x => (x.includes('(Б)') || x.includes('(Б )')) && !x.includes('(А/Б)') && !x.includes('(Б/А)')).length;
                if (bPartsCount > 1) {
                    let order = sParts.filter(x => (x.includes('(Б)') || x.includes('(Б )')) && !x.includes('(А/Б)') && !x.includes('(Б/А)')).indexOf(p);
                    if (order === 0) appliesToWeek1 = true;
                    if (order === 1) appliesToWeek2 = true;
                } else {
                    appliesToWeek1 = true;
                    appliesToWeek2 = true;
                }
            } else {
                appliesToA = true;
                appliesToB = true;
                let unmarkedParts = sParts.filter(x => !x.includes('(А') && !x.includes('(Б'));
                if (unmarkedParts.length > 1) {
                    let order = unmarkedParts.indexOf(p);
                    if (order === 0) appliesToWeek1 = true;
                    if (order === 1) appliesToWeek2 = true;
                } else {
                    appliesToWeek1 = true;
                    appliesToWeek2 = true;
                }
            }
            
            let isActive = false;
            let weekMatch = (weekNum === 1 && appliesToWeek1) || (weekNum === 2 && appliesToWeek2);
            
            if (subgroup === 'all') {
                if (weekMatch) isActive = true;
            } else if (subgroup === 'A') {
                if (weekMatch && appliesToA) isActive = true;
            } else if (subgroup === 'B') {
                if (weekMatch && appliesToB) isActive = true;
            }
            
            if (isActive) {
                activeIndices.push(i);
            }
        }
    }
    
    // Формуємо фінальні текстові значення
    let finalSubject = [];
    let finalTeacher = [];
    let finalRoom = [];
    
    if (activeIndices.length === 0) return { subject: "", teacher: "", room: "" };
    
    for (let idx of activeIndices) {
        let cleanSubj = sParts[idx];
        if (subgroup !== 'all') cleanSubj = cleanSubj.replace(/\(А\/Б\)|\(Б\/А\)|\(А\)|\(Б\)|\(Б \)/g, '').trim();
        finalSubject.push(cleanSubj);
        
        let t;
        if (tParts.length === sParts.length) t = tParts[idx];
        else if (tParts.length === 2 && sParts.length === 3) t = (idx === 0 || idx === 1) ? tParts[0] : tParts[1];
        else t = tParts[idx] || tParts[tParts.length-1];
        
        if (t !== undefined && subgroup !== 'all') t = t.replace(/\(А\/Б\)|\(Б\/А\)|\(А\)|\(Б\)|\(Б \)/g, '').trim();
        finalTeacher.push(t || "");
        
        let r;
        if (rParts.length === sParts.length) r = rParts[idx];
        else if (rParts.length === 2 && sParts.length === 3) r = (idx === 0 || idx === 1) ? rParts[0] : rParts[1];
        else r = rParts[idx] || rParts[rParts.length-1];
        
        if (r !== undefined && subgroup !== 'all') r = r.replace(/\(А\/Б\)|\(Б\/А\)|\(А\)|\(Б\)|\(Б \)/g, '').trim();
        finalRoom.push(r || "");
    }
    
    return {
        subject: finalSubject.join(" / "),
        teacher: finalTeacher.join(" / "),
        room: finalRoom.join(" / ")
    };
}

// Отримання правильного часу в залежності від режиму (звичайний/скорочений)
function getLessonTiming(lesson) {
    if (!isShortTime) {
        return { time: lesson.time, startTime: lesson.startTime, endTime: lesson.endTime };
    }
    const shortTiming = shortTimeMap[lesson.startTime];
    if (shortTiming) {
        return shortTiming;
    }
    return { time: lesson.time, startTime: lesson.startTime, endTime: lesson.endTime };
}

// Головна функція яка відмальовує таблицю
function updateSchedule() {
    scheduleBody.innerHTML = "";
    
    const groupSchedule = scheduleData[currentGroup];
    const dayClasses = groupSchedule[currentDay];

    if (dayClasses === undefined || dayClasses.length === 0) {
        scheduleTable.classList.add("hidden");
        noClassesDiv.style.animation = 'none';
        noClassesDiv.offsetHeight; 
        noClassesDiv.style.animation = null; 
        noClassesDiv.classList.remove("hidden");
    } else {
        scheduleTable.classList.remove("hidden");
        noClassesDiv.classList.add("hidden");

        let hasClassesThisWeek = false;

        for (let i = 0; i < dayClasses.length; i++) {
            const lesson = dayClasses[i];
            
            // Витягуємо інформацію для обраного тижня ТА підгрупи
            const details = getLessonDetailsForWeekAndSubgroup(lesson, currentWeek, currentSubgroup);
            
            // Пропускаємо, якщо пари немає для цієї підгрупи на цьому тижні
            if (!details.subject || details.subject.trim() === "-" || details.subject.trim() === "") continue;
            
            hasClassesThisWeek = true;
            const row = document.createElement("tr");
            
            const timing = getLessonTiming(lesson);
            
            let statusBadge = "";
            let rowClass = "";
            
            if (currentDay === realDay) {
                const status = checkLessonStatus(timing.startTime, timing.endTime);
                if (status === "active") {
                    statusBadge = '<span class="status-badge status-active">Зараз йде</span>';
                    rowClass = 'class="current-lesson" title="Поточна пара"';
                } else if (status === "waiting") {
                    statusBadge = '<span class="status-badge status-waiting">Очікується</span>';
                } else if (status === "done") {
                    statusBadge = '<span class="status-badge status-done">Завершено</span>';
                }
            } else if (currentDay > realDay) {
                statusBadge = '<span class="status-badge status-waiting">Очікується</span>';
            } else {
                statusBadge = '<span class="status-badge status-done">Завершено</span>';
            }
            
            // Визначаємо абсолютний номер пари за її початковим часом
            const lessonNumbers = { "09:25": 1, "10:55": 2, "12:40": 3, "14:10": 4, "15:40": 5 };
            const lessonNum = lessonNumbers[lesson.startTime] || "-";
            
            row.innerHTML = `
                <td class="num-cell">${lessonNum}</td>
                <td class="time-cell">${timing.time}</td>
                <td>${details.subject}</td>
                <td>${details.teacher}</td>
                <td>${details.room}</td>
                <td>${statusBadge}</td>
            `;
            
            if (rowClass !== "") {
                row.classList.add("current-lesson");
                row.title = "Поточна пара";
            }
            
            scheduleBody.appendChild(row);
        }
        
        if (!hasClassesThisWeek) {
            scheduleTable.classList.add("hidden");
            noClassesDiv.classList.remove("hidden");
        }
    }

    // Підсвітка кнопок
    for (let i = 0; i < dayButtons.length; i++) {
        const btn = dayButtons[i];
        if (parseInt(btn.getAttribute("data-day")) === currentDay) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    }
    
    for (let i = 0; i < weekButtons.length; i++) {
        const btn = weekButtons[i];
        if (parseInt(btn.getAttribute("data-week")) === currentWeek) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    }

    for (let i = 0; i < typeButtons.length; i++) {
        const btn = typeButtons[i];
        const btnType = btn.getAttribute("data-type");
        if ((btnType === "short" && isShortTime) || (btnType === "normal" && !isShortTime)) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    }
    
    for (let i = 0; i < subgroupButtons.length; i++) {
        const btn = subgroupButtons[i];
        if (btn.getAttribute("data-subgroup") === currentSubgroup) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    }
}

// Оновлюємо таблицю кожну хвилину
setInterval(function() {
    if (currentDay === realDay) updateSchedule();
}, 60000);

// Додаємо слухачів подій на всі кнопки
groupSelect.addEventListener("change", function(event) {
    currentGroup = event.target.value;
    updateSchedule(); 
});

for (let i = 0; i < dayButtons.length; i++) {
    dayButtons[i].addEventListener("click", function(event) {
        currentDay = parseInt(event.target.getAttribute("data-day"));
        updateSchedule(); 
    });
}

for (let i = 0; i < weekButtons.length; i++) {
    weekButtons[i].addEventListener("click", function(event) {
        currentWeek = parseInt(event.target.getAttribute("data-week"));
        updateSchedule(); 
    });
}

// Клік по кнопках режиму (звичайні / скорочені)
for (let i = 0; i < typeButtons.length; i++) {
    typeButtons[i].addEventListener("click", function(event) {
        isShortTime = event.target.getAttribute("data-type") === "short";
        updateSchedule(); 
    });
}

// Клік по кнопках підгруп (Всі / А / Б)
for (let i = 0; i < subgroupButtons.length; i++) {
    subgroupButtons[i].addEventListener("click", function(event) {
        currentSubgroup = event.target.getAttribute("data-subgroup");
        updateSchedule(); 
    });
}

// Тема оформлення
themeToggle.addEventListener("click", function() {
    isDarkTheme = !isDarkTheme;
    if (isDarkTheme) {
        document.body.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.removeAttribute('data-theme');
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
});

if (isDarkTheme) themeToggle.textContent = '☀️';

// Запуск при завантаженні сторінки
updateSchedule();
