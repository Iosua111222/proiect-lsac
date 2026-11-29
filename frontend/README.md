**Titlu propus:** `Vlog IT — Platformă Web Full-Stack (Proba Tehnică LSAC)`

**Unde îl salvezi:** în fișierul `README.md` din rădăcina proiectului (`project-lsac/README.md`).

*Notă de transparență:* În conversația curentă am avut acces complet la codul pentru `Vlogs.jsx`, `Vlogs.css`, `VlogCard.jsx`, `VlogCard.css` și la structura de fișiere din VS Code. Nu am văzut codul intern din `Homepage`, `Signin`, `Signup`, `Navbar`, `App.jsx` sau conținutul folderului `backend/`, așa că pentru acele fișiere am trecut doar ceea ce apare concret în proiect, fără să presupun implementarea internă. Dacă îmi trimiți acele fișiere, pot completa și secțiunile lor.

```markdown
# Vlog IT — Platformă Web Full-Stack (Proba Tehnică LSAC)

Aplicație web dezvoltată pentru Proba Tehnică IT LSAC, construită după designul din Figma. Proiectul urmărește o arhitectură full-stack (Frontend în React + Vite, Backend planificat în Node.js + Express + MongoDB).

---

## 1. Stack Tehnologic

* **Frontend:** React, Vite, JavaScript (ES6+), HTML5 / JSX, CSS3 (Flexbox, CSS Grid)
* **Backend (în pregătire):** Node.js, Express, MongoDB (Mongoose)
* **Versionare:** Git & GitHub (branch `main`)
* **Fonturi folosite (`index.html`):** Google Fonts — `Montserrat` și `Finger Paint`

---

## 2. Structura Proiectului

```text
project-lsac/
├── backend/                     # Folder pregătit pentru serverul Express & MongoDB
└── frontend/
    ├── public/
    ├── src/
    │   ├── assets/
    │   │   ├── socialmedia/     # facebook.svg, instagram.svg, twitch.svg, youtube.svg
    │   │   ├── filter.svg
    │   │   ├── fundal-signin.png
    │   │   ├── it-vlogs.svg
    │   │   ├── like.svg
    │   │   ├── lock.svg
    │   │   ├── logo.svg
    │   │   ├── mail.svg
    │   │   ├── person.svg
    │   │   ├── phone.svg
    │   │   ├── search.svg
    │   │   └── thumb1.png, thumb2.png, thumb3.png
    │   ├── components/
    │   │   ├── Navbar.jsx & Navbar.css
    │   │   └── VlogCard.jsx & VlogCard.css
    │   ├── pages/
    │   │   ├── Homepage.jsx & Homepage.css
    │   │   ├── Signin.jsx & Signin.css
    │   │   ├── Signup.jsx & Signup.css
    │   │   └── Vlogs.jsx & Vlogs.css
    │   ├── App.jsx & App.css
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js

```

---

## 3. Rulare Locală (Frontend)

Din rădăcina repository-ului:

```bash
cd frontend
npm install
npm run dev

```

Aplicația pornește implicit la `http://localhost:5173`.

---

## 4. Ce Este Implementat Până Acum

### 4.1. Pagini și Componente Existente

* **`Navbar` (`components/Navbar.jsx` & `Navbar.css`):** Bara de navigare afișată în partea de sus a paginilor (logo `Vlog IT` și link-uri precum `Search`, `Profil`, `Logout`). Primește prop-ul `esteLogat` pentru a adapta afișarea în funcție de starea de autentificare.
* **`Homepage` (`pages/Homepage.jsx` & `Homepage.css`):** Pagina principală a aplicației. *(De completat cu detalii specifice la finalizarea documentației.)*
* **`Signin` & `Signup` (`pages/Signin.*`, `pages/Signup.*`):** Paginile de autentificare și înregistrare. *(De completat cu detalii specifice la finalizarea documentației.)*
* **`VlogCard` (`components/VlogCard.jsx` & `VlogCard.css`):** Componentă reutilizabilă pentru afișarea unui singur vlog (detaliată mai jos).
* **`Vlogs` (`pages/Vlogs.jsx` & `Vlogs.css`):** Pagina principală de explorare a vlogurilor, cu secțiunile `VLOGURI IT` (grilă pe 2 coloane) și `MOST LIKED` (coloană laterală), bară de căutare după titlu și popup plutitor `FILTER BY TAGS`.

---

### 4.2. Componenta `VlogCard`

Primește datele prin **props** destructurate:

```jsx
function VlogCard({ thumbnail, title, likes, views, tags })

```

#### Structură și funcționare

* Afișează imaginea (`<img>` cu clasa `.vlog-thumbnail`), titlul (`<h3>`), numărul de like-uri alături de iconița `like.svg`, numărul de vizualizări (`{views} views`) și lista de etichete.
* **Randarea tag-urilor:** `tags` este un vector de string-uri parcurs cu `.map()`:
```jsx
{tags.map((tag, index) => (
    <span key={index} className='chenar-tag'>{tag}</span>
))}

```



