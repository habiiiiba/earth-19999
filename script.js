let intro = document.querySelector(".intro");

if (intro) {
  intro.addEventListener("ended", () => {
    intro.classList.add("fade-out");
  });
}

let welcomeMessage = document.getElementById("welcomeDialog");

if (welcomeMessage && intro) {
  intro.addEventListener("transitionend", (event) => {
    if (event.propertyName === "opacity") {
      intro.style.display = "none";
      welcomeMessage.showModal();
    }
  });

  welcomeMessage.addEventListener("click", () => {
    welcomeMessage.close();
  });
}

let image = document.getElementById("earthPlanet");
let dialog = document.getElementById("earth");
let dialogClose = document.getElementById("dialogclose");
if (image && dialog) {
  image.addEventListener("click", () => {
    dialog.show();
  });
}

if (dialogClose && dialog) {
  dialogClose.addEventListener("click", () => {
    dialog.close();
  });
}

//vormir

let currentIndex = 0;

const slides = document.querySelectorAll(".character");

function updateSlider() {
  slides.forEach((slide, index) => {
    slide.classList.toggle("active", index === currentIndex);
  });
}

function nextCharacterSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlider();
}

function prevCharacterSlide() {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateSlider();
}

updateSlider();

////usa

let currentSlides = [];
let currentSlider = null;
let slideIndex = 0;

function initializeSlider(character) {
  currentSlider = document.querySelector("." + character + "-slider");

  if (character === "spider") {
    currentSlides = document.querySelectorAll(".spider-slide");
  } else if (character === "dare") {
    currentSlides = document.querySelectorAll(".dare-slide");
  } else if (character === "captain") {
    currentSlides = document.querySelectorAll(".captain-slide");
  } else if (character === "hulk") {
    currentSlides = document.querySelectorAll(".hulk-slide");
  } else if (character === "punisher") {
    currentSlides = document.querySelectorAll(".punisher-slide");
  } else if (character === "shield") {
    currentSlides = document.querySelectorAll(".shield-slide");
  } else if (character === "DS") {
    currentSlides = document.querySelectorAll(".DS-slide");
  } else if (character === "avengers") {
    currentSlides = document.querySelectorAll(".avengers-slide");
  }

  slideIndex = 0;

  document.querySelectorAll(".slider").forEach((slider) => {
    slider.style.display = "none";
  });

  currentSlider.style.display = "flex";

  showSlide();
}

function showSlide() {
  currentSlides.forEach((slide) => {
    slide.classList.remove("displaySlide");
  });

  currentSlides[slideIndex].classList.add("displaySlide");
}

function preSlide() {
  slideIndex--;

  if (slideIndex < 0) {
    slideIndex = currentSlides.length - 1;
  }

  showSlide();
}

function nextSlide() {
  slideIndex++;

  if (slideIndex >= currentSlides.length) {
    slideIndex = 0;
  }

  showSlide();
}

function closeSlider() {
  currentSlider.style.display = "none";
}

let spiderPop = document.getElementById("peterDialog");

function spiderOpen() {
  if (spiderPop) {
    spiderPop.show();
  }
}

function spiderClose() {
  if (spiderPop) {
    spiderPop.close();
  }
}

let mayPop = document.getElementById("mayDialog");

function mayOpen() {
  if (mayPop) {
    mayPop.show();
  }
}

function mayClose() {
  if (mayPop) {
    mayPop.close();
  }
}

let mjPop = document.getElementById("mjDialog");

function mjOpen() {
  if (mjPop) {
    mjPop.show();
  }
}

function mjClose() {
  if (mjPop) {
    mjPop.close();
  }
}

let nedPop = document.getElementById("nedDialog");

function nedOpen() {
  if (nedPop) {
    nedPop.show();
  }
}

function nedClose() {
  if (nedPop) {
    nedPop.close();
  }
}

let mysterioPop = document.getElementById("mysterioDialog");

