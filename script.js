const spots = {
    covka:   { name: "Čovka",          info: "OG spot kde jsem začínal hulit, první finy ze šmela. I do teď tento spot používáme často", photos: ["photos/covka/covka1.jpg", "photos/covka/covka2.jpg", "photos/covka/covka3.jpg"] },
    hala:    { name: "Hala",           info: "Nejpoužívanější spot, 2 lavičky které jsou příjemné na sezení. Často se zde i chlastá", photos: [] },
    lavka:   { name: "Lávka",          info: "Krásnej spot na léto, lokalizace u vody zajištujě že nikdy nebudeš muset řešit vodu na fina, hlavně bacha ať nespadneš!", photos: ["photos/lavka/lavka1.jpg", "photos/lavka/lavka2.jpg"] },
    ohniste: { name: "Ohniště🔥",        info: "Úžasnej spot na léto, u ohně si klidně uděláš i večeři, zakalíš, zahulíš a povídáš s přáteli", photos: ["photos/ohniste/ohniste1.jpg", "photos/ohniste/ohniste2.jpg", "photos/ohniste/ohniste3.jpg"] },
    udirna:  { name: "Udírna",         info: "Top spot pro kalbu, sednout si můžeš všude a lokace ještě k tomu disponuje kohoutkem s vodou, takže o vodu také nemusíš mít strach", photos: ["photos/udirna/udirna1.jpg", "photos/udirna/udirna2.jpg", "photos/udirna/udirna3.jpg", "photos/udirna/udirna4.jpg"] },
    hriste:  { name: "Hřiště u Amči", info: "Často se nepoužívá, ale je to místo kde se také dá sednout do pěkného altánu a pokecat s ostatními", photos: ["photos/hriste/amcahriste.jpg"] },
    ostrov:  { name: "Ostrov",         info: "Relativně nový spot, jsou tam postavené takové kóje kde si můžeš sednout aniž by na tebe pršelo nebo svítilo slunce", photos: ["photos/ostrov/ostrov1.jpg"] },
    sklep:   { name: "Sklep",          info: "Můj homeground, nic z tama nejde slyšet a je tam také kohoutek, ideální dát pár finů a vyrazit ven", photos: ["photos/sklep/sklep1.jpg"] },
    hotovec: { name: "Hotovec",        info: "U Ondry a Lvíčka doma, frajer má pokoj jak hotelové lobby a k tomu pořádnej kýbl u balkonu. Sem se dostat po kalbě na after je zážitek", photos: [] },
    ovecky:  { name: "Ovečky",         info: "Dobrej spot když jste 2, sedneš si a můžeš koukat na západ slunce, jako jeden z mála spotů má tento krásný výhled na okolí", photos: ["photos/ovecky/ovecky1.jpg", "photos/ovecky/ovecky2.jpg", "photos/ovecky/ovecky3.jpg"] },
    panely:  { name: "Panely",         info: "Sem se chodí málo kdy, ale když už ano, ty večerní výhledy stojí za to. Sice tu neteče voda, ale je to super spot se nahulit a jen koukat", photos: ["photos/panely/panely1.jpg", "photos/panely/panely2.jpg"] },
    houpacky:{ name: "Houpačky",       info: "Takový spot který prostě existuje, toť vše", photos: ["photos/houpacky/houpacky.jpg"] },
};

function openSpot(id) {
    const spot = spots[id];
    document.getElementById('popup-name').textContent = spot.name;
    document.getElementById('popup-info').textContent = spot.info;

    const photoContainer = document.getElementById('popup-photos');
    photoContainer.innerHTML = '';
    spot.photos.forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => {
            window.open(src, '_blank');
        });
        photoContainer.appendChild(img);
    });

    document.getElementById('popup').style.display = 'block';
    document.getElementById('overlay').style.display = 'block';
}

function closeSpot() {
    document.getElementById('popup').style.display = 'none';
    document.getElementById('overlay').style.display = 'none';
}