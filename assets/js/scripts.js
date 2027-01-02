document.addEventListener("DOMContentLoaded", function() {
  // Ambil semua elemen menu dari top menu
  const menuItems = document.querySelectorAll(".top-menu ul li a");

  // Tambahkan event listener untuk setiap elemen menu
  menuItems.forEach(function(item) {
    item.addEventListener("click", function(event) {
      // Hentikan aksi default dari link
      event.preventDefault();

      // Ambil target (id elemen tujuan) dari link yang diklik
      const targetId = item.getAttribute("href").substring(1);

      // Cari elemen dengan id yang sesuai
      const targetElement = document.getElementById(targetId);

      // Gulir ke elemen tersebut dengan efek smooth
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 50, // Sesuaikan dengan offset yang diinginkan
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
      }
    });
  });
});

// Ambil semua tombol "Read More"
document.documentElement.classList.add('js');
const readMoreButtons = document.querySelectorAll('.read-more-button');

// Loop melalui setiap tombol dan tambahkan event listener
readMoreButtons.forEach((button, index) => {
  button.setAttribute('aria-expanded', 'false');
  const desc = button.parentElement.querySelector('.experience-desc');
  if (desc) {
    if (!desc.id) desc.id = 'experience-desc-' + (index + 1);
    button.setAttribute('aria-controls', desc.id);
  }
  button.addEventListener('click', () => {
    const experienceDetails = button.parentElement;
    const icon = button.querySelector('i'); // Ambil elemen ikon di dalam tombol

    experienceDetails.classList.toggle('expanded'); // Toggle kelas 'expanded'
    const expanded = experienceDetails.classList.contains('expanded');
    button.setAttribute('aria-expanded', expanded ? 'true' : 'false');

    // Ubah ikon + label tanpa menghapus elemen ikon dari DOM
    if (icon) {
      icon.classList.toggle('fa-chevron-up', expanded);
      icon.classList.toggle('fa-chevron-down', !expanded);
    }
    button.childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
        node.textContent = expanded ? ' Read Less' : ' Read More';
      }
    });
  });
});


// Pada bagian JavaScript
const phrases = [
    'Tools Manager in SMKN 1 Kediri',
    'Data Scientist',
    'Cloud Architect & DevOps',
    'Owner of ikimukti.com'
];

let currentPhraseIndex = 0;
let currentPhrase = '';
let charIndex = 0;
let isTyping = true;
let typingSpeed = 100; // Kecepatan mengetik (dalam milidetik)

const typingText = document.getElementById('typing-text');
const typingCursor = document.getElementById('typing-cursor');

function typeText() {
    if (isTyping) {
        currentPhrase = phrases[currentPhraseIndex];
        const textToType = currentPhrase.substring(0, charIndex + 1);
        typingText.textContent = textToType;
        charIndex++;
        if (charIndex <= currentPhrase.length) {
            setTimeout(typeText, typingSpeed);
        } else {
            isTyping = false;
            setTimeout(eraseText, 1000); // Tunggu 1 detik sebelum menghapus teks
        }
    } else {
        isTyping = false;
        setTimeout(eraseText, typingSpeed / 2); // Tunggu sebentar sebelum menghapus teks
    }
}

function eraseText() {
    const textToErase = currentPhrase.substring(0, charIndex);
    typingText.textContent = textToErase;
    charIndex--;
    if (charIndex >= 0) {
        setTimeout(eraseText, typingSpeed / 2); // Kecepatan penghapusan setengah dari kecepatan mengetik
    } else {
        // Teks telah dihapus, lanjutkan ke frase berikutnya
        currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
        isTyping = true;
        setTimeout(typeText, typingSpeed / 2); // Tunggu sebentar sebelum mengetik frase berikutnya
    }
}

// Mulai efek mengetik (hormati prefers-reduced-motion: teks statis)
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typingText.textContent = phrases[0];
  if (typingCursor) typingCursor.style.display = "none";
} else {
  typeText();
}

document.addEventListener("DOMContentLoaded", function () {
  const downloadButton = document.getElementById("download-button");

  downloadButton.addEventListener("click", function (event) {
    if (typeof Swal === "undefined") {
      return; // CDN gagal: biarkan tautan PDF asli bekerja
    }
    event.preventDefault(); // Menghentikan tindakan bawaan dari tautan

    Swal.fire({
      title: "Download Resume",
      text: "Apakah Anda ingin mengunduh resume?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Ya, Unduh",
      cancelButtonText: "Batal",
    }).then((result) => {
      if (result.isConfirmed) {
        // Menginisialisasi tautan ke file PDF
        const pdfLink = "assets/resume/Resume-Firmansyah-Mukti-Wijaya.pdf";

        // Membuat tautan yang akan memicu unduhan
        const a = document.createElement("a");
        a.href = pdfLink;
        a.download = "Resume-Firmansyah-Mukti-Wijaya.pdf";

        // Mengklik tautan untuk memicu unduhan
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        Swal.fire("Unduh dimulai!", "Resume Anda sedang diunduh.", "success");
      }
    });
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Situs statis tanpa backend: pesan diteruskan lewat aplikasi email
    // pengunjung (mailto), bukan diklaim terkirim ke server.
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const subject = encodeURIComponent("Pesan dari situs CV - " + name);
    const body = encodeURIComponent(message + "\n\n-- " + name + " (" + email + ")");
    window.location.href = "mailto:mukti@ikimukti.com?subject=" + subject + "&body=" + body;

    if (typeof Swal !== "undefined") {
      Swal.fire({
        title: "Membuka aplikasi email",
        text: "Pesan Anda belum terkirim; silakan kirim dari aplikasi email yang terbuka.",
        icon: "info",
      });
    }
  });
});
