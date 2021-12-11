<!-- 
    var mX, mY,
        $body = document.body,
        $elem  = document.querySelector('#element');

    const distance = ({pageX, pageY}) => {
        return Math.floor(Math.sqrt(Math.pow(mouseX - (elem.offset().left+(elem.width()/2)), 2) + Math.pow(mouseY - (elem.offset().top+(elem.height()/2)), 2)));
    }
    const updateBg = (val) => $body.style.backgroundColor = `rgba(0, 0, 0, ${1})`

    document.body.addEventListener('mousemove', ((pageX, pageY) => {  
        mX = pageX;
        mY = pageY;
        d = distance($elem, mX, mY);
        document.querySelector('#dis').innerHTML = distance;         
    })); -->

