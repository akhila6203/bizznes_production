const sliderWrapper =
  document.querySelector(".slider-wrapper");

const slides =
  document.querySelectorAll(".hero-slide");

const nextBtn =
  document.querySelector(".next");

const prevBtn =
  document.querySelector(".prev");


// ===== CLONE FIRST SLIDE =====

const firstClone =
  slides[0].cloneNode(true);

sliderWrapper.appendChild(firstClone);


// ===== VARIABLES =====

let currentIndex = 0;

const totalSlides =
  document.querySelectorAll(".hero-slide").length;


// ===== UPDATE SLIDER =====

function updateSlider(){

  sliderWrapper.style.transform =
    `translateX(-${currentIndex * 100}%)`;

}


// ===== NEXT SLIDE =====

function nextSlide(){

  // STOP EXTRA MOVE

  if(currentIndex >= totalSlides - 1){
    return;
  }

  currentIndex++;

  sliderWrapper.style.transition =
    "transform 0.8s ease-in-out";

  updateSlider();

}


// ===== PREV SLIDE =====

function prevSlide(){

  // FIRST SLIDE

  if(currentIndex <= 0){

    currentIndex = totalSlides - 2;

    sliderWrapper.style.transition =
      "none";

    updateSlider();

    setTimeout(()=>{

      sliderWrapper.style.transition =
        "transform 0.8s ease-in-out";

    },20);

  }

  else{

    currentIndex--;

    updateSlider();

  }

}


// ===== NEXT BUTTON =====

nextBtn.addEventListener("click", ()=>{

  nextSlide();

});


// ===== PREV BUTTON =====

prevBtn.addEventListener("click", ()=>{

  prevSlide();

});


// ===== AUTO SLIDE =====

setInterval(()=>{

  nextSlide();

},4000);


// ===== LOOP FIX =====

sliderWrapper.addEventListener(
  "transitionend",

  ()=>{

    // DUPLICATE SLIDE

    if(currentIndex === totalSlides - 1){

      setTimeout(()=>{

        sliderWrapper.style.transition =
          "none";

        currentIndex = 0;

        updateSlider();

        setTimeout(()=>{

          sliderWrapper.style.transition =
            "transform 0.8s ease-in-out";

        },20);

      },200);

    }

  }

);