function mysterioOpen() {
  if (mysterioPop) {
    mysterioPop.show();
  }
}

function mysterioClose() {
  if (mysterioPop) {
    mysterioPop.close();
  }
}

let darePop = document.getElementById("dareDialog");

function dareOpen() {
  if (darePop) {
    darePop.show();
  }
}

function dareClose() {
  if (darePop) {
    darePop.close();
  }
}

let foggyPop = document.getElementById("foggyDialog");

function foggyOpen() {
  if (foggyPop) {
    foggyPop.show();
  }
}

function foggyClose() {
  if (foggyPop) {
    foggyPop.close();
  }
}

let elektraPop = document.getElementById("elektraDialog");

function elektraOpen() {
  if (elektraPop) {
    elektraPop.show();
  }
}

function elektraClose() {
  if (elektraPop) {
    elektraPop.close();
  }
}

let fiskPop = document.getElementById("fiskDialog");

function fiskOpen() {
  if (fiskPop) {
    fiskPop.show();
  }
}

function fiskClose() {
  if (fiskPop) {
    fiskPop.close();
  }
}

let hawkeyePop = document.getElementById("hawkeyeDialog");

function hawkeyeOpen() {
  if (hawkeyePop) {
    hawkeyePop.show();
  }
}

function hawkeyeClose() {
  if (hawkeyePop) {
    hawkeyePop.close();
  }
}

let caPop = document.getElementById("caDialog");

function caOpen() {
  if (caPop) {
    caPop.show();
  }
}

function caClose() {
  if (caPop) {
    caPop.close();
  }
}

let buckyPop = document.getElementById("buckyDialog");

function buckyOpen() {
  if (buckyPop) {
    buckyPop.show();
  }
}

function buckyClose() {
  if (buckyPop) {
    buckyPop.close();
  }
}

let hulkPop = document.getElementById("hulkDialog");

function hulkOpen() {
  if (hulkPop) {
    hulkPop.show();
  }
}

function hulkClose() {
  if (hulkPop) {
    hulkPop.close();
  }
}

let blonskyPop = document.getElementById("blonskyDialog");

function blonskyOpen() {
  if (blonskyPop) {
    blonskyPop.show();
  }
}

function blonskyClose() {
  if (blonskyPop) {
    blonskyPop.close();
  }
}

let SwPop = document.getElementById("SwDialog");

function SwOpen() {
  if (SwPop) {
    SwPop.show();
  }
}

function SwClose() {
  if (SwPop) {
    SwPop.close();
  }
}

let frankPop = document.getElementById("frankDialog");

function frankOpen() {
  if (frankPop) {
    frankPop.show();
  }
}

function frankClose() {
  if (frankPop) {
    frankPop.close();
  }
}

let jjPop = document.getElementById("jjDialog");

function jjOpen() {
  if (jjPop) {
    jjPop.show();
  }
}

function jjClose() {
  if (jjPop) {
    jjPop.close();
  }
}

let kilgravePop = document.getElementById("kilgraveDialog");

function kilgraveOpen() {
  if (kilgravePop) {
    kilgravePop.show();
  }
}

function kilgraveClose() {
  if (kilgravePop) {
    kilgravePop.close();
  }
}

let furyPop = document.getElementById("furyDialog");

function furyOpen() {
  if (furyPop) {
    furyPop.show();
  }
}

function furyClose() {
  if (furyPop) {
    furyPop.close();
  }
}

let fistPop = document.getElementById("fistDialog");

function fistOpen() {
  if (fistPop) {
    fistPop.show();
  }
}

function fistClose() {
  if (fistPop) {
    fistPop.close();
  }
}

let lukePop = document.getElementById("lukeDialog");

function lukeOpen() {
  if (lukePop) {
    lukePop.show();
  }
}

function lukeClose() {
  if (lukePop) {
    lukePop.close();
  }
}

let strangePop = document.getElementById("strangeDialog");

function strangeOpen() {
  if (strangePop) {
    strangePop.show();
  }
}

