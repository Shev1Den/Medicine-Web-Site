
let isMobile = {
	Android: function() {return navigator.userAgent.match(/Android/i);},
	BlackBerry: function() {return navigator.userAgent.match(/BlackBerry/i);},
	iOS: function() {return navigator.userAgent.match(/iPhone|iPad|iPod/i);},
	Opera: function() {return navigator.userAgent.match(/Opera Mini/i);},
	Windows: function() {return navigator.userAgent.match(/IEMobile/i);},
	any: function() {return (isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows());}
};

const body = document.querySelector('body')

if (isMobile.any()) {
    body.classList.add('touch');
    let arrow = document.querySelectorAll('.arrow');
    for (i = 0; i < arrow.length; i++) {
        let thisLink = arrow[i].previousElementSibling
        let subMenu = arrow[i].nextElementSibling;
        let thisArrow = arrow[i];
        
        thisLink.classList.add('parent');
        arrow[i].addEventListener('click', function () {
            subMenu.classList.toggle('open');
			thisArrow.classList.toggle('active');
        });
    }
}
else {
    body.classList.add('mouse')
};


function menuBurger() {
    if (body.offsetWidth <= 1450) {
        const sidebarRight = document.querySelectorAll('.sidebar-right');
        const menu = document.querySelectorAll('.navigation__list');
        menu.forEach(item => item.remove());

        const menuBar = document.querySelector('.navigation__bar')
        menuBar.insertAdjacentHTML(
            'afterbegin',
            ' <div class="burger__block burger"><span class="line"></span><span class="line"></span><span class="line"></span></div>'
        )

        const burger = document.querySelector('.burger');
        const burgerLine = document.querySelectorAll('.line');

        burger.addEventListener('click', function () {

            // Animation 
            burger.classList.toggle('active__burger')
            burgerLine[0].classList.toggle('first-line__reverse')
            burgerLine[1].classList.toggle('two-line__reverse')
            burgerLine[2].classList.toggle('three-line__reverse')

            // Content
            const menuBurger = document.querySelector('.menu-burger')
            menuBurger.classList.toggle('open')
         
            function calculationPadding() {
                const menuItem = document.querySelectorAll('.menu__item')
                const menuLink = document.querySelectorAll('.menu__link')
                const subMenu = document.querySelectorAll('.sub-menu-burger__list')
                console.log(menuLink[1].offsetWidth)
                
                for (let i = 0; i < menuItem.length; i++) {
                    let width = menuLink[i].offsetWidth
                    subMenu[i].style.left = `${width + 25}px`
                    menuItem[i].style.paddingRight = '24%';
                }
                console.log(typeof menuItem);
            }
            console.log(calculationPadding());
        });

 }
}

menuBurger()

const buttonFavours = document.querySelectorAll('.favours__button')
const sectionFavours = document.querySelector('.section__prices')

for (let i = 0; i < buttonFavours.length; i++) {

    buttonFavours[i].addEventListener('mousedown', () => {
    
            buttonFavours[i].style.height = '58px';
    })
    
    buttonFavours[i].addEventListener('mouseup', () => {
        buttonFavours[i].style.height = '52px';
        sectionFavours.scrollIntoView({behavior: 'smooth'})
    })
}



function isActive(val) {
    return !val
}

let actv = false

