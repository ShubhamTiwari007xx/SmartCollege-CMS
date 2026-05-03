document.addEventListener('DOMContentLoaded', () => {
    // Mobile Sidebar Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');

    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }

    // Active Navigation State
    const navItems = document.querySelectorAll('.nav-item');
    
    // Navigation Switcher
    const navDashboard = document.getElementById('nav-dashboard');
    const navCourses = document.getElementById('nav-courses');
    const dashboardSection = document.getElementById('dashboard-section');
    const coursesSection = document.getElementById('courses-section');

    function showSection(sectionId) {
        // Hide all sections
        dashboardSection?.classList.add('hidden');
        coursesSection?.classList.add('hidden');
        
        // Show target section
        const target = document.getElementById(sectionId);
        if (target) {
            target.classList.remove('hidden');
        }

        // Update nav active state
        navItems.forEach(nav => nav.classList.remove('active'));
        if (sectionId === 'dashboard-section') {
            navDashboard?.parentElement?.classList.add('active');
        } else if (sectionId === 'courses-section') {
            navCourses?.parentElement?.classList.add('active');
            loadCourses();
        }

        // On mobile, close sidebar
        if (window.innerWidth <= 768) {
            sidebar?.classList.remove('active');
        }
    }

    if (navDashboard) {
        navDashboard.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('dashboard-section');
        });
    }

    if (navCourses) {
        navCourses.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('courses-section');
        });
    }

    // Auth Modals & Buttons
    const registerModal = document.getElementById('register-modal');
    const loginModal = document.getElementById('login-modal');
    const openRegisterBtn = document.getElementById('open-register-modal');
    const headerRegisterBtn = document.getElementById('header-register-btn');
    const headerLoginBtn = document.getElementById('header-login-btn');
    const switchToLogin = document.getElementById('switch-to-login');
    const switchToRegister = document.getElementById('switch-to-register');
    
    const registerForm = document.getElementById('register-form');
    const loginForm = document.getElementById('login-form');
    const registerMessage = document.getElementById('register-message');
    const loginMessage = document.getElementById('login-message');

    // Modal Generic Logic
    function toggleModal(modal, show = true) {
        if (modal) {
            modal.style.display = show ? 'flex' : 'none';
        }
    }

    // Open Modals
    [openRegisterBtn, headerRegisterBtn].forEach(btn => {
        btn?.addEventListener('click', () => {
            toggleModal(registerModal, true);
            toggleModal(loginModal, false);
            registerMessage.textContent = '';
        });
    });

    headerLoginBtn?.addEventListener('click', () => {
        toggleModal(loginModal, true);
        toggleModal(registerModal, false);
        loginMessage.textContent = '';
    });

    // Switch between modals
    switchToLogin?.addEventListener('click', (e) => {
        e.preventDefault();
        toggleModal(registerModal, false);
        toggleModal(loginModal, true);
        loginMessage.textContent = '';
    });

    switchToRegister?.addEventListener('click', (e) => {
        e.preventDefault();
        toggleModal(loginModal, false);
        toggleModal(registerModal, true);
        registerMessage.textContent = '';
    });

    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', function() {
            toggleModal(this.closest('.modal'), false);
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            toggleModal(e.target, false);
        }
    });

    // Login Logic
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('login-username').value;
            const password = document.getElementById('login-password').value;
            
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            submitBtn.innerText = 'Signing in...';
            submitBtn.disabled = true;

            try {
                const response = await fetch('/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });
                const data = await response.json();
                if (response.ok) {
                    loginMessage.style.color = '#10b981';
                    loginMessage.textContent = 'Logged in successfully!';
                    setTimeout(() => window.location.reload(), 1000);
                } else {
                    loginMessage.style.color = '#ef4444';
                    loginMessage.textContent = data.message || 'Login failed.';
                }
            } catch (error) {
                loginMessage.textContent = 'Network error.';
            } finally {
                submitBtn.innerText = 'Sign In';
                submitBtn.disabled = false;
            }
        });
    }

    // Register Logic
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('reg-username').value;
            const password = document.getElementById('reg-password').value;
            const role = document.getElementById('role').value;
            
            const submitBtn = registerForm.querySelector('button[type="submit"]');
            submitBtn.innerText = 'Registering...';
            submitBtn.disabled = true;

            try {
                const response = await fetch('/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password, role })
                });
                const data = await response.json();
                if (response.ok) {
                    registerMessage.style.color = '#10b981';
                    registerMessage.textContent = 'User registered successfully!';
                    setTimeout(() => {
                        toggleModal(registerModal, false);
                        toggleModal(loginModal, true); // Redirect to login after registration
                    }, 2000);
                } else {
                    registerMessage.style.color = '#ef4444';
                    registerMessage.textContent = data.message || 'Registration failed.';
                }
            } catch (error) {
                registerMessage.textContent = 'Network error.';
            } finally {
                submitBtn.innerText = 'Register Now';
                submitBtn.disabled = false;
            }
        });
    }

    // Course Modal
    const courseModal = document.getElementById('course-modal');
    const openCourseBtn = document.getElementById('open-course-modal');
    const openCourseBtnAlt = document.getElementById('open-course-modal-alt');
    const courseForm = document.getElementById('course-form');
    const courseMessage = document.getElementById('course-message');
    const courseList = document.getElementById('course-list');

    [openCourseBtn, openCourseBtnAlt].forEach(btn => {
        btn?.addEventListener('click', () => {
            toggleModal(courseModal, true);
            courseMessage.textContent = '';
        });
    });

    if (courseForm) {
        courseForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const title = document.getElementById('course-title').value;
            const code = document.getElementById('course-code').value;
            
            const submitBtn = courseForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.innerText = 'Creating...';

            try {
                const response = await fetch('/course/create', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ title, code })
                });
                const data = await response.json();
                if (response.ok) {
                    courseMessage.style.color = '#10b981';
                    courseMessage.textContent = 'Course created successfully!';
                    courseForm.reset();
                    loadCourses();
                    setTimeout(() => toggleModal(courseModal, false), 1500);
                } else {
                    courseMessage.style.color = '#ef4444';
                    courseMessage.textContent = data.message || 'Failed to create course.';
                }
            } catch (error) {
                courseMessage.textContent = 'Network error.';
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerText = 'Create Course';
            }
        });
    }

    // Load Courses
    async function loadCourses() {
        if (!courseList) return;
        
        const userProfile = document.querySelector('.user-profile');
        const userRole = userProfile ? userProfile.getAttribute('data-role') : 'guest';
        
        courseList.innerHTML = `<div class="loading-state"><i class="fa-solid fa-spinner fa-spin"></i><p>Loading courses...</p></div>`;
        try {
            const response = await fetch('/course');
            const courses = await response.json();
            
            // If student, also get their enrolled courses to show "Enrolled" status
            let enrolledCourseIds = [];
            if (userRole === 'student') {
                const enrollResponse = await fetch('/enrollment/my-courses');
                if (enrollResponse.ok) {
                    const enrolledCourses = await enrollResponse.json();
                    enrolledCourseIds = enrolledCourses.map(c => c.id);
                }
            }

            if (courses.length === 0) {
                courseList.innerHTML = `<div class="loading-state"><i class="fa-solid fa-book-open"></i><p>No courses found. Add your first course!</p></div>`;
                return;
            }

            courseList.innerHTML = courses.map(course => {
                const isEnrolled = enrolledCourseIds.includes(course.id);
                const showEnrollBtn = userRole === 'student';
                
                return `
                <div class="course-card glass-panel">
                    <div class="course-icon-box"><i class="fa-solid fa-book"></i></div>
                    <div class="course-info">
                        <span class="course-code">${course.code}</span>
                        <h3>${course.title}</h3>
                    </div>
                    <div class="course-footer">
                        <div class="student-count"><i class="fa-solid fa-users"></i><span>0 Students</span></div>
                        ${showEnrollBtn ? `
                            <button class="btn-enroll ${isEnrolled ? 'enrolled' : ''}" 
                                    data-id="${course.id}" 
                                    ${isEnrolled ? 'disabled' : ''}>
                                ${isEnrolled ? '<i class="fa-solid fa-check"></i> Enrolled' : 'Enroll Now'}
                            </button>
                        ` : `
                            <button class="btn-text">View Details</button>
                        `}
                    </div>
                </div>
            `;}).join('');

            // Add event listeners to enroll buttons
            document.querySelectorAll('.btn-enroll:not(.enrolled)').forEach(btn => {
                btn.addEventListener('click', async () => {
                    const courseId = btn.getAttribute('data-id');
                    await enrollCourse(courseId, btn);
                });
            });

        } catch (error) {
            console.error("Error loading courses:", error);
            courseList.innerHTML = `<p style="color: #ef4444; padding: 2rem;">Error loading courses.</p>`;
        }
    }

    async function enrollCourse(courseId, btn) {
        btn.disabled = true;
        btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Enrolling...`;
        
        try {
            const response = await fetch('/enrollment/enroll', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ courseId })
            });
            const data = await response.json();
            
            if (response.ok) {
                btn.classList.add('enrolled');
                btn.innerHTML = `<i class="fa-solid fa-check"></i> Enrolled`;
                // Optional: show a success message
            } else {
                alert(data.message || "Failed to enroll");
                btn.disabled = false;
                btn.innerHTML = "Enroll Now";
            }
        } catch (error) {
            console.error("Enrollment error:", error);
            btn.disabled = false;
            btn.innerHTML = "Enroll Now";
        }
    }

    // Logout
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            try {
                const response = await fetch('/auth/logout', { method: 'POST' });
                if (response.ok) window.location.reload();
            } catch (err) {
                console.error("Logout failed", err);
            }
        });
    }

    // Stats Card Animation
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * (index + 1));
    });
});
