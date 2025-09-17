const burger = document.getElementById('hamburger');
const menuButton = document.getElementById("menu-button");
const menuIcon = document.getElementById("menu-icon");
const menuText = document.getElementById("menu-text");

menuButton.addEventListener('click', () => {
    burger.classList.toggle('hidden');
});



let isOpen = false;

menuButton.addEventListener("click", () => {
  isOpen = !isOpen;

  if (isOpen) {
    // Set to Cross (X)
    menuIcon.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" class="menu-icon" viewBox="0 0 20 20" fill="currentColor" width="24" height="24">
        <path fill-rule="evenodd"
          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
          clip-rule="evenodd"/>
      </svg>`;
    menuText.textContent = "Close";
  } else {
    // Set to Hamburger
    menuIcon.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" class="menu-icon" viewBox="0 0 20 20" fill="currentColor" width="24" height="24">
        <path fill-rule="evenodd"
          d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
          clip-rule="evenodd"/>
      </svg>`;
    menuText.textContent = "Menu";
  }
});
