document.addEventListener("DOMContentLoaded", function () {
    const totalEvents = 4;

    for (let i = 1; i <= totalEvents; i++) {
        const eventEl = document.querySelector(`.event-${i}`);
        const popupEl = document.querySelector(`.popup-${i}`);
        const popupContent = popupEl ? popupEl.querySelector('.popup-content') : null;
        const mediaQuery = window.matchMedia('(max-width: 786px)');

        if (eventEl && popupEl && popupContent) {
            eventEl.addEventListener("click", function () {
                const isVisible = popupEl.style.display === "block";

                if (isVisible) {
                    popupEl.style.display = "none";
                    return;
                }

                // Step 1: Make popup visible but hide content (scale 0)
                popupEl.style.display = "block";
                popupContent.style.transition = "none";
                popupContent.style.transform = "scale(0)";

                // Step 2: Wait for it to render, then measure and animate
                requestAnimationFrame(() => {
                    const eventRect = eventEl.getBoundingClientRect();
                    const popupRect = popupContent.getBoundingClientRect();

                    let originX = "50%";
                    let originY = "50%";

                    if (mediaQuery.matches) {
                        // Mobile: compute origin based on click position
                        originX = ((eventRect.left + eventRect.width / 2) - popupRect.left) / popupRect.width * 100 + "%";
                        originY = ((eventRect.top + eventRect.height / 2) - popupRect.top) / popupRect.height * 100 + "%";
                    }

                    popupContent.style.transformOrigin = `${originX} ${originY}`;

                    // Step 3: Animate scale
                    requestAnimationFrame(() => {
                        popupContent.style.transition = "transform 0.3s ease-in";
                        popupContent.style.transform = mediaQuery.matches ? "scale(1.4) rotateX(360deg)" : "scale(2) rotate(360deg)";
                    });
                });
            });

            popupEl.addEventListener("click", function () {
                popupEl.style.display = "none";
            });
        }
    }
});