function socialListRefer() {

    const socialList = document.querySelectorAll('.social__list')
    if (body.offsetWidth >= 610) {
        socialList[0].addEventListener('click', () => {
            console.log(isActive(actv))
            actv = isActive(actv)
            for (let i = 0; i < socialList.length; i++) {
                if (isActive) {
                    switch (i) {
                        case 1: socialList[i].style.left = '50%'; break
                        case 2: socialList[i].style.left = '40%'; break
                        case 3: socialList[i].style.left = '30%'; break
                        case 4: socialList[i].style.left = '20%'; break
                    }
                }
                if (actv == false) {
                    switch (i) {
                        case 1: socialList[i].style.left = '60%'; break
                        case 2: socialList[i].style.left = '60%'; break
                        case 3: socialList[i].style.left = '60%'; break
                        case 4: socialList[i].style.left = '60%'; break
                    }
                }
                
            }
        })
    }

    if (body.offsetWidth < 610) {
        socialList[0].addEventListener('click', () => {
            actv = isActive(actv)
            for (let i = 0; i < socialList.length; i++) {
                if (isActive) {
                    switch (i) {
                        case 1: socialList[i].style.bottom = '100px'; break
                        case 2: socialList[i].style.bottom = '170px'; break
                        case 3: socialList[i].style.bottom = '240px'; break
                        case 4: socialList[i].style.bottom = '310px'; break
                    }
                }
                if (actv == false) {
                    switch (i) {
                        case 1: socialList[i].style.bottom = '20px'; break
                        case 2: socialList[i].style.bottom = '20px'; break
                        case 3: socialList[i].style.bottom = '20px'; break
                        case 4: socialList[i].style.bottom = '20px'; break
                    }
                }
                
            }
        })
    }
    

    for (let i = 0; i < socialList.length; i++) {
        switch (i) {
            case 1: socialList[i].onclick = function () {
                window.open('https://www.uefa.com/uefachampionsleague/', '_blank')
            }; break
            case 2: socialList[i].onclick = function () {
                window.open('https://www.instagram.com/', '_blank')
            }; break
            case 3: socialList[i].onclick = function () {
                window.open('https://www.instagram.com/', '_blank')
            }; break
            case 4: socialList[i].onclick = function () {
                window.open('https://www.instagram.com/', '_blank')
            }; break
        }
      
    }
}

socialListRefer()

    function clickCard() {
        let cards = document.querySelectorAll('.block__item')
        for (let i = 0; i < cards.length; i++) {
            cards[i].addEventListener('click', () => {
                window.open('https://uk.wikipedia.org/wiki/Facebook', '_blank')
            })
        }
}

clickCard()





const firstPart = document.querySelector('.first__price__part')
const firstContent = firstPart.querySelectorAll('.block__price__content')
const secondPart = document.querySelector('.second__price__part')
const secondContent = secondPart.querySelectorAll('.block__price__content')

    for (let i = 0; i < firstContent.length; i++) {
        if (i > 7) {
            firstContent[i].style.display = 'none'
            secondContent[i].style.display = 'none'
        }
    }

const priceButton = document.querySelector('.prices__button')

    priceButton.addEventListener('mouseup', () => {

        priceButton.style.height = '52px';
        actv = isActive(actv)


        if (actv == true) {
            for (let i = 0; i < firstContent.length; i++) {
            firstContent[i].style.display = 'flex'
            secondContent[i].style.display = 'flex'
            }
        priceButton.innerText = 'Приховати'
        }
            
        if (actv == false) {
            for (let i = 0; i < firstContent.length; i++) {
                if (i > 7) {
                firstContent[i].style.display = 'none'
                secondContent[i].style.display = 'none'
                }
            }
        priceButton.innerText = 'Всі послуги'
            }
           
        
    })

    priceButton.addEventListener('mousedown', () => {
        priceButton.style.height = '58px';
    })