function strangeClose() {
  if (strangePop) {
    strangePop.close();
  }
}

let wongPop = document.getElementById("wongDialog");

function wongOpen() {
  if (wongPop) {
    wongPop.show();
  }
}

function wongClose() {
  if (wongPop) {
    wongPop.close();
  }
}

let taoPop = document.getElementById("taoDialog");

function taoOpen() {
  if (taoPop) {
    taoPop.show();
  }
}

function taoClose() {
  if (taoPop) {
    taoPop.close();
  }
}

let ironManPop = document.getElementById("ironManDialog");

function ironManOpen() {
  if (ironManPop) {
    ironManPop.show();
  }
}

function ironManClose() {
  if (ironManPop) {
    ironManPop.close();
  }
}

let natashaPop = document.getElementById("natashaDialog");

function natashaOpen() {
  if (natashaPop) {
    natashaPop.show();
  }
}

function natashaClose() {
  if (natashaPop) {
    natashaPop.close();
  }
}

let wandaPop = document.getElementById("wandaDialog");

function wandaOpen() {
  if (wandaPop) {
    wandaPop.show();
  }
}

function wandaClose() {
  if (wandaPop) {
    wandaPop.close();
  }
}

let visionPop = document.getElementById("visionDialog");

function visionOpen() {
  if (visionPop) {
    visionPop.show();
  }
}

function visionClose() {
  if (visionPop) {
    visionPop.close();
  }
}

let yelenaPop = document.getElementById("yelenaDialog");

function yelenaOpen() {
  if (yelenaPop) {
    yelenaPop.show();
  }
}

function yelenaClose() {
  if (yelenaPop) {
    yelenaPop.close();
  }
}

let marcSpectorPop = document.getElementById("marcSpectorDialog");

function marcSpectorOpen() {
  if (marcSpectorPop) {
    marcSpectorPop.show();
  }
}

function marcSpectorClose() {
  if (marcSpectorPop) {
    marcSpectorPop.close();
  }
}

let khonshuPop = document.getElementById("khonshuDialog");

function khonshuOpen() {
  if (khonshuPop) {
    khonshuPop.show();
  }
}

function khonshuClose() {
  if (khonshuPop) {
    khonshuPop.close();
  }
}

let laylaPop = document.getElementById("laylaDialog");

function laylaOpen() {
  if (laylaPop) {
    laylaPop.show();
  }
}

function laylaClose() {
  if (laylaPop) {
    laylaPop.close();
  }
}

let namoraPop = document.getElementById("namoraDialog");

function namoraOpen() {
  if (namoraPop) {
    namoraPop.show();
  }
}

function namoraClose() {
  if (namoraPop) {
    namoraPop.close();
  }
}

let namorPop = document.getElementById("namorDialog");

function namorOpen() {
  if (namorPop) {
    namorPop.show();
  }
}

function namorClose() {
  if (namorPop) {
    namorPop.close();
  }
}

let attumaPop = document.getElementById("attumaDialog");

function attumaOpen() {
  if (attumaPop) {
    attumaPop.show();
  }
}

function attumaClose() {
  if (attumaPop) {
    attumaPop.close();
  }
}

let shangChiPop = document.getElementById("shangChiDialog");

function shangChiOpen() {
  if (shangChiPop) {
    shangChiPop.show();
  }
}

function shangChiClose() {
  if (shangChiPop) {
    shangChiPop.close();
  }
}

let katyPop = document.getElementById("katyDialog");

function katyOpen() {
  if (katyPop) {
    katyPop.show();
  }
}

function katyClose() {
  if (katyPop) {
    katyPop.close();
  }
}

let xialingPop = document.getElementById("xialingDialog");

function xialingOpen() {
  if (xialingPop) {
    xialingPop.show();
  }
}

function xialingClose() {
  if (xialingPop) {
    xialingPop.close();
  }
}

let mordoPop = document.getElementById("mordoDialog");

