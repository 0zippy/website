const dzisiaj = new Date().getDay();
const wiersz = document.querySelector(`tr[data-dzien="${dzisiaj}"]`);

if (wiersz) {
  wiersz.classList.add('dzisiaj');
  const trening = wiersz.children[1].textContent;
  document.querySelector('#dzisiaj').textContent = `Dzisiaj w planie: ${trening} \u{1F4AB}`;
}

let wszystkieMangi = [];

const lista = document.querySelector('#lista-mang');
const komunikat = document.querySelector('#komunikat');

async function wczytajMangi() {
    try {
        const odpowiedz = await fetch('mangi.json');
        
        if (!odpowiedz.ok) {
            throw new Error(`Serwer odpowiedział kodem ${odpowiedz.status}`);
        }
        const dane = await odpowiedz.json();
        wszystkieMangi = dane.mangi;
        pokazMangi(wszystkieMangi);

    } catch (blad) {
        console.error(blad);
        komunikat.textContent = 'Nie udało się wczytać listy mang';
        komunikat.classList.add('blad');
    }
}

function pokazMangi(mangi) {
  lista.innerHTML = '';

  if (mangi.length === 0) {
    komunikat.textContent = 'Brak mang w tej kategorii.';
    return;
  }
  komunikat.textContent = '';

  for (const manga of mangi) {
    const karta = document.createElement('article');
    karta.classList.add('manga');

    const tytul = document.createElement('h3');
    tytul.textContent = manga.tytul;

    const autor = document.createElement('p');
    autor.classList.add('autor');
    autor.textContent = manga.autor;

    const gwiazdki = document.createElement('p');
    gwiazdki.classList.add('gwiazdki');
    gwiazdki.textContent = '\u{2605}'.repeat(manga.ocena) + '\u{2606}'.repeat(5 - manga.ocena);

    const opis = document.createElement('p');
    opis.textContent = manga.opis;

    const etykieta = document.createElement('span');
    etykieta.classList.add('etykieta');
    etykieta.textContent = manga.gatunek;

    karta.append(tytul, autor, gwiazdki, opis, etykieta);
    lista.append(karta);
  }
}




  const przyciski = document.querySelectorAll('.filtr');

  for (const przycisk of przyciski) {
    przycisk.addEventListener('click', () => {
      for (const p of przyciski) {
        p.classList.remove('aktywny');
      }
      przycisk.classList.add('aktywny');

      const status = przycisk.dataset.status; //data-status=

      if (status === 'wszystkie') {
        pokazMangi(wszystkieMangi);
      } else {
        const wybrane = wszystkieMangi.filter((manga) => manga.status === status);
        pokazMangi(wybrane);
      }
    });

}


wczytajMangi();