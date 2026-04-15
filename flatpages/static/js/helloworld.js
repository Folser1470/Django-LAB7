var groupmates = [
    {
        "name": "Александр",
        "surname": "Иванов",
        "group": "БВТ2302",
        "marks": [4, 3, 5]
    },
    {
        "name": "Иван",
        "surname": "Петров",
        "group": "БСТ2302",
        "marks": [4, 4, 4]
    },
    {
        "name": "Кирилл",
        "surname": "Смирнов",
        "group": "БАП2301",
        "marks": [5, 5, 5]
    },
     {
        "name": "Михаил",
        "surname": "Иванов",
        "group": "БВТ2302",
        "marks": [3, 3, 3]
    },
     {
        "name": "Юрий",
        "surname": "Иванов",
        "group": "БВТ2302",
        "marks": [4, 3, 3]
    },
];

// форматирование строки
var rpad = function(str, length) {
    str = str.toString();
    while (str.length < length)
        str = str + ' ';
    return str;
};

// таблица студенты в консоль
var printStudents = function(students){
    console.log(
        rpad("Имя", 15),
        rpad("Фамилия", 15),
        rpad("Группа", 8),
        rpad("Оценки", 20)
    );
    for (var i = 0; i < students.length; i++){
        console.log(
            rpad(students[i]['name'], 15),
            rpad(students[i]['surname'], 15),
            rpad(students[i]['group'], 8),
            rpad(students[i]['marks'].join(', '), 20)
        );
    }
};

// фильтрация по группе
var filterByGroup = function() {
    var targetGroup = prompt("Введите название группы для фильтрации:");
    if (!targetGroup) return;
    var filtered = groupmates.filter(function(student) {
        return student.group.toLowerCase() === targetGroup.toLowerCase();
    });
    if (filtered.length === 0) {
        console.log("Студенты в группе " + targetGroup + " не найдены");
    } else {
        console.log("Найдено студентов: " + filtered.length);
        printStudents(filtered);
    }
};

// фильтрация по среднему баллу
var filterByAverageMark = function() {
    var minAverage = parseFloat(prompt("Введите минимальный средний балл:"));
    if (isNaN(minAverage)) return;
    var filtered = groupmates.filter(function(student) {
        var sum = 0;
        for (var i = 0; i < student.marks.length; i++) {
            sum += student.marks[i];
        }
        var avg = sum / student.marks.length;
        return avg >= minAverage;
    });
    if (filtered.length === 0) {
        console.log("Студенты со средним баллом >= " + minAverage + " не найдены");
    } else {
        console.log("Найдено студентов: " + filtered.length);
        printStudents(filtered);
    }
};

printStudents(groupmates);