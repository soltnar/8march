(function () {
  var reasons = [
    "Потому что с тобой я чувствую себя дома",
    "Потому что твоя улыбка делает мой день лучше",
    "Потому что ты умеешь поддержать",
    "Потому что ты невероятно добрая",
    "Потому что рядом с тобой спокойно",
    "Потому что ты заботишься о нашей семье",
    "Потому что ты лучшая мама для Дани и Миши",
    "Потому что ты умеешь радоваться мелочам",
    "Потому что с тобой интересно даже молчать",
    "Потому что ты веришь в меня",
    "Потому что ты понимаешь меня без слов",
    "Потому что ты сильная",
    "Потому что ты нежная",
    "Потому что ты терпеливая",
    "Потому что ты создаёшь уют",
    "Потому что наш дом тёплый благодаря тебе",
    "Потому что ты умеешь поддерживать",
    "Потому что ты радуешься нашим успехам",
    "Потому что ты любишь по-настоящему",
    "Потому что ты делаешь меня лучше",
    "Потому что ты умеешь прощать",
    "Потому что ты заботишься о детях",
    "Потому что ты всегда рядом",
    "Потому что ты искренняя",
    "Потому что ты настоящая",
    "Потому что ты красиво смеёшься",
    "Потому что ты красивая",
    "Потому что у тебя доброе сердце",
    "Потому что ты мудрая",
    "Потому что с тобой легко мечтать",
    "Потому что с тобой хочется строить будущее",
    "Потому что ты понимаешь меня",
    "Потому что ты терпишь мои недостатки",
    "Потому что ты вдохновляешь",
    "Потому что ты верная",
    "Потому что ты заботливая",
    "Потому что ты делаешь нашу семью счастливой",
    "Потому что ты создаёшь тепло",
    "Потому что ты всегда думаешь о нас",
    "Потому что ты невероятная женщина",
    "Потому что ты умеешь любить глубоко",
    "Потому что ты подарила мне нашу семью",
    "Потому что ты подарила мне Даню",
    "Потому что ты подарила мне Мишу",
    "Потому что с тобой я счастлив",
    "Потому что с тобой жизнь имеет смысл",
    "Потому что ты моя судьба",
    "Потому что ты мой самый близкий человек",
    "Потому что я люблю тебя",
    "Потому что ты есть в моей жизни"
  ];

  function byId(id) {
    return document.getElementById(id);
  }

  function pluralizeRu(value, one, few, many) {
    var abs = Math.abs(value) % 100;
    var last = abs % 10;
    if (abs > 10 && abs < 20) return many;
    if (last > 1 && last < 5) return few;
    if (last === 1) return one;
    return many;
  }

  var showReasonBtn = byId("showReason");
  var reasonBox = byId("reasonBox");
  var reasonCount = byId("reasonCount");
  var reasonIndex = 0;

  if (showReasonBtn && reasonBox && reasonCount) {
    showReasonBtn.addEventListener("click", function () {
      reasonBox.style.opacity = "0";
      reasonBox.style.transform = "translateY(8px)";
      reasonBox.style.transition = "all 0.28s ease";

      setTimeout(function () {
        reasonBox.textContent = reasons[reasonIndex];
        reasonCount.textContent = "Причина " + (reasonIndex + 1) + " из " + reasons.length;
        reasonBox.style.opacity = "1";
        reasonBox.style.transform = "translateY(0)";
        reasonIndex = (reasonIndex + 1) % reasons.length;
      }, 130);
    });
  }

  var startDate = new Date(2005, 10, 21, 0, 0, 0);
  var yearsEl = byId("years");
  var daysEl = byId("days");
  var hoursEl = byId("hours");
  var minutesEl = byId("minutes");
  var secondsEl = byId("seconds");

  var yearsLabelEl = byId("yearsLabel");
  var daysLabelEl = byId("daysLabel");
  var hoursLabelEl = byId("hoursLabel");
  var minutesLabelEl = byId("minutesLabel");
  var secondsLabelEl = byId("secondsLabel");

  function updateCounter() {
    var now = new Date();

    var years = now.getFullYear() - startDate.getFullYear();
    var anniversary = new Date(startDate);
    anniversary.setFullYear(startDate.getFullYear() + years);

    if (anniversary > now) {
      years -= 1;
      anniversary.setFullYear(startDate.getFullYear() + years);
    }

    var diffMs = now - anniversary;
    var diffSec = Math.floor(diffMs / 1000);
    var days = Math.floor(diffSec / 86400);
    var hours = Math.floor((diffSec % 86400) / 3600);
    var minutes = Math.floor((diffSec % 3600) / 60);
    var seconds = diffSec % 60;

    if (yearsEl) yearsEl.textContent = years;
    if (daysEl) daysEl.textContent = days;
    if (hoursEl) hoursEl.textContent = hours;
    if (minutesEl) minutesEl.textContent = minutes;
    if (secondsEl) secondsEl.textContent = seconds;

    if (yearsLabelEl) yearsLabelEl.textContent = pluralizeRu(years, "год", "года", "лет");
    if (daysLabelEl) daysLabelEl.textContent = pluralizeRu(days, "день", "дня", "дней");
    if (hoursLabelEl) hoursLabelEl.textContent = pluralizeRu(hours, "час", "часа", "часов");
    if (minutesLabelEl) minutesLabelEl.textContent = pluralizeRu(minutes, "минута", "минуты", "минут");
    if (secondsLabelEl) secondsLabelEl.textContent = pluralizeRu(seconds, "секунда", "секунды", "секунд");
  }

  if (yearsEl && daysEl && hoursEl && minutesEl && secondsEl) {
    updateCounter();
    setInterval(updateCounter, 1000);
  }

  var heartsLayer = byId("hearts");
  function createHeart() {
    if (!heartsLayer) return;
    var heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = Math.random() > 0.3 ? "❤" : "💗";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 12 + Math.random() * 18 + "px";
    heart.style.animationDuration = 5 + Math.random() * 6 + "s";
    heartsLayer.appendChild(heart);

    setTimeout(function () {
      if (heart && heart.parentNode) heart.parentNode.removeChild(heart);
    }, 11500);
  }
  setInterval(createHeart, 420);

  var musicToggle = byId("musicToggle");
  var bgMusic = byId("bgMusic");
  var musicOn = false;

  function setMusicButtonText() {
    if (!musicToggle) return;
    musicToggle.textContent = musicOn ? "Выключить музыку" : "Включить музыку";
  }

  if (musicToggle && bgMusic) {
    musicToggle.addEventListener("click", function () {
      if (!musicOn) {
        var playPromise = bgMusic.play();
        if (playPromise && playPromise.catch) {
          playPromise
            .then(function () {
              musicOn = true;
              setMusicButtonText();
            })
            .catch(function () {
              alert("Не найден файл sunrise-cafe.mp3. Добавьте его в корень проекта рядом с index.html.");
            });
          return;
        }

        musicOn = true;
        setMusicButtonText();
        return;
      }

      bgMusic.pause();
      musicOn = false;
      setMusicButtonText();
    });

    bgMusic.addEventListener("ended", function () {
      musicOn = false;
      setMusicButtonText();
    });

    bgMusic.addEventListener("error", function () {
      musicOn = false;
      setMusicButtonText();
    });
  }

  var carouselFiles = [
    "./photo/DSC00133.JPG",
    "./photo/DSC00467.JPG",
    "./photo/DSC00622.JPG",
    "./photo/IMG_1250.JPG",
    "./photo/IMG_2023.JPG",
    "./photo/IMG_2046.JPG",
    "./photo/IMG_5509.JPG",
    "./photo/IMG_0558.heic",
    "./photo/IMG_6749.HEIC",
    "./photo/IMG_6835.HEIC",
    "./photo/IMG_8976.HEIC"
  ];

  var carouselImage = byId("carouselImage");
  var prevPhotoBtn = byId("prevPhoto");
  var nextPhotoBtn = byId("nextPhoto");
  var dotsWrap = byId("carouselDots");
  var caption = byId("carouselCaption");
  var carouselRoot = byId("photoCarousel");
  var activePhotoIndex = 0;
  var autoplayTimer = null;
  var autoplayDelayMs = 4500;
  var swipeStartX = 0;
  var swipeEndX = 0;

  function updateCarousel(index) {
    if (!carouselImage || !dotsWrap) return;
    activePhotoIndex = (index + carouselFiles.length) % carouselFiles.length;
    carouselImage.src = carouselFiles[activePhotoIndex];
    carouselImage.alt = "Наше фото " + (activePhotoIndex + 1);
    if (caption) {
      caption.textContent = "Фото " + (activePhotoIndex + 1) + " из " + carouselFiles.length;
    }

    var dots = dotsWrap.querySelectorAll(".carousel-dot");
    for (var i = 0; i < dots.length; i++) {
      dots[i].classList.toggle("active", i === activePhotoIndex);
    }
  }

  function restartAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
    autoplayTimer = setInterval(function () {
      updateCarousel(activePhotoIndex + 1);
    }, autoplayDelayMs);
  }

  if (carouselImage && prevPhotoBtn && nextPhotoBtn && dotsWrap && carouselRoot && carouselFiles.length > 0) {
    carouselFiles.forEach(function (_, idx) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot" + (idx === 0 ? " active" : "");
      dot.setAttribute("aria-label", "Открыть фото " + (idx + 1));
      dot.addEventListener("click", function () {
        updateCarousel(idx);
        restartAutoplay();
      });
      dotsWrap.appendChild(dot);
    });

    updateCarousel(0);

    prevPhotoBtn.addEventListener("click", function () {
      updateCarousel(activePhotoIndex - 1);
      restartAutoplay();
    });

    nextPhotoBtn.addEventListener("click", function () {
      updateCarousel(activePhotoIndex + 1);
      restartAutoplay();
    });

    carouselImage.addEventListener("error", function () {
      updateCarousel(activePhotoIndex + 1);
    });

    carouselRoot.addEventListener("touchstart", function (event) {
      swipeStartX = event.changedTouches[0].screenX;
    });

    carouselRoot.addEventListener("touchend", function (event) {
      swipeEndX = event.changedTouches[0].screenX;
      if (Math.abs(swipeEndX - swipeStartX) < 40) return;
      if (swipeEndX < swipeStartX) {
        updateCarousel(activePhotoIndex + 1);
      } else {
        updateCarousel(activePhotoIndex - 1);
      }
      restartAutoplay();
    });

    restartAutoplay();
  }
})();
