console.log('ahoiisddddskkkkksi', Date.now())

document.body.style.filter = "invert(1)" // hue-rotate(180deg)"

console.log(getComputedStyle(document.body).backgroundColor)

// document.body.style
// Array.from(document.body.querySelectorAll('*')).forEach(i => {
//   console.log('item', i)
//   document.body.style.filter = "invert(1) hue-rotate(180deg)"
//   if (i.style.backgroundColor) {
//     i.style.filter = "invert(1) hue-rotate(180deg)"
//   }
// })