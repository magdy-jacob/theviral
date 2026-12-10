function loadCalendly() {
    if (!document.querySelector('script[src*="calendly"]')) {
        var s = document.createElement('script');
        s.src = 'https://assets.calendly.com/assets/external/widget.js';
        s.async = true;
        document.head.appendChild(s);
    }
}
document.querySelectorAll('a[href*="calendly.com"]').forEach(function (a) {
    a.addEventListener('mouseenter', loadCalendly, { once: true });
    a.addEventListener('touchstart', loadCalendly, { once: true });
});


(function () {
    const track = document.getElementById("cstTrack");
    const prevBtn = document.getElementById("cstPrev");
    const nextBtn = document.getElementById("cstNext");
    const dotsWrap = document.getElementById("cstDots");
    if (!track) return;

    const slides = Array.from(track.children);
    let index = 0;
    let autoplayTimer;

    slides.forEach((_, i) => {
        const dot = document.createElement("div");
        dot.className = "cst-dot" + (i === 0 ? " active" : "");
        dot.addEventListener("click", () => goTo(i));
        dotsWrap.appendChild(dot);
    });
    const dots = Array.from(dotsWrap.children);

    function update() {
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle("active", i === index));
    }

    function goTo(i) {
        index = (i + slides.length) % slides.length;
        update();
        resetAutoplay();
    }

    function next() {
        goTo(index + 1);
    }
    function prev() {
        goTo(index - 1);
    }

    function resetAutoplay() {
        clearInterval(autoplayTimer);
        autoplayTimer = setInterval(next, 6000);
    }

    nextBtn.addEventListener("click", next);
    prevBtn.addEventListener("click", prev);

    // Swipe support
    let startX = 0;
    let isDragging = false;
    track.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
    });
    track.addEventListener("touchend", (e) => {
        if (!isDragging) return;
        const diff = e.changedTouches[0].clientX - startX;
        if (diff > 50) prev();
        else if (diff < -50) next();
        isDragging = false;
    });

    update();
    resetAutoplay();
})();

function toggleMenu() {
    const nav = document.getElementById("navLinks");
    const btn = document.getElementById("hamburger");
    nav.classList.toggle("open");
    btn.classList.toggle("open");
}

// close menu on link click
document.querySelectorAll(".nav-links a").forEach((a) => {
    a.addEventListener("click", () => {
        document.getElementById("navLinks").classList.remove("open");
        document.getElementById("hamburger").classList.remove("open");
    });
});

// Video Lightbox Modal logic
const videoModal = document.getElementById("videoModal");
const videoModalContent = document.getElementById("videoModalContent");
const closeVideoModal = document.getElementById("closeVideoModal");
const videoCards = document.querySelectorAll(".video-ad-card");

function openModalWithVideo(src) {
    if (!src || !videoModalContent) return;
    videoModalContent.innerHTML = "";

    const isEmbed = src.includes("vimeo.com") || src.includes("youtube.com") || src.includes("youtu.be") || src.includes("google.com");
    if (isEmbed) {
        let embedSrc = src;
        const separator = embedSrc.includes("?") ? "&" : "?";

        if (!embedSrc.includes("autoplay=")) {
            embedSrc += separator + "autoplay=1";
        }

        if (!embedSrc.includes("playsinline=")) {
            embedSrc += "&playsinline=1";
        }

        const iframe = document.createElement("iframe");
        iframe.src = embedSrc;
        iframe.setAttribute(
            "allow",
            "autoplay; fullscreen; picture-in-picture; encrypted-media"
        );
        iframe.setAttribute("allowfullscreen", "");
        iframe.setAttribute("loading", "lazy");

        videoModalContent.appendChild(iframe);
    } else {
        const video = document.createElement("video");
        video.src = src;
        video.autoplay = true;
        video.controls = true;
        video.playsInline = true;
        videoModalContent.appendChild(video);
    }

    videoModal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    if (!videoModal) return;
    videoModal.classList.remove("active");
    document.body.style.overflow = "";
    setTimeout(() => {
        if (videoModalContent) videoModalContent.innerHTML = "";
    }, 250);
}