function mordoOpen() {
  if (mordoPop) {
    mordoPop.show();
  }
}

function mordoClose() {
  if (mordoPop) {
    mordoPop.close();
  }
}

let kaeciliusPop = document.getElementById("kaeciliusDialog");

function kaeciliusOpen() {
  if (kaeciliusPop) {
    kaeciliusPop.show();
  }
}

function kaeciliusClose() {
  if (kaeciliusPop) {
    kaeciliusPop.close();
  }
}

let tchallaPop = document.getElementById("tchallaDialog");

function tchallaOpen() {
  if (tchallaPop) {
    tchallaPop.show();
  }
}

function tchallaClose() {
  if (tchallaPop) {
    tchallaPop.close();
  }
}

let killmongerPop = document.getElementById("killmongerDialog");

function killmongerOpen() {
  if (killmongerPop) {
    killmongerPop.show();
  }
}

function killmongerClose() {
  if (killmongerPop) {
    killmongerPop.close();
  }
}

let shuriPop = document.getElementById("shuriDialog");

function shuriOpen() {
  if (shuriPop) {
    shuriPop.show();
  }
}

function shuriClose() {
  if (shuriPop) {
    shuriPop.close();
  }
}
let ramondaPop = document.getElementById("ramondaDialog");

function ramondaOpen() {
  if (ramondaPop) {
    ramondaPop.show();
  }
}

function ramondaClose() {
  if (ramondaPop) {
    ramondaPop.close();
  }
}

let okoyePop = document.getElementById("okoyeDialog");

function okoyeOpen() {
  if (okoyePop) {
    okoyePop.show();
  }
}

function okoyeClose() {
  if (okoyePop) {
    okoyePop.close();
  }
}
let nakiaPop = document.getElementById("nakiaDialog");

function nakiaOpen() {
  if (nakiaPop) {
    nakiaPop.show();
  }
}

function nakiaClose() {
  if (nakiaPop) {
    nakiaPop.close();
  }
}
let mbakuPop = document.getElementById("mbakuDialog");

function mbakuOpen() {
  if (mbakuPop) {
    mbakuPop.show();
  }
}

function mbakuClose() {
  if (mbakuPop) {
    mbakuPop.close();
  }
}
let ayoPop = document.getElementById("ayoDialog");

function ayoOpen() {
  if (ayoPop) {
    ayoPop.show();
  }
}

function ayoClose() {
  if (ayoPop) {
    ayoPop.close();
  }
}
let anekaPop = document.getElementById("anekaDialog");

function anekaOpen() {
  if (anekaPop) {
    anekaPop.show();
  }
}

function anekaClose() {
  if (anekaPop) {
    anekaPop.close();
  }
}

let thorPop = document.getElementById("thorDialog");

function thorOpen() {
  if (thorPop) {
    thorPop.show();
  }
}

function thorClose() {
  if (thorPop) {
    thorPop.close();
  }
}

let lokiPop = document.getElementById("lokiDialog");

function lokiOpen() {
  if (lokiPop) {
    lokiPop.show();
  }
}

function lokiClose() {
  if (lokiPop) {
    lokiPop.close();
  }
}

let odinPop = document.getElementById("odinDialog");

function odinOpen() {
  if (odinPop) {
    odinPop.show();
  }
}

function odinClose() {
  if (odinPop) {
    odinPop.close();
  }
}

let friggaPop = document.getElementById("friggaDialog");

function friggaOpen() {
  if (friggaPop) {
    friggaPop.show();
  }
}

function friggaClose() {
  if (friggaPop) {
    friggaPop.close();
  }
}

let heimdallPop = document.getElementById("heimdallDialog");

function heimdallOpen() {
  if (heimdallPop) {
    heimdallPop.show();
  }
}

function heimdallClose() {
  if (heimdallPop) {
    heimdallPop.close();
  }
}

let valkyriePop = document.getElementById("valkyrieDialog");

function valkyrieOpen() {
  if (valkyriePop) {
    valkyriePop.show();
  }
}

