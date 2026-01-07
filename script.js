const humburger = document.querySelector('.humburger');
const Navlinks = document.querySelector('.Navlinks');
const close = document.querySelector('.close');
const serviceBtn = document.getElementById("serviceBtn");
const serviceDropdown = document.getElementById("serviceDropdown");
const serviceIcon = document.getElementById("serviceIcon");

let isOpen = false;

humburger.addEventListener('click', () => {
    Navlinks.classList.remove('hidden');
    humburger.classList.add('hidden');
    close.classList.remove('hidden');
})


close.addEventListener('click', () => {
    Navlinks.classList.add('hidden');
    humburger.classList.remove('hidden');
    close.classList.add('hidden');

     isOpen = false;
  serviceDropdown.classList.add(
    "opacity-0",
    "scale-95",
    "-translate-y-3",
    "pointer-events-none"
  );
  serviceIcon.classList.remove("rotate-180");
})


serviceBtn.addEventListener("click", () => {
  isOpen = !isOpen;

  if (isOpen) {
    serviceDropdown.classList.remove(
      "opacity-0",
      "scale-95",
      "-translate-y-3",
      "pointer-events-none"
    );
    serviceDropdown.classList.add("opacity-100", "scale-100", "translate-y-0");

    serviceIcon.classList.add("rotate-180");
  } else {
    serviceDropdown.classList.add(
      "opacity-0",
      "scale-95",
      "-translate-y-3",
      "pointer-events-none"
    );
    serviceDropdown.classList.remove("opacity-100", "scale-100", "translate-y-0");

    serviceIcon.classList.remove("rotate-180");
  }
});

