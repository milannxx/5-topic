//Створіть змінну, що симулює вибір варіанта зі списку. Виводьте повідомлення залежно від обраного варіанта: "Кава", "Чай" або "Сік". Використайте switch
const drink = 'Сік'
switch (drink) {
    case 'Кава':
        console.log('Ви обрали Каву')
        break
    case 'Чай':
        console.log('Ви обрали Чай')
        break
    case 'Сік':
        console.log('Ви обрали Сік')
        break
    default:
        console.log('Ви нічого не обрали')
}

//Створіть змінну для зберігання введеного рядка, який може бути днем тижня. Якщо це робочий день — виведіть повідомлення про робочий день, якщо вихідний — про вихідний.
const day = prompt('Напишіть день тижня')
switch (day) {
    case 'Понеділок':
    case 'Вівторок':
    case 'Середа':
    case 'Четвер':
    case 'П´ятниця':
        console.log('Ви обрали робочий день')
        break
    case 'Субота':
    case 'Неділя':
        console.log('Ви обрали віхидний')
        break
    default:
        console.log('Ви нічого не написали😡')
}

//Створіть змінну для зберігання номера місяця. За номером місяця визначайте пору року і виводьте відповідне повідомлення.
const month = 8
switch (month) {
    case 12:
    case 1:
    case 2:
        console.log('Ви обрали зиму')
        break
    case 3:
    case 4:
    case 5:
        console.log('Ви обрали весну')
        break
    case 6:
    case 7:
    case 8:
        console.log('Ви обрали літо')
        break
    case 9:
    case 10:
    case 11:
        console.log('Ви обрали осінь')
        break
    default:
        console.log('Ви нічого не обрали')
}

//Створіть змінну для зберігання назви кольору. Виводьте повідомлення відповідно до вибраного кольору: якщо "червоний" — "стоп", "зелений" — "йти", "жовтий" — "чекати".
const color = 'Жовтий'
switch (color) {
    case 'Червоний':
        console.log('Стій')
        break
    case 'Зелений':
        console.log('Йди')
        break
    case 'Жовтий':
        console.log('Чекай')
        break
    default:
        console.log('Ви нічого не обрали!')
}

//Створіть змінні для зберігання двох чисел та оператора (як у списку select). Виконайте відповідну операцію та виведіть результат. У випадку ділення на нуль — виведіть попередження.
const numFirst = 6
const numSecond = 0
const operator = '/'
switch (operator) {
    case '+':
        console.log(numFirst + numSecond)
        break
    case '-':
        console.log(numFirst - numSecond)
        break
    case '*':
        console.log(numFirst * numSecond)
        break
    case '/':
        console.log(numSecond === 0 ? 'На нуль ділити неможно!!' : numFirst / numSecond)
        break
    default:
        console.log('Ви вписали неможливу дію')
}