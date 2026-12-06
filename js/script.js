const board = document.querySelector('.board')

const images = [
    'img-1', 'img-2', 'img-3', 'img-4', 'img-5',
    'img-6', 'img-7', 'img-8', 'img-9', 'img-10',
    'img-11', 'img-12', 'img-13', 'img-14', 'img-15']

let cards = images.concat(images)

function createBoard(){
    board.innerHTML = ''

    cards.forEach(function(image){
        const card = document.createElement('div')
        card.classList.add('card')
        card.innerHTML = `<img src="./img/${image}" alt="./img/${image}">`

        card.dataset.name=image
        board.append(card)
    })

}
createBoard()