#### Reguli CSS cheie (`VlogCard.css`)

* `.vlog-card`: `display: flex; flex-direction: column; gap: 8px; width: 100%;` — cardul se adaptează automat la lățimea coloanei din grilă sau sidebar.
* `.vlog-thumbnail`: `width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 14px;` — forțează toate imaginile la același raport 16:9 fără să le deformeze.
* `.vlog-header`: `display: flex; justify-content: space-between; align-items: flex-start; gap: 10px;` — separă titlul în stânga și zona de like-uri în dreapta.
* `.vlog-likes`: `display: flex; align-items: center; flex-shrink: 0; gap: 3px;` — `flex-shrink: 0` împiedică titlurile lungi să strivească iconița și numărul de like-uri.
* `.vlog-tags`: `display: flex; flex-wrap: wrap; gap: 10px;` — `flex-wrap: wrap` permite tag-urilor să treacă automat pe rândul următor când cardul este îngust (ex. în `MOST LIKED`).
* `.chenar-tag`: fundal `#404040`, colțuri rotunjite și umbră `box-shadow: 3px 3px 6px rgba(0, 0, 0, 0.5);`.

---

### 4.3. Pagina `Vlogs` — Date, Stări, Filtrare și Layout

#### A. Structura datelor de test (Mock Data)

Datele sunt stocate temporar în două array-uri de obiecte (`vloguri` și `mostLiked`). Structura imită exact formatul JSON pe care îl va returna backend-ul MongoDB:

```js
{
    id: 1,
    thumbnail: thumb1,
    title: "ASSESMENT CENTER VLOG IT #1",
    likes: 100,
    views: 200,
    tags: ["IT", "SEDINTA"]
}

```

#### B. Stările React (`useState`)

React redesenează interfața doar când o variabilă de stare este modificată prin funcția ei `set...`:

```jsx
const [arataFiltre, setArataFiltre] = useState(false) // controlează vizibilitatea popup-ului
const [textIntrodus, setTextIntrodus] = useState("")  // textul din bara Search (titlu)
const [tagIntrodus, setTagIntrodus] = useState("")    // textul din popup-ul FILTER BY TAGS

```

#### C. Controlled Inputs (`value` + `onChange`)

Ambele câmpuri `<input>` sunt sincronizate cu starea React în timp real:

```jsx
<input
    type="text"
    placeholder="Search"
    value={textIntrodus}
    onChange={(e) => setTextIntrodus(e.target.value)}
/>

```

* `e` este obiectul eveniment (*event*) primit de la browser.
* `e.target` este elementul `<input>` modificat.
* `e.target.value` este textul complet aflat în `<input>` la acel moment.

#### D. Logica de filtrare combinată (Titlu + Tag-uri)

Înainte de `return`, lista `vloguri` rămâne intactă și se generează o listă nouă (`vloguriFiltrate`) prin `.filter()`:

```js
const vloguriFiltrate = vloguri.filter((vlog) => {
    const potrivireNume = vlog.title
        .toLowerCase()
        .includes(textIntrodus.toLowerCase())

    const potrivireTag =
        tagIntrodus === "" ||
        vlog.tags.some((tag) =>
            tag.toLowerCase().includes(tagIntrodus.toLowerCase())
        )

    return potrivireNume && potrivireTag
})

```

* **`.filter((vlog) => { ... })`:** Păstrează obiectul `vlog` doar dacă blocul returnează `true`. Când se folosesc acolade `{ }`, cuvântul cheie `return` este obligatoriu.
* **Titlu (`potrivireNume`):** `.toLowerCase()` face căutarea insensibilă la litere mari/mici; `.includes()` verifică dacă subșirul există oriunde în titlu (pentru `""`, `.includes("")` este mereu `true`).
* **Tag-uri (`potrivireTag`):** `vlog.tags` este un vector, nu un string, deci nu are `.toLowerCase()`. Metoda `.some()` parcurge vectorul și returnează `true` dacă **cel puțin un tag** conține textul căutat. Condiția `tagIntrodus === "" || ...` asigură afișarea tuturor vlogurilor când filtrul de tag-uri este gol (inclusiv dacă un vlog ar avea `tags: []`).
* **Combinare (`&&`):** Un vlog apare în listă doar dacă respectă ambele criterii simultan.

#### E. Afișarea listelor cu `.map()` și atributul `key`

Containerul exterior (`.vlogs-grid` / `.most-liked-list`) stă **în afara** lui `.map()`, iar în interior se generează componentele:

```jsx
<div className='vlogs-grid'>
    {vloguriFiltrate.map((vlog) => (
        <VlogCard key="{vlog.id}" likes="{vlog.likes}" tags="{vlog.tags}" thumbnail="{vlog.thumbnail}" title="{vlog.title}" views="{vlog.views}"/>
    ))}
</div>

```

* **`key={vlog.id}`** este folosit intern exclusiv de React pentru a urmări unic fiecare card la filtrare/actualizare; nu ajunge ca parametru în `VlogCard`.