videoCards.forEach((card) => {
    card.addEventListener("click", function () {
        const videoSrc = this.getAttribute("data-video-src");
        openModalWithVideo(videoSrc);
    });
});

if (closeVideoModal) {
    closeVideoModal.addEventListener("click", closeModal);
}

if (videoModal) {
    videoModal.addEventListener("click", function (e) {
        if (e.target === videoModal) {
            closeModal();
        }
    });
}

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && videoModal && videoModal.classList.contains("active")) {
        closeModal();
    }
});

// SEE THE WORK - Horizontal Scroll & Drag Controls
(function () {
    const scrollGrid = document.querySelector(".video-ads-grid");
    const prevBtn = document.getElementById("videoScrollPrev");
    const nextBtn = document.getElementById("videoScrollNext");

    if (!scrollGrid) return;

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            const card = scrollGrid.querySelector(".video-ad-card");
            const step = card ? card.offsetWidth + 24 : 320;
            scrollGrid.scrollBy({ left: -step, behavior: "smooth" });
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            const card = scrollGrid.querySelector(".video-ad-card");
            const step = card ? card.offsetWidth + 24 : 320;
            scrollGrid.scrollBy({ left: step, behavior: "smooth" });
        });
    }

    // Drag-to-scroll with mouse
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    let hasMoved = false;

    scrollGrid.addEventListener("mousedown", (e) => {
        isDown = true;
        hasMoved = false;
        scrollGrid.classList.add("is-dragging");
        startX = e.pageX - scrollGrid.offsetLeft;
        scrollLeft = scrollGrid.scrollLeft;
    });

    window.addEventListener("mouseup", () => {
        if (!isDown) return;
        isDown = false;
        scrollGrid.classList.remove("is-dragging");
    });

    scrollGrid.addEventListener("mousemove", (e) => {
        if (!isDown) return;
        const x = e.pageX - scrollGrid.offsetLeft;
        const walk = (x - startX) * 1.5;
        if (Math.abs(walk) > 6) {
            hasMoved = true;
        }
        scrollGrid.scrollLeft = scrollLeft - walk;
    });

    // Prevent card click modal trigger when dragging
    scrollGrid.querySelectorAll(".video-ad-card").forEach((card) => {
        card.addEventListener(
            "click",
            (e) => {
                if (hasMoved) {
                    e.stopImmediatePropagation();
                    e.preventDefault();
                    hasMoved = false;
                }
            },
            true
        );
    });
})();

// Netlify Forms & Multi-File Upload Handling
const fileInput = document.getElementById("BrandAssets");
const fileLabel = document.getElementById("fileUploadLabel");
const fileList = document.getElementById("fileSelectedList");

const netlifyFileInputs = [
    document.getElementById("BrandAsset1"),
    document.getElementById("BrandAsset2"),
    document.getElementById("BrandAsset3"),
    document.getElementById("BrandAsset4"),
    document.getElementById("BrandAsset5")
];

const MAX_FILE_COUNT = 5;
const MAX_TOTAL_SIZE = 6 * 1024 * 1024; // 6 MB limit

function clearAllFileInputs() {
    if (fileInput) fileInput.value = "";
    netlifyFileInputs.forEach((input) => {
        if (input) input.value = "";
    });
    if (fileList) {
        fileList.innerHTML = "";
        fileList.style.display = "none";
    }
    if (fileLabel) fileLabel.classList.remove("has-files");
}

