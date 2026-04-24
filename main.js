var str = 'stroka'
console.log(str);

var a = 36
console.log(a);

var b = 11

var und 
console.log(und);

console.log(a < b);

console.log(a > b);

console.log(a * str);

var a = Number(prompt('Введите сумму покупки'))
var b = 0
if (isNaN(a) || a <= 0) {
    console.log('Введите корректную сумму')
} else {
    if (a < 100) {
        b = 0
    } else if (a >= 100 && a < 500 ) {
        b = 5
    } else if (a >= 500 && a < 1000 ) {
        b = 10
    } else {
        b = 15
    }
}  

var discount = a * (b / 100)
var final = a - discount
var finalDiscount = final.toFixed(2)
var Fixed = a.toFixed(2)
console.log("Результаты расчета скидки")
console.log("Исходная сумма: $" + Fixed);
console.log("Размер скидки: " + b +"%");
console.log("Итоговая сумма к оплате: $" + finalDiscount);

