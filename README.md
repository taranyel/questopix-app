# Questopix

## tl;dr;

V rámci bakalářské práce 'Realizace prototypu platformy pro tvorby venkovních GPS her' vzniká mobilní aplikace pro hraní venkovních GPS her. Cílem projektu v předmětu PM2 je na tuto práci navázat a vytvořit no-code editor a marketplace pro hry.

V rámci bakalářské práce vzniká mobilní aplikace Questopix. Hráč si vybere hru nebo turistického průvodce a následně aplikace naviguje po lokacích, kde plní úkoly nebo se dozvídá zajímavosti. Vytváření her probíhá v textovém editoru, pomocí vlastního low-code formátu. Aplikace bere inspiraci z již existujících systémů - https://en.actionbound.com/ https://navicup.com/

Cílem projektu v předmětu PM2 je na tuto práci navázat a vytvořit pro platformu webové nástroje. Je dobré zdůraznit, že maximálně jednoduše.

### Editor
Prvním webovým nástrojem je editor pro vytváření her, který umožní hry tvořit interaktivně a bez znalostí skriptování či herního formátu. V editoru bude možné stanovit jednotlivé herní lokace a přiřadit k nim vlastní úkoly.

Nejlepší představa editoru je, že se bude jednat o formulář, kde uživatel vyplní povinné informace o hře (název, úvodní obrázek, popisek) a následně bude moci vytvořit lokace a přiřadit k nim úkoly. Fakticky se opět jedná o vyplňování údajů ve formuláři. Je na nás, jak formulář bude vypadat a jestli budeme chtít být více drag&drop nebo statičtější.

Příklad editoru ActionBound.
![editor](img/actionbound-builder.png)

Následně je potřeba  vygenerovat herní soubor, který půjde importovat do mobilní aplikace. Popis formátu je na [GitLabu](https://gitlab.fel.cvut.cz/rejneluk/oog/-/blob/master/GAME_FORMAT_DOCUMENTATION.md). Pokud zvolíme rozumnou architekturu, tak to bude přímočaré - fakticky dáme string podle věci ve formuláři.

Co se týká podporovaných funkcí, tak se budeme držet maximálně při zemi. Bude vhodné, když bude hra publikovat do marketplace, ale je na nás jak se k tomu postavíme.

### Marketplace
Druhou částí je webový marketplace, který bude sloužit pro distribuci her. Uživatelé mohou hry prohlížet, filtrovat a přidávat. Obě části spolu budou integrované a tak bude možné jednoduše přidat vytvořenou hru do marketplace.

Pro představu přikládám opět obrázek z Actionbound marketplace.
![marketplace](img/actionbound-marketplace.png)

Jak je vidět na obrázku, tak je to klasický katalog s mřížkou, jednoduchým designem a možností vyhledávat, filtrovat, řadit. Údaje o jednotlivých hrách půjdou přečíst z herního souboru.

Marketplace bude obsahovat i nějakou vysvětlující sekci jak projekt funguje a proklik do editoru.

### Mobilní aplikace
Mobilní aplikace vznikla nezávisle na tomto projektu v rámci bakalářské práce. Aplikaci je možné stáhnout z [GitLabu](https://gitlab.fel.cvut.cz/rejneluk/oog). Vzhledem k rozumnému návrhu je aplikace na webových nástrojích v maximální možné míře nezávislá. To co sdílejí je herní formát.

Ukázka aplikace na mobilu:
![app](img/questopix-app.png)

**Mobilní aplikace se v tomto projektu neřeší!**

### Existující systémy
- [ActionBound](https://en.actionbound.com/) - asi nejlepší řešení
- [Navicup](https://navicup.com/)
- [Wherigo](https://wherigo.com/) - staré, neudržované, hodně možností
- [Our Treasure Hunt](https://www.ourtreasurehunt.com/home)
- [PlayTours](https://www.playtours.app/)
- [Turf Hunt / Locatify](https://locatify.com/)
- [Moove Team](https://mooveteam.com/)
- [espoto](https://espoto.com/en/homepage)
- [Goosechase](https://goosechase.com/what-is-an-ixp)
- [Scavify](https://www.scavify.com/)
- [Loquiz](https://loquiz.com/)

## Nástřel analýzy

### Business cíle
- vytvořit podpůrné webové nástroje pro platformu Questopix
- no-code editor pro tvorbu her
- marketplace pro distribuci her

### Business požadavky
- uživatelé mohou tvořit hry bez znalosti skriptování
- uživatelé mohou prohlížet a přidávat hry do marketplace
<!-- - před publikací hry projde administrátorským schválením
- administrátorské schválení je konfigurovatelné a umožní automatické schválení pro vybrané uživatele -->


### Funkční požadavky
**Editor:**
- umožní vyplnit povinné údaje o hře (název, úvodní obrázek, popis)
- umožní přidat herní lokace a úkoly
- umožní exportovat hru jako herní zip
- umí importovat herní zip z pc
- umožní po přihlášení publikovat hru do marketplace

**Marketplace:**
- marketplace zobrazuje hry v mřížce s obrázkem, názvem, autorem a krátkým popiskem
- marketplace umožňuje vyhledávat hry podle názvu a autora
- marketplace umožňuje filtrovat hry podle tagu
- po rozkliknutí hry se zobrazí detail s možností hru stáhnout nebo zobrazit kód pro import do aplikace
- marketplace obsahuje sekci s informacemi o projektu a návod jak začít s tvorbou nebo hraní her

### Nepožadované funkce

Tato sekce je připravená pro případ, kdybysme museli rozšířit rozsah projektu.

- mapa v marketplace
- uložení rozpracované hry v editoru

### Systémové požadavky
- systém je navržený s ohledem na minimum údržby
- systém je navržený s cílem minimalizovat zátěž backendu
- v maximální možné míře použití standardních technologií, knihoven a frameworků

**Editor:**
- jednoduché rozšíření editoru o nové herní prvky
- podpora prohlížeče Chrome na desktopu

**Marketplace:**
- podpora prohlížeče Chrome na desktopu i mobilu, responsivní design

## Nástřel architektury

Nákres ukazuje základní možnosti jak by mohla architektura projektu vypadat. Není to finální návrh - jenom inspirace.
![architektura](img/architektura-nakres.png)