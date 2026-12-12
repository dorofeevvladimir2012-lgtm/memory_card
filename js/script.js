const board = document.querySelector('.board')

const images = [
    'img-1.jpg', 'img-2.jpg', 'img-3.jpg', 'img-4.jpg', 'img-5.jpg',
    'img-6.jpg', 'img-7.jpg', 'img-8.jpg', 'img-9.jpg', 'img-10.jpg',
    'img-11.jpg', 'img-12.jpg', 'img-13.jpg', 'img-14.jpg', 'img-15.jpg']

let cards = images.concat(images)
let firstCard = null
let secondCard = null
 
let lockBoard = false

function createBoard(){
    board.innerHTML = ''

    cards.forEach(function(image){
        const card = document.createElement('div')
        card.classList.add('card')
        card.innerHTML = `<img src="./cards/${image}" alt="./img/${image}">`

        card.dataset.name=image

        card.addEventListener('click', function(){
            flipCard(card)
        })
        board.append(card)
    })

}
createBoard()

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