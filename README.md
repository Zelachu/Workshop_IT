Repo pentru workshop IT

Hello! Acesta este proiectul meu pentru proba IT. Unfortunately un pic incomplet, probabil am lucrat vreo 3-4 seri la el dar aia e ☹️

Pentru a porni:<br/>
.../frontend$ npm run dev<br/>
.../backend$ npm run ServerScript<br/>

(Este nevoie de fisierele .env pentru a se conecta la MongoDB)<br/>

Task-uri indeplinite: <br/>
    -Homepage <br/>
    -Header si Footer<br/>
    -Register<br/>
    -Login (Fara forgot password)<br/>
    -Authorization (Numai utilizatorii logati pot accesa continutul site-ului)<br/>
    -Profile (Poti accesa propriul profil, sa creezi o postare si sa iti editezi numele)<br/>
    -Adding new vlog (Poti da titlu, descriere si 2 taguri pe care le-am pus acolo) (nu are video sau placeholder image)<br/>

Ce nu am apucat:<br/>
    Videouri(nu poti intra pe ele)<br/>
    Like-uri<br/>
    Leaderboard (implicit daca nu am facut like-uri)<br/>
    Sortare si cautare dupa tag-uri (insa ele pot fi adaugate la video)<br/>
    Utilizatori admin<br/>
    Sa poti sterge videourile tale<br/>


Experienta mea:<br/>
Nu am avut pana acum experienta in webdev, maxim sa editez niste html-uri si sa pun cateva chestii pe cPanel odata. Asa ca a fost total nou pentru mine. Complet nou a fost partea de backend, unde am stat cel mai mult sa inteleg. Ca rezultat majoritatea codului este mai neorganizat din motivul crunchului (Aia e).<br/>

Momentan backendul consta in crearea unui database pentru conturi. E un endpoint facut pentru pagina de signup unde sunt trimise campurile scrise. Cand te loghezi primesti un token care te lasa sa acesezi paginile. Postatul functioneaza similar, e un database cu fiecare video, cand creezi unul nou adaugi un nou entry cu datele lui. Ele sunt afisate luandu-le pe toate si sortandu-le dupa data la care au fost create, atat pe pagina personala cat si pe pagina de search.
