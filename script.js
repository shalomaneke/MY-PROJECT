document.querySelectorAll('.remove-btn').forEach(button => {
  button.addEventListener('click', () => {
    button.closest('.cart-item').remove();
    // Optionally: update total
  });
});