function valkyrieClose() {
  if (valkyriePop) {
    valkyriePop.close();
  }
}

let helaPop = document.getElementById("helaDialog");

function helaOpen() {
  if (helaPop) {
    helaPop.show();
  }
}

function helaClose() {
  if (helaPop) {
    helaPop.close();
  }
}
let surturPop = document.getElementById("surturDialog");

function surturOpen() {
  if (surturPop) {
    surturPop.show();
  }
}

function surturClose() {
  if (surturPop) {
    surturPop.close();
  }
}
let janePop = document.getElementById("janeDialog");

function janeOpen() {
  if (janePop) {
    janePop.show();
  }
}

function janeClose() {
  if (janePop) {
    janePop.close();
  }
}
let laufeyPop = document.getElementById("laufeyDialog");

function laufeyOpen() {
  if (laufeyPop) {
    laufeyPop.show();
  }
}

function laufeyClose() {
  if (laufeyPop) {
    laufeyPop.close();
  }
}
let korgPop = document.getElementById("korgDialog");

function korgOpen() {
  if (korgPop) {
    korgPop.show();
  }
}

function korgClose() {
  if (korgPop) {
    korgPop.close();
  }
}
let sylviePop = document.getElementById("sylvieDialog");

function sylvieOpen() {
  if (sylviePop) {
    sylviePop.show();
  }
}

function sylvieClose() {
  if (sylviePop) {
    sylviePop.close();
  }
}
let tvaLokiPop = document.getElementById("tvaLokiDialog");

function tvaLokiOpen() {
  if (tvaLokiPop) {
    tvaLokiPop.show();
  }
}

function tvaLokiClose() {
  if (tvaLokiPop) {
    tvaLokiPop.close();
  }
}
let timeKeepersPop = document.getElementById("timeKeepersDialog");

function timeKeepersOpen() {
  if (timeKeepersPop) {
    timeKeepersPop.show();
  }
}

function timeKeepersClose() {
  if (timeKeepersPop) {
    timeKeepersPop.close();
  }
}
let timelyPop = document.getElementById("timelyDialog");

function timelyOpen() {
  if (timelyPop) {
    timelyPop.show();
  }
}

function timelyClose() {
  if (timelyPop) {
    timelyPop.close();
  }
}
let heWhoRemainsPop = document.getElementById("heWhoRemainsDialog");

function heWhoRemainsOpen() {
  if (heWhoRemainsPop) {
    heWhoRemainsPop.show();
  }
}

function heWhoRemainsClose() {
  if (heWhoRemainsPop) {
    heWhoRemainsPop.close();
  }
}
let missMinutesPop = document.getElementById("missMinutesDialog");

function missMinutesOpen() {
  if (missMinutesPop) {
    missMinutesPop.show();
  }
}

function missMinutesClose() {
  if (missMinutesPop) {
    missMinutesPop.close();
  }
}
let caseyPop = document.getElementById("caseyDialog");

function caseyOpen() {
  if (caseyPop) {
    caseyPop.show();
  }
}

function caseyClose() {
  if (caseyPop) {
    caseyPop.close();
  }
}
let mobiusPop = document.getElementById("mobiusDialog");

function mobiusOpen() {
  if (mobiusPop) {
    mobiusPop.show();
  }
}

function mobiusClose() {
  if (mobiusPop) {
    mobiusPop.close();
  }
}
let obPop = document.getElementById("obDialog");

function obOpen() {
  if (obPop) {
    obPop.show();
  }
}

function obClose() {
  if (obPop) {
    obPop.close();
  }
}
let renslayerPop = document.getElementById("renslayerDialog");

function renslayerOpen() {
  if (renslayerPop) {
    renslayerPop.show();
  }
}

function renslayerClose() {
  if (renslayerPop) {
    renslayerPop.close();
  }
}
let redSkullPop = document.getElementById("redSkullDialog");

