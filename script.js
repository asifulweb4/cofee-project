// ========== PAGE NAVIGATION ==========
function showPage(id) {
    // Hide all sections
    document.querySelectorAll('section').forEach(function (section) {
        section.classList.remove('active');
    });

    // Show the selected section
    document.getElementById(id).classList.add('active');

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Close mobile menu if open
    document.getElementById('navLinks').classList.remove('open');
}

// ========== MOBILE HAMBURGER MENU ==========
function toggleMenu() {
    var navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('open');
}

// ========== MENU TAB SWITCHING ==========
function showTab(id, btn) {
    // Hide all menu categories
    document.querySelectorAll('.menu-category').forEach(function (category) {
        category.classList.remove('active');
    });

    // Remove active class from all tab buttons
    document.querySelectorAll('.tab-btn').forEach(function (tabBtn) {
        tabBtn.classList.remove('active');
    });

    // Show selected category and activate button
    document.getElementById(id).classList.add('active');
    btn.classList.add('active');
}

// ========== CONTACT FORM SUBMIT ==========
function handleSubmit(e) {
    e.preventDefault();

    // Hide the form
    document.getElementById('contactForm').style.display = 'none';

    // Show success message
    document.getElementById('formSuccess').style.display = 'block';
}