function syncFilesToNetlify(files) {
    // Clear all Netlify inputs first
    netlifyFileInputs.forEach((input) => {
        if (input) input.value = "";
    });

    if (!files || files.length === 0) {
        return true;
    }

    // 1. Validate file count (maximum 5 files)
    if (files.length > MAX_FILE_COUNT) {
        Swal.fire({
            icon: "warning",
            title: "Too Many Files",
            text: `You can upload a maximum of ${MAX_FILE_COUNT} files. Please select up to 5 files.`,
            confirmButtonColor: "#6d28d9"
        });
        clearAllFileInputs();
        return false;
    }

    // 2. Validate combined file size (maximum 6 MB)
    let totalSize = 0;
    for (let i = 0; i < files.length; i++) {
        totalSize += files[i].size;
    }

    if (totalSize > MAX_TOTAL_SIZE) {
        const sizeMb = (totalSize / (1024 * 1024)).toFixed(2);
        Swal.fire({
            icon: "warning",
            title: "Files Exceed Size Limit",
            text: `Total file size (${sizeMb} MB) exceeds the 6 MB limit. Please select smaller files or provide links in Creative References.`,
            confirmButtonColor: "#6d28d9"
        });
        clearAllFileInputs();
        return false;
    }

    // 3. Transfer each file to BrandAsset1..5 using DataTransfer API
    try {
        for (let i = 0; i < files.length; i++) {
            if (netlifyFileInputs[i]) {
                const dt = new DataTransfer();
                dt.items.add(files[i]);
                netlifyFileInputs[i].files = dt.files;
            }
        }
    } catch (err) {
        console.error("DataTransfer sync error:", err);
    }

    return true;
}

if (fileInput) {
    fileInput.addEventListener("change", function () {
        if (this.files && this.files.length > 0) {
            const isValid = syncFilesToNetlify(this.files);
            if (!isValid) return;

            fileList.innerHTML = "";
            fileList.style.display = "flex";
            Array.from(this.files).forEach((file) => {
                const item = document.createElement("div");
                item.className = "file-item";
                const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
                item.innerHTML = `<i class="fa-solid fa-paperclip"></i> <span>${file.name}</span> <small>(${sizeMb} MB)</small>`;
                fileList.appendChild(item);
            });
            if (fileLabel) fileLabel.classList.add("has-files");
        } else {
            clearAllFileInputs();
        }
    });
}

// Platform selection sync (Select All <-> Individual Items)
const selectAllPlatforms = document.getElementById("selectAllPlatforms");
const platformItems = document.querySelectorAll(".platform-item");

if (selectAllPlatforms) {
    selectAllPlatforms.addEventListener("change", function () {
        platformItems.forEach((item) => {
            item.checked = this.checked;
        });
    });

    platformItems.forEach((item) => {
        item.addEventListener("change", function () {
            const allChecked = Array.from(platformItems).every((cb) => cb.checked);
            selectAllPlatforms.checked = allChecked;
        });
    });
}