function photoAndVideo() {
    let sectionReports = document.querySelector('.section__photo_video-reports')
    let containerStrip = document.querySelector('.strip__container')
    let choosePoint = document.querySelectorAll('.report__text__container')
    let changeText = document.querySelectorAll('.change__text')
    let cards = document.querySelectorAll('.reports__block__item')
    let textCards = document.querySelectorAll('.report__text')
    let reportImage = document.querySelectorAll('.reports__image') 
    let reportVideo = document.querySelectorAll('.reports__video')
    let containerButtons = document.querySelectorAll('.scale__button__block')
    let scaleButton = document.querySelectorAll('.scale__button')
    let videoIcon = document.querySelectorAll('.video__icon')
    let reportButton = document.querySelector('.reports__button')
    
    function chooseContent() {

        choosePoint[0].addEventListener('click', () => {
            changeText[0].style.borderBottom = '2px red solid'
            changeText[1].style.borderBottom = 'none'
            changeText[2].style.borderBottom = 'none'
            for (let i = 0; i < cards.length; i++) {
                cards[i].style.display = 'block'
            }
            containerStrip.style.height = `${sectionReports.offsetHeight}px`
        })

        choosePoint[1].addEventListener('click', () => {
            changeText[0].style.borderBottom = 'none'
            changeText[1].style.borderBottom = '2px red solid'
            changeText[2].style.borderBottom = 'none'
            for (let i = 0; i < cards.length; i++) {
                if (cards[i].classList.contains('item__video')){
                    cards[i].style.display = 'none'
                }
                else {cards[i].style.display = 'block'}
            }
            containerStrip.style.height = `${sectionReports.offsetHeight}px`
        })

         choosePoint[2].addEventListener('click', () => {
            changeText[0].style.borderBottom = 'none'
            changeText[1].style.borderBottom = 'none'
            changeText[2].style.borderBottom = '2px red solid'
             for (let i = 0; i < cards.length; i++) {
                if (!cards[i].classList.contains('item__video')){
                    cards[i].style.display = 'none'
                 }
                 else {cards[i].style.display = 'block'}
             }
             containerStrip.style.height = `${sectionReports.offsetHeight}px`
        })
    }
    chooseContent()

    

    let checkImage = 0
    let checkVideo = -1
    for (let i = 0; i < cards.length; i++) {
        if (cards[i].classList.contains("item__video")) {
            
             checkImage += 1
             checkVideo += 1
             let iterVideo = (i - i) + checkVideo
               cards[i].addEventListener('mouseover', () => {
                   reportVideo[iterVideo].style.opacity = '100%'
                   reportVideo[iterVideo].setAttribute('controls', '') 
                   textCards[i].style.display = 'none'
                   videoIcon[iterVideo].style.display = 'none'
               })
            
                cards[i].addEventListener('mouseout', () => {
                    reportVideo[iterVideo].style.opacity = '60%'
                    reportVideo[iterVideo].removeAttribute('controls', '') 
                    textCards[i].style.display = 'inline'
                    videoIcon[iterVideo].style.display = 'block'
                })
            }
        
        let iter = i - checkImage
        containerButtons[i].addEventListener('click', () => {
            actv = isActive(actv)

            if (actv == true) {
                cards[i].classList.add('reports__block__item-open')
                scaleButton[i].classList.add('scale__button-open')
                scaleButton[i].innerText = 'Зменшити'
                reportImage[iter].style.opacity = '100%'
                containerButtons[i].style.top = '70px'
                containerButtons[i].style.left = '91.5px'
                scaleButton[i].style.fontSize = '9px'
            }
            if (actv !== true) {
                cards[i].classList.remove('reports__block__item-open')
                scaleButton[i].classList.remove('scale__button-open')
                scaleButton[i].innerText = 'Збільшити'
                reportImage[iter].style.opacity = '100%'
                containerButtons[i].style.top = '60px'
                containerButtons[i].style.left = '66.5px'
                scaleButton[i].style.fontSize = '14px'
            }
         
        })

        if (!cards[i].classList.contains("item__video")) {
            cards[i].addEventListener('mouseover', () => {
            textCards[i].style.display = 'none'
            reportImage[iter].style.opacity = '100%'
            containerButtons[i].style.display = 'block'
        })

        cards[i].addEventListener('mouseout', () => {
            textCards[i].style.display = 'inline'
            if (cards[i].classList.contains('reports__block__item-open')) {
                 reportImage[iter].style.opacity = '100%'
            } 
            else reportImage[iter].style.opacity = '60%'
                containerButtons[i].style.display = 'none'
        })
        }
    }
    
    

    for (let i = 0; i < cards.length; i++) {
        if(i > 11) cards[i].style.display = 'none'
    }

    
    reportButton.addEventListener('click', () => {
         actv = isActive(actv)
        for (let i = 0; i < cards.length; i++) {
        if (actv) {
            if (i > 11) {
                cards[i].style.display = 'block'
                containerStrip.style.height = `${sectionReports.offsetHeight}px`
            }
            reportButton.innerText = 'Приховати'
            }
            if (!actv) {
                if (i > 11) {
                    cards[i].style.display = 'none'
                    containerStrip.style.height = `${sectionReports.offsetHeight}px`
                }
                reportButton.innerText = 'Показати все'
        }
        
    }
    })
   
    containerStrip.style.height = `${sectionReports.offsetHeight}px`
    
}

photoAndVideo()