function redSkullOpen() {
  if (redSkullPop) {
    redSkullPop.show();
  }
}

function redSkullClose() {
  if (redSkullPop) {
    redSkullPop.close();
  }
}
let soulStonePop = document.getElementById("soulStoneDialog");

function soulStoneOpen() {
  if (soulStonePop) {
    soulStonePop.show();
  }
}

function soulStoneClose() {
  if (soulStonePop) {
    soulStonePop.close();
  }
}
let gamoraVormirPop = document.getElementById("gamoraVormirDialog");

function gamoraVormirOpen() {
  if (gamoraVormirPop) {
    gamoraVormirPop.show();
  }
}

function gamoraVormirClose() {
  if (gamoraVormirPop) {
    gamoraVormirPop.close();
  }
}
let natashaVormirPop = document.getElementById("natashaVormirDialog");

function natashaVormirOpen() {
  if (natashaVormirPop) {
    natashaVormirPop.show();
  }
}

function natashaVormirClose() {
  if (natashaVormirPop) {
    natashaVormirPop.close();
  }
}
let thanosPop = document.getElementById("thanosDialog");

function thanosOpen() {
  if (thanosPop) {
    thanosPop.show();
  }
}

function thanosClose() {
  if (thanosPop) {
    thanosPop.close();
  }
}
let peterQuillPop = document.getElementById("peterQuillDialog");

function peterQuillOpen() {
  if (peterQuillPop) {
    peterQuillPop.show();
  }
}

function peterQuillClose() {
  if (peterQuillPop) {
    peterQuillPop.close();
  }
}
let gamoraPop = document.getElementById("gamoraDialog");

function gamoraOpen() {
  if (gamoraPop) {
    gamoraPop.show();
  }
}

function gamoraClose() {
  if (gamoraPop) {
    gamoraPop.close();
  }
}
let grootPop = document.getElementById("grootDialog");

function grootOpen() {
  if (grootPop) {
    grootPop.show();
  }
}

function grootClose() {
  if (grootPop) {
    grootPop.close();
  }
}
let rocketPop = document.getElementById("rocketDialog");

function rocketOpen() {
  if (rocketPop) {
    rocketPop.show();
  }
}

function rocketClose() {
  if (rocketPop) {
    rocketPop.close();
  }
}
let mantisPop = document.getElementById("mantisDialog");

function mantisOpen() {
  if (mantisPop) {
    mantisPop.show();
  }
}

function mantisClose() {
  if (mantisPop) {
    mantisPop.close();
  }
}
let draxPop = document.getElementById("draxDialog");

function draxOpen() {
  if (draxPop) {
    draxPop.show();
  }
}

function draxClose() {
  if (draxPop) {
    draxPop.close();
  }
}
let yonduPop = document.getElementById("yonduDialog");

function yonduOpen() {
  if (yonduPop) {
    yonduPop.show();
  }
}

function yonduClose() {
  if (yonduPop) {
    yonduPop.close();
  }
}
let kraglinPop = document.getElementById("kraglinDialog");

function kraglinOpen() {
  if (kraglinPop) {
    kraglinPop.show();
  }
}

function kraglinClose() {
  if (kraglinPop) {
    kraglinPop.close();
  }
}
let nebulaPop = document.getElementById("mantisDialog");

function nebulaOpen() {
  if (nebulaPop) {
    nebulaPop.show();
  }
}

function nebulaClose() {
  if (nebulaPop) {
    nebulaPop.close();
  }
}
let ronanPop = document.getElementById("ronanDialog");

function ronanOpen() {
  if (ronanPop) {
    ronanPop.show();
  }
}

function ronanClose() {
  if (ronanPop) {
    ronanPop.close();
  }
}
let powerStonePop = document.getElementById("powerStoneDialog");

function powerStoneOpen() {
  if (powerStonePop) {
    powerStonePop.show();
  }
}

function powerStoneClose() {
  if (powerStonePop) {
    powerStonePop.close();
  }
}
