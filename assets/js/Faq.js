function toggleFaq(el) {
      const item = el.parentElement;
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((i) => {
        i.classList.remove("open");
        i.querySelector(".faq-toggle").textContent = "+";
      });
      if (!isOpen) {
        item.classList.add("open");
        el.querySelector(".faq-toggle").textContent = "−";
      }
    }