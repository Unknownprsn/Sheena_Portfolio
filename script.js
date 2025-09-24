// Initialize particles
function createParticles() {
  const particlesContainer = document.getElementById('particles');
  for (let i = 0; i < 50; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 4 + 's';
    particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
    particlesContainer.appendChild(particle);
  }
}

// Tab functionality
function showTab(tabName) {
  document.querySelectorAll('.tab-content').forEach(content => {
    content.classList.remove('active');
  });
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('bg-gradient-to-r', 'from-pink-500', 'to-purple-600');
  });
  const targetTab = document.getElementById(tabName);
  if (targetTab) targetTab.classList.add('active');
  const targetButton = document.querySelector(`[data-tab="${tabName}"]`);
  if (targetButton) targetButton.classList.add('bg-gradient-to-r', 'from-pink-500', 'to-purple-600');
}

// Page navigation
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  document.getElementById(pageId).classList.add('active');
}

// Image upload with persistence
function setupImageUpload(uploadId, imageId, promptId, containerId) {
  const upload = document.getElementById(uploadId);
  const image = document.getElementById(imageId);
  const prompt = document.getElementById(promptId);

  const savedImage = localStorage.getItem('profileImage');
  if (savedImage) {
    image.src = savedImage;
    image.classList.remove('hidden');
    prompt.classList.add('hidden');
    document.getElementById('profileImage').src = savedImage;
    document.getElementById('profileImage').classList.remove('hidden');
    document.getElementById('uploadPrompt').classList.add('hidden');
    document.getElementById('profileImage2').src = savedImage;
    document.getElementById('profileImage2').classList.remove('hidden');
    document.getElementById('uploadPrompt2').classList.add('hidden');
  }

  document.getElementById(containerId).addEventListener('click', () => {
    upload.click();
  });

  upload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = e.target.result;
        localStorage.setItem('profileImage', imageData);
        image.src = imageData;
        image.classList.remove('hidden');
        prompt.classList.add('hidden');
        document.getElementById('profileImage').src = imageData;
        document.getElementById('profileImage').classList.remove('hidden');
        document.getElementById('uploadPrompt').classList.add('hidden');
        document.getElementById('profileImage2').src = imageData;
        document.getElementById('profileImage2').classList.remove('hidden');
        document.getElementById('uploadPrompt2').classList.add('hidden');
      };
      reader.readAsDataURL(file);
    }
  });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  showTab('skills');
  setupImageUpload('imageUpload', 'profileImage', 'uploadPrompt', 'profileImageContainer');
  setupImageUpload('imageUpload2', 'profileImage2', 'uploadPrompt2', 'profileImageContainer2');

  const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.style.animationPlayState = 'running';
    });
  }, observerOptions);

  document.querySelectorAll('.slide-in-left, .slide-in-right, .fade-in-up').forEach(el => {
    observer.observe(el);
  });
});
