// var theDark = document.querySelector('#the-dark') ?? document.createElement('link');
// theDark.setAttribute('rel', 'stylesheet');
// theDark.id = 'the-dark';
// theDark.href='{-URL-}';
// if (!document.body.contains(theDark)) document.body.appendChild(theDark);
// document.body.classList.toggle("dark");

// const script = document.createElement('script');
// script.src = '{-URL-}';
// document.body.appendChild(script);

console.log('so')
fetch("/darksound-cloudmode.js")
  .then(r => r.text())
  .then(darkness => {
    console.log('dark', darkness)
    eval(darkness)
    console.log('bla')
    // darkness = darkness.replaceAll('{-URL-}', darkStyle)
    // document.getElementById('link').href = surroundIn(darkness);
  })