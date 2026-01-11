const friends = ['Mango', 'Poly', 'Kiwi', 'Ajax'];
let string = '';

for (let i = 0; i < friends.length; i += 1) {
  string += friends[i] + ',';
}

string = friends.join(',');

const cards = [
  'Карточка-1',
  'Карточка-2',
  'Карточка-3',
  'Карточка-4',
  'Карточка-5',
];

const cardToRemove = 'Карточка-3';
let index = cards.indexOf(cardToRemove);
cards.splice(index, 1);

const cardToInsert = 'Карточка-6';
cards.splice(2, 0, cardToInsert);

const cardToUpdate = 'Карточка-4';
index = cards.indexOf(cardToUpdate);
cards[index] = 'Оновлена карточка-4';
