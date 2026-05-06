// CHECK PAGE PATH

const isServicePage =
  window.location.pathname.includes("/services/");

// BASE PATH

const basePath = isServicePage ? "../" : "";


// ================= HEADER =================

fetch(`${basePath}components/header.html`)

.then((res) => res.text())

.then((data) => {

  document.getElementById("header").innerHTML = data;

  // ===== SELECT ELEMENTS =====

  const menuToggle =
    document.getElementById("menuToggle");

  const navbar =
    document.getElementById("navbar");

  const overlay =
    document.getElementById("overlay");

  const closeMenu =
    document.getElementById("closeMenu");

  const dropdownBtn =
    document.querySelector(".dropdown-btn");

  const dropdownMenu =
    document.querySelector(".dropdown-menu");

  // ===== OPEN MENU =====

  if(menuToggle){

    menuToggle.addEventListener("click", () => {

      navbar.classList.add("active");

      overlay.classList.add("active");

    });

  }

  // ===== CLOSE MENU =====

  if(closeMenu){

    closeMenu.addEventListener("click", () => {

      navbar.classList.remove("active");

      overlay.classList.remove("active");

    });

  }

  // ===== OVERLAY CLOSE =====

  if(overlay){

    overlay.addEventListener("click", () => {

      navbar.classList.remove("active");

      overlay.classList.remove("active");

    });

  }

  // ===== MOBILE DROPDOWN =====

  if(dropdownBtn){

    dropdownBtn.addEventListener("click", (e) => {

      if(window.innerWidth <= 768){

        e.preventDefault();

        dropdownMenu.classList.toggle("show");

      }

    });

  }

});


// ================= FOOTER =================

fetch(`${basePath}components/footer.html`)

.then((res) => res.text())

.then((data) => {

  document.getElementById("footer").innerHTML = data;

});