#### F. Butonul `Filters` și popup-ul condiționat

```jsx
<div className='filtre-edit'>
    <button
        type="button"
        className='filters-button'
        onClick={() => setArataFiltre(!arataFiltre)}
    >
        <img src={filter} />
        Filters
    </button>

    {arataFiltre && (
        <div className='caseta-filtre'>
            <p>FILTER BY TAGS</p>
            <input
                type='text'
                placeholder='Search...'
                value={tagIntrodus}
                onChange={(e) => setTagIntrodus(e.target.value)}
            />
        </div>
    )}
</div>

```

* **`onClick={() => ...}`:** Săgeata `() =>` creează o funcție care va fi apelată **abia la click**. Fără `() =>`, `setArataFiltre(...)` s-ar executa imediat la randare, provocând o buclă infinită (`Too many re-renders`).
* **`!arataFiltre`:** Comută valoarea booleană (`false` ↔ `true`).
* **`{arataFiltre && ( ... )}`:** Randează caseta în DOM doar când `arataFiltre` este `true`.

#### G. Layout și poziționare CSS (`Vlogs.css`)

* **Cele două panouri (`.vlogs-layout`):** `.vlogs-main` (`flex: 2`) și `.vlogs-side-bar` (`flex: 1`) împart pagina în raport 2:1.
* **Grila principală (`.vlogs-grid`):**
```css
display: grid;
grid-template-columns: repeat(2, 1fr);
gap: 40px 20px;

```


* **Lista `MOST LIKED` (`.most-liked-list`):** `display: flex; flex-direction: column; gap: 40px;`.
* **Popup plutitor fără să împingă cardurile:**
* Părintele `.filtre-edit` are `position: relative;` (ancoră / sistem de coordonate) și `align-self: flex-end;`.
* Popup-ul `.caseta-filtre` are `position: absolute; top: 100%; right: 0; z-index: 10;` (scos din flux, aliniat sub buton pe marginea dreaptă, plasat deasupra cardurilor).



---

## 5. Checklist de Debugging (Greșeli Frecvente Întâlnite și Rezolvate)

* **Separatorul zecimal în CSS:** În `rgba(0, 0, 0, 0.5)` se folosește **punct (`.`)**, nu virgulă (`0,5` invalidează toată linia `box-shadow`).
* **`box-shadow` fără culoare:** Dacă omiți culoarea la final, browserul folosește proprietatea `color` a elementului (ex. alb pe un input cu `color: white`). Pentru umbră uniformă pe toate 4 laturile: `0px 0px blur spread rgba(...)`.
* **`font-weight` fără `px`:** Se scrie `font-weight: 500;`, niciodată `500px`.
* **`gap` nu merge pe `display: block`:** Containerul trebuie să aibă `display: flex;` sau `display: grid;` pentru ca `gap` să funcționeze.
* **Alinierea în Flexbox:** Când `flex-direction: row`, axa principală (`justify-content`) este orizontală, iar axa verticală este controlată de `align-items: center;`.
* **Parantezele la apelurile de metode:** `textIntrodus.toLowerCase()` (cu `()`). Fără paranteze se pasează funcția în sine către `.includes()`, nu șirul rezultat.
* **Paranteze imbricate la `.some()`:** `.some((tag) => tag.toLowerCase().includes(tagIntrodus.toLowerCase()))` se închide cu 3 paranteze `)))`.
* **Numele obiectului în `.map()`:** Când parcurgi cu `.map((vlog) => ...)`, toate câmpurile se citesc din `vlog` (`vlog.tags`, nu `tags.tags`).
* **Debugging rapid în Chrome (`F12`):**
* **Pagină complet albă** → verifică tab-ul **Console** (eroare JavaScript la execuție, ex. `ReferenceError`).
* **Stil CSS care nu se aplică** → verifică tab-ul **Elements → Styles** (triunghi galben = sintaxă invalidă; nume de clasă greșit, ex. `.vlogs-views` vs `.vlog-views`).



---

## 6. Pași Următori (Roadmap)

### Frontend

* [ ] Pagina de vizualizare a unui vlog individual (`pagina de vlog cand apesi pe vlog`)
* [ ] Pagina de `Profil` (listă vloguri proprii, modal de adăugare vlog, editare/ștergere)
* [ ] Navigare completă între pagini (rutare)
* [ ] Adaptare responsive (ecrane medii și mobile conform Figma)

### Backend & Integrare

* [ ] Configurare server Node.js + Express în `backend/`
* [ ] Conectare la baza de date MongoDB și definire scheme Mongoose (User, Vlog)
* [ ] Rute API pentru autentificare (Register / Login) și CRUD pe vloguri (GET, POST, PATCH/PUT, DELETE, Like)
* [ ] Înlocuirea datelor mock (`const vloguri = [...]`) din `Vlogs.jsx` cu apeluri `fetch` către backend (logica de filtrare și componenta `VlogCard` rămân neschimbate)

```

```
