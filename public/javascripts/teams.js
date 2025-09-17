document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.filter-buttons button');
  const memberCards = document.querySelectorAll('.member-card');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const selectedRole = button.textContent.trim().toLowerCase();

      memberCards.forEach(card => {
        const role = card.querySelector('.role').textContent.trim().toLowerCase();

        if (selectedRole === 'all' || role === selectedRole) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });

      // Optional: Add active class styling
      buttons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
    });
  });
});