// Contact Form Submit Handler (Netlify Forms)
const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        // 1. Anti-spam Honeypot Check (Netlify bot-field)
        const botField = this.querySelector('input[name="bot-field"]');
        if (botField && botField.value.trim() !== "") {
            console.warn("Spam submission prevented.");
            return;
        }

        // 2. Validate Required Fields
        const fullNameEl = document.getElementById("FullName");
        const businessEmailEl = document.getElementById("BusinessEmail");
        const businessNameEl = document.getElementById("BusinessName");
        const websiteBusinessEl = document.getElementById("WebsiteBusiness");
        const whatProductEl = document.getElementById("Whatproduct");

        const fullName = fullNameEl ? fullNameEl.value.trim() : "";
        const businessEmail = businessEmailEl ? businessEmailEl.value.trim() : "";
        const businessName = businessNameEl ? businessNameEl.value.trim() : "";
        const websiteBusiness = websiteBusinessEl ? websiteBusinessEl.value.trim() : "";
        const whatProduct = whatProductEl ? whatProductEl.value.trim() : "";

        if (!fullName || !businessEmail || !businessName || !websiteBusiness || !whatProduct) {
            Swal.fire({
                icon: "warning",
                title: "Required Fields Missing",
                text: "Please fill in all required fields marked with *.",
                confirmButtonColor: "#6d28d9",
            });
            return;
        }

        // Email regex validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(businessEmail)) {
            Swal.fire({
                icon: "warning",
                title: "Invalid Email Address",
                text: "Please enter a valid business email address.",
                confirmButtonColor: "#6d28d9",
            });
            return;
        }

        // 3. File validation & sync (Max 5 files, combined size <= 6 MB)
        if (fileInput && fileInput.files && fileInput.files.length > 0) {
            const isValid = syncFilesToNetlify(fileInput.files);
            if (!isValid) return;
        } else {
            netlifyFileInputs.forEach((input) => {
                if (input) input.value = "";
            });
        }

        // 4. Construct FormData
        const formData = new FormData(this);

        // Ensure form-name is explicitly set for Netlify Forms
        formData.set("form-name", "ai-video-request");

        // Collect selected platforms (Optional)
        const selectedPlatforms = Array.from(
            document.querySelectorAll(".platform-item:checked")
        ).map((cb) => cb.value);

        const platformString = selectedPlatforms.length > 0 ? selectedPlatforms.join(", ") : "Not specified";
        formData.set("PreferredPlatform", platformString);

        // Backward compatibility for individual platform fields
        selectedPlatforms.forEach((platform, index) => {
            formData.set(`PreferredPlatform${index + 1}`, platform);
        });

        // 5. Submit Button State & Loading Alert
        const submitBtn = document.getElementById("submitFormBtn");
        if (submitBtn) submitBtn.disabled = true;

        Swal.fire({
            title: "Sending...",
            text: "Submitting your sample request to our team.",
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            },
        });

        // 6. Submit to Netlify Forms endpoint
        try {
            const response = await fetch("/", {
                method: "POST",
                body: formData
                // NOTE: Content-Type header must NOT be set manually so the browser sets the multipart boundary
            });

            if (!response.ok) {
                throw new Error(`Submission failed with HTTP status ${response.status}`);
            }

            // Success feedback
            Swal.fire({
                icon: "success",
                title: "Request Received!",
                text: "Your request was submitted successfully.",
                confirmButtonColor: "#6d28d9"
            });

            // Reset form, file inputs, file UI list, and platform checkboxes
            this.reset();
            clearAllFileInputs();
            document.querySelectorAll(".platform-item").forEach((cb) => {
                cb.checked = false;
            });
            const selectAll = document.getElementById("selectAllPlatforms");
            if (selectAll) selectAll.checked = false;

        } catch (error) {
            console.error("Netlify form submission error:", error);

            const isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
            const alertTitle = isLocal ? "Local Server Note (HTTP 405)" : "Submission Failed";
            const alertText = isLocal
                ? "Netlify Forms require Netlify's edge backend. Local static servers (such as VS Code Live Server on port 5500) only serve static files and do not accept POST requests (HTTP 405). Please deploy to Netlify to test real submissions, or use 'npx netlify dev' for local testing."
                : "We couldn't confirm your submission. Please try again or contact us directly.";

            // Error feedback (do NOT reset the form so user input is retained)
            Swal.fire({
                icon: "error",
                title: alertTitle,
                text: alertText,
                confirmButtonColor: "#6d28d9"
            });
        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }
    });
}

const langToggle = document.getElementById("lang-toggle");
const langFlag = document.getElementById("lang-flag");

if (langToggle) {
    langToggle.addEventListener("click", () => {
        window.location.href = "../ar/contact.html";
    });
}

const playBtn = document.getElementById("play-video");
const vimeoIframe = document.getElementById("vimeo-iframe");
const videoThumb = document.getElementById("video-thumb");

if (vimeoIframe) {
    let player = null;
    if (typeof Vimeo !== "undefined" && Vimeo.Player) {
        try {
            player = new Vimeo.Player(vimeoIframe);
        } catch (e) {
            console.error("Vimeo Player init error:", e);
        }
    }

    function playHeroVideo() {
        vimeoIframe.style.opacity = "1";
        vimeoIframe.style.pointerEvents = "auto";
        if (playBtn) playBtn.style.display = "none";
        if (videoThumb) videoThumb.style.display = "none";

        if (player) {
            player.play().catch(function (error) {
                console.error("Playback error:", error);
            });
        } else {
            let src = vimeoIframe.src;
            if (!src.includes("autoplay=1")) {
                vimeoIframe.src = src.replace("autoplay=0", "autoplay=1");
            }
        }
    }

    if (playBtn) {
        playBtn.addEventListener("click", playHeroVideo);
    }

    if (videoThumb) {
        videoThumb.style.cursor = "pointer";
        videoThumb.addEventListener("click", playHeroVideo);
    }
}