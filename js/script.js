const board = document.querySelector('.board')
const scoreElement = document.querySelector('.score')
const newGameBtn = document.querySelector('.new-game')
const time = document.querySelector('.time')
const changeLevel = document.querySelector('.change-level')


let seconds = 0
let interval

function startTimer(){
    interval = setInterval(()=>{
        seconds++

        let hours = Math.floor(seconds/3600)
        let minutes = Math.floor((seconds%3600)/60)
        let sec = seconds%60

        time.textContent = 
                `${String(hours).padStart(2, '0')}:` +
                `${String(minutes).padStart(2, '0')}:` + 
                `${String(sec).padStart(2, '0')}`

    }, 1000)
}

startTimer()

const images = [
    'img-1.jpg', 'img-2.jpg', 'img-3.jpg', 'img-4.jpg', 'img-5.jpg',
    'img-6.jpg', 'img-7.jpg', 'img-8.jpg', 'img-9.jpg', 'img-10.jpg',
    'img-11.jpg', 'img-12.jpg', 'img-13.jpg', 'img-14.jpg', 'img-15.jpg',
    'img-16.jpg', 'img-17.jpg', 'img-18.jpg', 'img-19.jpg', 'img-20.jpg',
    'img-21.jpg', 'img-22.jpg', 'img-23.jpg', 'img-24.jpg', 'img-25.jpg',
    'img-26.jpg', 'img-27.jpg', 'img-28.jpg', 'img-29.jpg', 'img-30.jpg']

    function  getCards(){
        let count = changeLevel.value === 'easy' ? 15 : 30
        let selectedImages = images.slice(0, count)
        cards = selectedImages.concat(selectedImages)
        cards.sort(()=> Math.random()-0.5)

    }

let firstCard = null
let secondCard = null
 
let lockBoard = false

let score = 0

function createBoard(){
    board.innerHTML = ''

    cards.forEach(function(image){
        const card = document.createElement('div')
        card.classList.add('card')
        card.innerHTML = `
    <div class="card-inner">
	    <div class="card-front"></div>
	    <div class="card-back">
		    <img src="./cards/${image}" alt="./img/${image}">
	    </div>
    </div>`
        card.dataset.name=image

        card.addEventListener('click', function(){
            flipCard(card)
        })
        board.append(card)
    })

}

function flipCard(card){
    if(lockBoard || card.classList.contains('open') || 
       card.classList.contains('matched')){
           return
       }
    card.classList.add('open')
    if(firstCard  === null){
        firstCard = card
    } else{
        secondCard = card
        checkCards()
    }
}

function checkCards(){
    lockBoard = true

    if(firstCard.dataset.name === secondCard.dataset.name){
        firstCard.classList.add('matched')
        secondCard.classList.add('matched')

        score++
        scoreElement.innerHTML = score
        resetCards()
    }else{
        setTimeout(function(){
            firstCard.classList.remove('open')
            secondCard.classList.remove('open')

            resetCards()
        }, 1000)
    }
}

function resetCards(){
    firstCard = null
    secondCard = null
    lockBoard = false 

}

function newGame(){
    score = 0
    firstCard = null
    secondCard = null
    lockBoard = false
    scoreElement.innerHTML = 0

    getCards()
    createBoard()
}

changeLevel.addEventListener('change', function(){
    newGame()
    clearInterval(interval)
    seconds = 0
    time.textContent = '00:00:00'
    startTimer()
})
newGameBtn.addEventListener('click', function(){
    newGame()
    clearInterval(interval)
    seconds = 0
    time.textContent = '00:00:00'
    
    startTimer()
})

newGame()