function news() {
    let newsItem = document.querySelectorAll('.news__block__item')
    let newsButton = document.querySelector('.news__button__block')
    let newsButtonItem = document.querySelector('.news__button')
    
    for (let i = 0; i < newsItem.length; i++) {
         if (i > 3) {
                    newsItem[i].style.display = 'none' 
        }
        
        
    }
    newsButton.addEventListener('click', () => {
        actv = isActive(actv)
        for (let i = 0; i < newsItem.length; i++) {
            
            if (actv) {
                if (i > 3) {
                    newsItem[i].style.display = 'block' 
                }
                newsButtonItem.innerText = 'Приховати'
            }
            if (!actv) {
                if (i > 3) {
                    newsItem[i].style.display = 'none' 
                }
                newsButtonItem.innerText = 'Всі новини'
            }
        }
        })
    
    
}

news()

function questions() {

    let iconBlock = document.querySelectorAll('.question__icon__block')
    let icon = document.querySelectorAll('.question__icon')
    let answerBlocks = document.querySelectorAll('.answer__block__item')

    iconBlock[0].classList.add('question__icon__block-open')
    answerBlocks[0].classList.add('answer__block__item-open')
    
    console.log(iconBlock.length)

    for (let i = 0; i < iconBlock.length; i++) {

        iconBlock[i].addEventListener('click', () => {

            if (iconBlock[i].classList.contains('question__icon__block-open')) {
                    iconBlock[i].classList.remove('question__icon__block-open')
                    answerBlocks[i].classList.remove('answer__block__item-open')
            }
            
            else {
                iconBlock[i].classList.add('question__icon__block-open')
                answerBlocks[i].classList.add('answer__block__item-open')
                
                for (let x = 0; x < iconBlock.length; x++) {
                if (x !== i) {
                        iconBlock[x].classList.remove('question__icon__block-open')
                        answerBlocks[x].classList.remove('answer__block__item-open')
                }
            }
            }
            
                
                
            }, )
    }
}

questions()
const iconBlocks = document.querySelectorAll('.recommandation__block__icon');


function recommandation() {
    for (let i = 0; i < iconBlocks.length; i++) {
        iconBlocks[i].addEventListener('click', () => {
            switch (i) {
            case 0: window.open('https://uk.wikipedia.org/wiki/Facebook', '_blank')
            case 1: window.open('https://uk.wikipedia.org/wiki/Facebook', '_blank')
            case 2: window.open('https://uk.wikipedia.org/wiki/Facebook', '_blank')
            case 3: window.open('https://uk.wikipedia.org/wiki/Facebook', '_blank')
            case 4: window.open('https://uk.wikipedia.org/wiki/Facebook', '_blank')
        }
            })
       
}
}

recommandation()

function footer() {
    let upButton = document.querySelector('.footer__up__block')
    upButton.addEventListener('click', () => { return document.querySelector('.section__main').scrollIntoView({ behavior: "smooth" }) })
    let referenceItems = document.querySelectorAll('.reference__block__item')
    let mapSite = document.querySelectorAll('.map-site__text')
    for (let i = 0; i < mapSite.length; i++) {

        switch (i) {
            case 0: mapSite[i].addEventListener('click', () => { return document.querySelector('.section__main').scrollIntoView({ behavior: "smooth" }) }); break
            case 1: mapSite[i].addEventListener('click', () => { return document.querySelector('.section__favours').scrollIntoView({ behavior: "smooth" }) }); break
            case 2: mapSite[i].addEventListener('click', () => { return document.querySelector('.section__photo_video-reports').scrollIntoView({ behavior: "smooth" }) }); break
            case 3: mapSite[i].addEventListener('click', () => { return document.querySelector('.section__staff').scrollIntoView({ behavior: "smooth" }) }); break
            case 4: mapSite[i].addEventListener('click', () => { return document.querySelector('.section__contacts').scrollIntoView({ behavior: "smooth" }) }); break
        }

        switch (i) {
            case 0: referenceItems[i].addEventListener('click', () => { window.open('https://uk.wikipedia.org/wiki/Facebook', '_blank') })
            case 1: referenceItems[i].addEventListener('click', () => { window.open('https://www.google.com.ua/?hl=uk', '_blank') })
            case 2: referenceItems[i].addEventListener('click', () => { window.open('https://uk.wikipedia.org/wiki/Facebook', '_blank') })
            case 3: referenceItems[i].addEventListener('click', () => {window.open('https://www.google.com.ua/?hl=uk', '_blank')})
        }
    }
}

footer()