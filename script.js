// Navigation functionality
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all links
        document.querySelectorAll('.nav-link').forEach(item => {
            item.classList.remove('active');
        });
        
        // Add active class to clicked link
        this.classList.add('active');
        
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        
        // Show selected page
        const pageId = this.getAttribute('data-page') + '-page';
        document.getElementById(pageId).classList.add('active');
    });
});

// Form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Terima kasih! Pesan Anda telah berhasil dikirim. Saya akan menghubungi Anda segera.');
    this.reset();
});

// Certificate modal functionality
const modal = document.getElementById('certificateModal');
const modalImage = document.getElementById('modalImage');
const closeModal = document.querySelector('.close-modal');
const prevBtn = document.querySelector('.modal-prev');
const nextBtn = document.querySelector('.modal-next');
const currentCertSpan = document.getElementById('currentCert');
const totalCertsSpan = document.getElementById('totalCerts');

// Define certificate images
const certificates = {
    'network-fundamental': 'IMAGE/AGUNA NETWORK.jpeg',
    'virtual-machine': 'IMAGE/AGUNA VIRTUAL.jpeg',
    'linux-fundamental': 'IMAGE/AGUNA Linux.jpeg',
    'python-fundamental': 'IMAGE/AGUNA Pyt.jpeg',
    'vpn-mikrotik': 'IMAGE/WEBINAR 1.jpeg',
    'linux-monitoring': 'IMAGE/WEBINAR 2.jpeg',
    'cybersecurity-ai': 'IMAGE/WEBINAR GENERATIVE AI.jpeg'
};

const certificateOrder = Object.keys(certificates);
let currentCertificateIndex = 0;

// Set total certificates
totalCertsSpan.textContent = certificateOrder.length;

// Function to show certificate in modal
function showCertificate(certId) {
    const index = certificateOrder.indexOf(certId);
    if (index !== -1) {
        currentCertificateIndex = index;
        modalImage.src = certificates[certId];
        currentCertSpan.textContent = index + 1;
        modal.style.display = 'flex';
    }
}

// Event listeners for certificate images and view buttons
document.querySelectorAll('.certificate-img, .view-certificate').forEach(element => {
    element.addEventListener('click', function(e) {
        e.preventDefault();
        const certId = this.getAttribute('data-certificate');
        showCertificate(certId);
    });
});

// Close modal when clicking X
closeModal.addEventListener('click', function() {
    modal.style.display = 'none';
});

// Close modal when clicking outside the image
modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Previous certificate
prevBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    currentCertificateIndex = (currentCertificateIndex - 1 + certificateOrder.length) % certificateOrder.length;
    showCertificate(certificateOrder[currentCertificateIndex]);
});

// Next certificate
nextBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    currentCertificateIndex = (currentCertificateIndex + 1) % certificateOrder.length;
    showCertificate(certificateOrder[currentCertificateIndex]);
});

// Keyboard navigation for certificates
document.addEventListener('keydown', function(e) {
    if (modal.style.display === 'flex') {
        if (e.key === 'ArrowLeft') {
            // Previous certificate
            currentCertificateIndex = (currentCertificateIndex - 1 + certificateOrder.length) % certificateOrder.length;
            showCertificate(certificateOrder[currentCertificateIndex]);
        } else if (e.key === 'ArrowRight') {
            // Next certificate
            currentCertificateIndex = (currentCertificateIndex + 1) % certificateOrder.length;
            showCertificate(certificateOrder[currentCertificateIndex]);
        } else if (e.key === 'Escape') {
            // Close modal
            modal.style.display = 'none';
        }
    }
});

// Set initial active page
document.getElementById('home-page').classList.add('active');