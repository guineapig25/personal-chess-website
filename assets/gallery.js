const lightbox = document.querySelector("#lightbox");

if (lightbox && typeof lightbox.showModal === "function") {
  const photo = lightbox.querySelector("img");
  const caption = lightbox.querySelector("#photo-caption");
  const original = lightbox.querySelector("#original-photo");
  const previous = lightbox.querySelector("#previous-photo");
  const next = lightbox.querySelector("#next-photo");
  let photos = [];
  let currentIndex = 0;
  let opener;

  function showPhoto(index) {
    const link = photos[index];
    if (!link) return;

    currentIndex = index;
    photo.src = link.href;
    photo.alt = link.querySelector("img").alt;
    caption.textContent = `${photo.alt} (${index + 1} of ${photos.length})`;
    original.href = link.href;
    previous.disabled = index === 0;
    next.disabled = index === photos.length - 1;
  }

  for (const gallery of document.querySelectorAll("[data-gallery]")) {
    gallery.addEventListener("click", (event) => {
      const link = event.target.closest("a");
      if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey || event.button !== 0) return;

      event.preventDefault();
      opener = link;
      photos = Array.from(gallery.querySelectorAll("a"));
      showPhoto(photos.indexOf(link));
      lightbox.showModal();
    });
  }

  previous.addEventListener("click", () => showPhoto(currentIndex - 1));
  next.addEventListener("click", () => showPhoto(currentIndex + 1));
  lightbox.querySelector("#close-photo").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("close", () => opener?.focus());
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showPhoto(currentIndex - 1);
    if (event.key === "ArrowRight") showPhoto(currentIndex + 1);
  });
}
