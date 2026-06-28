document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 0. Translation Dictionary
    // ==========================================
    const TRANSLATIONS = {
        hu: {
            "nav-about": "Rólunk",
            "nav-services": "Szolgáltatások",
            "nav-barbers": "Borbélyok",
            "nav-contact": "Kapcsolat",
            "nav-myaccount": "Fiókom",
            "hero-subtitle": "Online időpontfoglalás",
            "hero-btn-book": "Foglalás megkezdése",
            "hero-btn-barbers": "Borbélyok",
            "about-title": "A szalonról",
            "about-lead": "“A 96 Barber Bros egy modern férfi fodrászat és borbélyszalon Budapest szívében. Profi hajvágás, szakálligazítás és igényes szolgáltatások barátságos környezetben.”",
            "about-desc": "Szolgáltatásainkat prémium kategóriás termékekkel és a legmodernebb technikákkal végezzük. A Király utcai szalonunkban nem csupán egy hajvágást kapsz, hanem egy igazi kikapcsolódást és prémium élményt.",
            "about-feat-1": "Könnyű online foglalás",
            "about-feat-2": "7 profi borbély",
            "about-feat-3": "Késő esti nyitvatartás",
            "services-title": "Szolgáltatásaink",
            "services-subtitle": "Válassz széles körű fodrászati és borbély szolgáltatásaink közül",
            "filter-all": "Összes",
            "filter-hair": "Hajvágás",
            "filter-beard": "Szakáll",
            "filter-combo": "Kombinált / Egyéb",
            "btn-book": "Időpontfoglalás",
            "barbers-title": "Borbélyaink",
            "barbers-subtitle": "Ismerd meg profi szakembereinket, akik a maximális precizitásra törekednek",
            "barber-role": "Férfi Fodrászat / Borbély",
            "barber-btn": "Időpont hozzá",
            "contact-title": "Kapcsolat & Nyitvatartás",
            "contact-addr-title": "Címünk",
            "contact-email-title": "E-mail",
            "contact-hours-title": "Nyitvatartási idő",
            "day-monday": "Hétfő",
            "day-tuesday": "Kedd",
            "day-wednesday": "Szerda",
            "day-thursday": "Csütörtök",
            "day-friday": "Péntek",
            "day-saturday": "Szombat",
            "day-sunday": "Vasárnap",
            "footer-links-title": "Fontos linkek",
            "footer-socials-title": "Kövess minket",
            "footer-policy": "Foglalási szabályzat",
            "footer-privacy": "Adatvédelmi tájékoztató",
            "footer-about": "Rólunk",
            "footer-services": "Szolgáltatások",
            "footer-copyright": "Minden jog fenntartva.",
            
            // Modal & Booking
            "modal-title": "Időpont foglalása",
            "step1-title": "Válassz szolgáltatást",
            "step2-title": "Válassz borbélyt",
            "step3-title": "Válassz dátumot és időpontot",
            "step4-title": "Adatok megadása",
            "btn-back": "← Vissza",
            "btn-next": "Tovább",
            "btn-confirm": "Foglalás megerősítése",
            "btn-success-close": "Kész",
            "btn-select-time": "Válassz időpontot",
            "form-label-name": "Teljes név *",
            "form-label-phone": "Telefonszám *",
            "form-label-email": "E-mail cím *",
            "form-label-notes": "Megjegyzés (opcionális)",
            "placeholder-name": "pl. Kovács János",
            "placeholder-phone": "pl. +36 30 123 4567",
            "placeholder-email": "pl. janos@example.hu",
            "placeholder-notes": "Megjegyzés a borbélynak...",
            "err-name": "Név megadása kötelező",
            "err-phone": "Érvényes telefonszám szükséges",
            "err-email": "Érvényes e-mail cím szükséges",
            "booking-terms": "A foglalás gombra kattintva elfogadod a foglalási szabályzatunkat és adatvédelmi irányelveinket.",
            "success-title": "Sikeres foglalás!",
            "success-subtitle": "Várunk szeretettel a szalonunkban!",
            "receipt-label-service": "Szolgáltatás:",
            "receipt-label-barber": "Borbély:",
            "receipt-label-datetime": "Dátum & Idő:",
            "receipt-label-duration": "Hossz:",
            "receipt-label-price": "Összeg:",
            
            // Dynamic translations
            "anyone-title": "Bárki (Legkorábbi időpont)",
            "anyone-subtitle": "A legkorábban szabad borbélyhoz rendelünk",

            "svc-name-1": "Apa-Fia hajvágás",
            "svc-desc-1": "Közös élmény apa és fia számára. Két egymást követő prémium hajvágás.",
            "svc-price-1": "10 000 Ft-tól",
            "svc-duration-1": "1 óra",
            
            "svc-name-2": "Gépi egyhossz + szakáll igazítás",
            "svc-desc-2": "Gyors és precíz egyhosszú gépi hajvágás, valamint a szakáll teljes kontúrozása és igazítása.",
            "svc-price-2": "9 500 Ft",
            "svc-duration-2": "1 óra",
            
            "svc-name-3": "Gépi egyhossz hajvágás",
            "svc-desc-3": "Egyszerű, gyors, teljes fejen azonos hosszúságúra nyírt hajvágás géppel.",
            "svc-price-3": "3 600 Ft",
            "svc-duration-3": "30 perc",
            
            "svc-name-4": "Gyerekhajvágás",
            "svc-desc-4": "Hajvágás a legkisebbeknek barátságos, türelmes környezetben (12 éves korig).",
            "svc-price-4": "5 000 Ft",
            "svc-duration-4": "30 perc",
            
            "svc-name-5": "Hajfestés",
            "svc-desc-5": "Professzionális hajfestés vagy őszhaj-fedés a természetes megjelenésért.",
            "svc-price-5": "5 100 Ft",
            "svc-duration-5": "30 perc",
            
            "svc-name-6": "Hajvágás & szakáll igazítás & festés",
            "svc-desc-6": "A teljes prémium csomag: hajvágás, szakállformázás és színkorrekció.",
            "svc-price-6": "13 000 Ft-tól",
            "svc-duration-6": "1 óra 30 perc",
            
            "svc-name-7": "Hajvágás (Haircut)",
            "svc-desc-7": "Klasszikus férfi hajvágás ollóval és hajvágógéppel, mosással és hajformázással.",
            "svc-price-7": "7 000 Ft-tól",
            "svc-duration-7": "30 perc",
            
            "svc-name-8": "Hajvágás és szakáll igazítás (haircut&beard trim)",
            "svc-desc-8": "A legnépszerűbb kombinált szolgáltatásunk. Hajvágás és szakálligazítás meleg törölközős borotválással.",
            "svc-price-8": "10 000 Ft-tól",
            "svc-duration-8": "1 óra",
            
            "svc-name-9": "Hosszú hajvágás (Long haircut)",
            "svc-desc-9": "Klasszikus hosszabb férfi hajvágás ollóval és hajvágógéppel, hosszabb fazonok ápolása és vágása.",
            "svc-price-9": "7 000 Ft-tól",
            "svc-duration-9": "1 óra",
            
            "svc-name-10": "Szakáll igazítás (Beard trim)",
            "svc-desc-10": "Szakáll nyírása, formázása géppel és borotvával, kontúrvonalak kialakítása, olajos ápolás.",
            "svc-price-10": "5 000 Ft-tól",
            "svc-duration-10": "30 perc"
        },
        en: {
            "nav-about": "About Us",
            "nav-services": "Services",
            "nav-barbers": "Barbers",
            "nav-contact": "Contact",
            "nav-myaccount": "My account",
            "hero-subtitle": "Online booking",
            "hero-btn-book": "Start booking",
            "hero-btn-barbers": "Barbers",
            "about-title": "About us",
            "about-lead": "“96 Barber Bros is a modern men’s hair salon and barber shop in the heart of Budapest. Professional haircuts, beard trims, and premium services in a friendly environment.”",
            "about-desc": "Our services are performed with premium products and the latest techniques. In our salon on Király Street, you don't just get a haircut, but a real relaxation and premium experience.",
            "about-feat-1": "Easy online booking",
            "about-feat-2": "7 professional barbers",
            "about-feat-3": "Late night opening hours",
            "services-title": "Our Services",
            "services-subtitle": "Choose from our wide range of hairdressing and barber services",
            "filter-all": "All",
            "filter-hair": "Haircuts",
            "filter-beard": "Beard",
            "filter-combo": "Combo / Other",
            "btn-book": "Book appointment",
            "barbers-title": "Our Barbers",
            "barbers-subtitle": "Meet our professional barbers who strive for maximum precision",
            "barber-role": "Men’s Hairdresser/Barber",
            "barber-btn": "Book appointment",
            "contact-title": "Contact & Opening Hours",
            "contact-addr-title": "Address",
            "contact-email-title": "Email",
            "contact-hours-title": "Opening hours",
            "day-monday": "Monday",
            "day-tuesday": "Tuesday",
            "day-wednesday": "Wednesday",
            "day-thursday": "Thursday",
            "day-friday": "Friday",
            "day-saturday": "Saturday",
            "day-sunday": "Sunday",
            "footer-links-title": "Important Links",
            "footer-socials-title": "Follow Us",
            "footer-policy": "Booking policy",
            "footer-privacy": "Privacy policy",
            "footer-about": "About",
            "footer-services": "Services",
            "footer-copyright": "All rights reserved.",
            
            // Modal & Booking
            "modal-title": "Book an Appointment",
            "step1-title": "Select Service",
            "step2-title": "Select Barber",
            "step3-title": "Select Date and Time",
            "step4-title": "Enter Details",
            "btn-back": "← Back",
            "btn-next": "Next",
            "btn-confirm": "Confirm Booking",
            "btn-success-close": "Done",
            "btn-select-time": "Select a slot",
            "form-label-name": "Full Name *",
            "form-label-phone": "Phone Number *",
            "form-label-email": "Email Address *",
            "form-label-notes": "Notes (optional)",
            "placeholder-name": "e.g. John Doe",
            "placeholder-phone": "e.g. +36 30 123 4567",
            "placeholder-email": "e.g. john@example.com",
            "placeholder-notes": "Note for the barber...",
            "err-name": "Name is required",
            "err-phone": "Valid phone number is required",
            "err-email": "Valid email address is required",
            "booking-terms": "By clicking the booking button, you accept our booking policy and privacy policy.",
            "success-title": "Booking Successful!",
            "success-subtitle": "We look forward to seeing you in our salon!",
            "receipt-label-service": "Service:",
            "receipt-label-barber": "Barber:",
            "receipt-label-datetime": "Date & Time:",
            "receipt-label-duration": "Duration:",
            "receipt-label-price": "Total:",
            
            // Dynamic translations
            "anyone-title": "Anyone (Earliest slot)",
            "anyone-subtitle": "We will assign you to the earliest available barber",

            "svc-name-1": "Father & Son Haircut",
            "svc-desc-1": "A shared experience for father and son. Two consecutive premium haircuts.",
            "svc-price-1": "from 10 000 HUF",
            "svc-duration-1": "1 hour",
            
            "svc-name-2": "One-length clipper cut + beard trim",
            "svc-desc-2": "Fast and precise one-length clipper cut plus full beard contouring and shaping.",
            "svc-price-2": "9 500 HUF",
            "svc-duration-2": "1 hour",
            
            "svc-name-3": "One-length clipper haircut",
            "svc-desc-3": "Simple, quick, identical length clipper haircut on the entire head.",
            "svc-price-3": "3 600 HUF",
            "svc-duration-3": "30 mins",
            
            "svc-name-4": "Kids haircut",
            "svc-desc-4": "Haircut for the little ones in a friendly, patient environment (up to 12 years).",
            "svc-price-4": "5 000 HUF",
            "svc-duration-4": "30 mins",
            
            "svc-name-5": "Hair coloring",
            "svc-desc-5": "Professional hair coloring or grey blending for a natural look.",
            "svc-price-5": "5 100 HUF",
            "svc-duration-5": "30 mins",
            
            "svc-name-6": "Haircut & beard trim & coloring",
            "svc-desc-6": "The complete premium package: haircut, beard shaping and color blending.",
            "svc-price-6": "from 13 000 HUF",
            "svc-duration-6": "1 hour 30 mins",
            
            "svc-name-7": "Haircut",
            "svc-desc-7": "Classic men’s haircut with scissors and clippers, wash, and style.",
            "svc-price-7": "from 7 000 HUF",
            "svc-duration-7": "30 mins",
            
            "svc-name-8": "Haircut & beard trim",
            "svc-desc-8": "Our most popular combination package. Haircut and beard trim with hot towel shave.",
            "svc-price-8": "from 10 000 HUF",
            "svc-duration-8": "1 hour",
            
            "svc-name-9": "Long haircut",
            "svc-desc-9": "Classic longer men’s haircut with scissors and clippers, caring and styling for long styles.",
            "svc-price-9": "from 7 000 HUF",
            "svc-duration-9": "1 hour",
            
            "svc-name-10": "Beard trim",
            "svc-desc-10": "Beard clipping, shaping with clippers and razor, outline definitions, oil treatment.",
            "svc-price-10": "from 5 000 HUF",
            "svc-duration-10": "30 mins"
        }
    };

    let currentLang = localStorage.getItem('96barber_lang') || 'hu';


    // ==========================================
    // 1. Navigation & Hamburger Menu
    // ==========================================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky Navbar on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        highlightNavLink();
    });

    // Toggle Mobile Hamburger Menu
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Highlight active nav link on scroll
    function highlightNavLink() {
        const sections = document.querySelectorAll('section');
        let scrollPos = window.scrollY + 120;

        sections.forEach(section => {
            if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
                const id = section.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // Highlight today in opening hours
    function highlightTodayInHours() {
        const daysHungarian = ['Vasárnap', 'Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek', 'Szombat'];
        const daysEnglish = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        
        const todayIdx = new Date().getDay();
        const huDayName = daysHungarian[todayIdx];
        const enDayName = daysEnglish[todayIdx];
        
        const hoursItems = document.querySelectorAll('.hours-list li');
        hoursItems.forEach(item => {
            item.classList.remove('today');
            const daySpan = item.querySelector('.day');
            if (daySpan) {
                const dayText = daySpan.textContent.trim();
                if (dayText === huDayName || dayText === enDayName) {
                    item.classList.add('today');
                }
            }
        });
    }


    // ==========================================
    // 2. Language Switcher Engine
    // ==========================================
    const langBtn = document.getElementById('langBtn');
    const langDropdown = document.getElementById('langDropdown');
    const currentLangLabel = document.getElementById('currentLangLabel');
    const langOptions = document.querySelectorAll('.lang-option');

    if (langBtn && langDropdown) {
        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            langDropdown.classList.toggle('show');
        });

        document.addEventListener('click', () => {
            langDropdown.classList.remove('show');
        });
    }

    // Apply translations on elements with data-translate attribute
    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('96barber_lang', lang);
        
        // Update label
        if (currentLangLabel) {
            currentLangLabel.textContent = lang.toUpperCase();
        }

        // Toggle active style in dropdown
        langOptions.forEach(opt => {
            if (opt.getAttribute('data-lang') === lang) {
                opt.classList.add('active');
            } else {
                opt.classList.remove('active');
            }
        });

        // Translate text elements
        const elementsToTranslate = document.querySelectorAll('[data-translate]');
        elementsToTranslate.forEach(el => {
            const key = el.getAttribute('data-translate');
            if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = TRANSLATIONS[lang][key];
                } else {
                    el.textContent = TRANSLATIONS[lang][key];
                }
            }
        });

        // Highlight today dynamically
        highlightTodayInHours();
        
        // Re-hydrate modal contents if open
        if (bookingModal.classList.contains('open')) {
            if (bookingState.currentStep === 1) {
                renderServicesStep();
            } else if (bookingState.currentStep === 2) {
                renderBarbersStep();
            } else if (bookingState.currentStep === 3) {
                renderDateTimeStep();
            } else if (bookingState.currentStep === 5) {
                renderReceiptStep();
            }
        }
    }

    // Set click handlers for lang dropdown options
    langOptions.forEach(opt => {
        opt.addEventListener('click', (e) => {
            e.preventDefault();
            const selectedLang = opt.getAttribute('data-lang');
            applyLanguage(selectedLang);
        });
    });


    // ==========================================
    // 3. Intersection Observer for Scroll Reveals
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    // ==========================================
    // 4. Service Category Filtering
    // ==========================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const serviceCards = document.querySelectorAll('.service-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            serviceCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95) translateY(10px)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.classList.remove('hide');
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1) translateY(0)';
                        }, 50);
                    } else {
                        card.classList.add('hide');
                    }
                }, 300);
            });
        });
    });


    // ==========================================
    // 5. Booking Flow State & Constants
    // ==========================================
    const SERVICES_DATA = [
        { id: 1, category: "combo", key: "1" },
        { id: 2, category: "combo", key: "2" },
        { id: 3, category: "hair", key: "3" },
        { id: 4, category: "hair", key: "4" },
        { id: 5, category: "combo", key: "5" },
        { id: 6, category: "combo", key: "6" },
        { id: 7, category: "hair", key: "7" },
        { id: 8, category: "combo", key: "8" },
        { id: 9, category: "hair", key: "9" },
        { id: 10, category: "beard", key: "10" }
    ];

    // State
    let bookingState = {
        currentStep: 1,
        selectedServiceKey: null,
        selectedService: null,
        selectedPrice: null,
        selectedDuration: null,
        selectedBarber: "Bárki",
        selectedDate: null, 
        selectedTime: null,  
        clientInfo: {
            name: "",
            phone: "",
            email: "",
            notes: ""
        }
    };


    // ==========================================
    // 6. Booking Modal UI Controls
    // ==========================================
    const bookingModal = document.getElementById('bookingModal');
    const modalClose = document.getElementById('modalClose');
    const progressFill = document.getElementById('progressFill');
    const stepNodes = document.querySelectorAll('.step-node');
    const stepPanels = document.querySelectorAll('.booking-step');
    
    // Open Booking modal from trigger buttons
    const triggerButtons = document.querySelectorAll('.btn-booking-trigger');
    triggerButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Check if triggered from a specific service card
            const serviceCard = btn.closest('.service-card');
            const svcId = serviceCard ? serviceCard.getAttribute('data-id') : null;

            if (svcId) {
                // If service selected, pre-set service and move directly to Barber Select (Step 2)
                bookingState.selectedServiceKey = svcId;
                bookingState.selectedService = TRANSLATIONS[currentLang][`svc-name-${svcId}`];
                bookingState.selectedPrice = TRANSLATIONS[currentLang][`svc-price-${svcId}`];
                bookingState.selectedDuration = TRANSLATIONS[currentLang][`svc-duration-${svcId}`];
                goToStep(2);
            } else {
                // If general button, start from service select (Step 1)
                resetBookingState();
                goToStep(1);
            }
            
            openModal();
        });
    });

    // Handle Barber select from Barber section cards
    const barberSelectBtns = document.querySelectorAll('.btn-barber-select');
    barberSelectBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const barberName = btn.getAttribute('data-barber');
            bookingState.selectedBarber = barberName;
            
            // Start booking flow starting at Step 1 (select service), but saving selected barber
            goToStep(1);
            openModal();
        });
    });

    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    // Close modal on click outside content
    if (bookingModal) {
        bookingModal.addEventListener('click', (e) => {
            if (e.target === bookingModal) {
                closeModal();
            }
        });
    }

    function openModal() {
        bookingModal.classList.add('open');
        document.body.style.overflow = 'hidden'; 
    }

    function closeModal() {
        bookingModal.classList.remove('open');
        document.body.style.overflow = ''; 
        setTimeout(resetBookingState, 400); 
    }

    // Step state changes
    function goToStep(stepNum) {
        bookingState.currentStep = stepNum;
        
        // Update Step Progress Nodes
        stepNodes.forEach((node, idx) => {
            const nodeStep = idx + 1;
            node.classList.remove('active', 'done');
            
            if (nodeStep === stepNum) {
                node.classList.add('active');
            } else if (nodeStep < stepNum) {
                node.classList.add('done');
            }
        });
        
        // Update Progress Bar Fill Width
        const progressWidth = ((stepNum - 1) / (stepNodes.length - 1)) * 100;
        progressFill.style.width = `${progressWidth}%`;

        // Switch panels
        stepPanels.forEach(panel => {
            panel.classList.remove('active');
            if (parseInt(panel.getAttribute('data-step')) === stepNum) {
                panel.classList.add('active');
            }
        });

        // Initialize step content based on step
        if (stepNum === 1) {
            renderServicesStep();
        } else if (stepNum === 2) {
            renderBarbersStep();
        } else if (stepNum === 3) {
            renderDateTimeStep();
        } else if (stepNum === 5) {
            renderReceiptStep();
        }
    }

    function resetBookingState() {
        bookingState = {
            currentStep: 1,
            selectedServiceKey: null,
            selectedService: null,
            selectedPrice: null,
            selectedDuration: null,
            selectedBarber: "Bárki",
            selectedDate: null,
            selectedTime: null,
            clientInfo: { name: "", phone: "", email: "", notes: "" }
        };
        
        const formGroup = document.querySelectorAll('.form-group');
        formGroup.forEach(g => g.classList.remove('invalid'));
        
        const formInput = document.querySelectorAll('#bookingForm input, #bookingForm textarea');
        formInput.forEach(i => i.value = '');
        
        const btnNextStep3 = document.getElementById('btnStep3Next');
        if (btnNextStep3) btnNextStep3.disabled = true;
    }


    // ==========================================
    // 7. Dynamic Step Rendering Logic
    // ==========================================
    
    // Step 1: Render Services List in Modal
    function renderServicesStep() {
        const listContainer = document.getElementById('modalServicesList');
        if (!listContainer) return;
        
        listContainer.innerHTML = '';
        
        SERVICES_DATA.forEach(svc => {
            const name = TRANSLATIONS[currentLang][`svc-name-${svc.key}`];
            const duration = TRANSLATIONS[currentLang][`svc-duration-${svc.key}`];
            const price = TRANSLATIONS[currentLang][`svc-price-${svc.key}`];
            
            const isSelected = bookingState.selectedServiceKey === svc.key;
            const item = document.createElement('div');
            item.className = `service-select-item ${isSelected ? 'selected' : ''}`;
            item.innerHTML = `
                <div class="service-select-left">
                    <h4>${name}</h4>
                    <span>⏱ ${duration}</span>
                </div>
                <div class="service-select-right">${price}</div>
            `;
            
            item.addEventListener('click', () => {
                bookingState.selectedServiceKey = svc.key;
                bookingState.selectedService = name;
                bookingState.selectedPrice = price;
                bookingState.selectedDuration = duration;
                
                document.querySelectorAll('.service-select-item').forEach(el => el.classList.remove('selected'));
                item.classList.add('selected');
                
                setTimeout(() => {
                    goToStep(2);
                }, 200);
            });
            
            listContainer.appendChild(item);
        });
    }

    // Step 2: Render Barbers Selection List
    function renderBarbersStep() {
        const barberCards = document.querySelectorAll('.barber-select-card');
        barberCards.forEach(card => {
            const barberName = card.getAttribute('data-barber');
            
            if (bookingState.selectedBarber === barberName) {
                card.classList.add('selected');
            } else {
                card.classList.remove('selected');
            }
            
            card.onclick = () => {
                bookingState.selectedBarber = barberName;
                barberCards.forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
            };
        });
    }

    const btnStep2Next = document.getElementById('btnStep2Next');
    if (btnStep2Next) {
        btnStep2Next.addEventListener('click', () => {
            goToStep(3);
        });
    }

    // Step 3: Render Date & Time Selection
    function renderDateTimeStep() {
        const datesStrip = document.getElementById('datesStrip');
        if (!datesStrip) return;
        
        datesStrip.innerHTML = '';
        
        const daysOfWeek = currentLang === 'hu'
            ? ['Vas', 'Hét', 'Ked', 'Sze', 'Csü', 'Pén', 'Szo']
            : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        
        for (let i = 0; i < 10; i++) {
            const date = new Date();
            date.setDate(date.getDate() + i);
            
            const dayNum = date.getDate();
            const dayName = daysOfWeek[date.getDay()];
            
            const isSelected = bookingState.selectedDate && 
                               bookingState.selectedDate.getDate() === date.getDate() &&
                               bookingState.selectedDate.getMonth() === date.getMonth();
                               
            const dateNode = document.createElement('div');
            dateNode.className = `date-node ${isSelected ? 'selected' : ''}`;
            dateNode.innerHTML = `
                <span class="date-node-day">${dayName}</span>
                <span class="date-node-num">${dayNum}</span>
            `;
            
            dateNode.addEventListener('click', () => {
                bookingState.selectedDate = date;
                bookingState.selectedTime = null; 
                
                document.querySelectorAll('.date-node').forEach(n => n.classList.remove('selected'));
                dateNode.classList.add('selected');
                
                updateSelectedDateTitle(date);
                renderTimeSlots(date);
                
                document.getElementById('btnStep3Next').disabled = true;
            });
            
            datesStrip.appendChild(dateNode);
            
            if (i === 0 && !bookingState.selectedDate) {
                bookingState.selectedDate = date;
                dateNode.classList.add('selected');
                updateSelectedDateTitle(date);
                renderTimeSlots(date);
            }
        }
    }

    function updateSelectedDateTitle(date) {
        const titleEl = document.getElementById('selectedDateTitle');
        if (!titleEl) return;
        
        if (currentLang === 'hu') {
            const months = ['Január', 'Február', 'Március', 'Április', 'Május', 'Június', 'Július', 'Augusztus', 'Szeptember', 'Október', 'November', 'December'];
            const days = ['Vasárnap', 'Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek', 'Szombat'];
            titleEl.textContent = `${months[date.getMonth()]} ${date.getDate()}. (${days[date.getDay()]}) - Szabad időpontok`;
        } else {
            const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
            const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            titleEl.textContent = `${months[date.getMonth()]} ${date.getDate()} (${days[date.getDay()]}) - Available Slots`;
        }
    }

    function renderTimeSlots(date) {
        const grid = document.getElementById('timeSlotsGrid');
        if (!grid) return;
        
        grid.innerHTML = '';
        
        const dayOfWeek = date.getDay(); 
        let startHour = 8;
        let endHour = 23.5; 
        
        if (dayOfWeek === 6) { // Saturday
            startHour = 10;
            endHour = 22;
        } else if (dayOfWeek === 0) { // Sunday
            startHour = 10;
            endHour = 21;
        }
        
        const totalSlots = [];
        let current = startHour;
        
        while (current < endHour) {
            const h = Math.floor(current);
            const m = (current % 1) === 0 ? '00' : '30';
            const timeStr = `${h.toString().padStart(2, '0')}:${m}`;
            totalSlots.push(timeStr);
            current += 0.5;
        }
        
        const seedValue = date.getDate() + bookingState.selectedBarber.length;
        
        totalSlots.forEach(time => {
            const slotEl = document.createElement('div');
            slotEl.className = 'time-slot';
            slotEl.textContent = time;
            
            const timeVal = parseFloat(time.replace(':', '.'));
            const isBooked = (Math.sin(timeVal * seedValue) > 0.35); 
            
            if (isBooked) {
                slotEl.classList.add('disabled');
            } else {
                if (bookingState.selectedTime === time) {
                    slotEl.classList.add('selected');
                }
                
                slotEl.addEventListener('click', () => {
                    bookingState.selectedTime = time;
                    document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
                    slotEl.classList.add('selected');
                    
                    const nextBtn = document.getElementById('btnStep3Next');
                    if (nextBtn) nextBtn.disabled = false;
                });
            }
            
            grid.appendChild(slotEl);
        });
    }

    const btnStep3Next = document.getElementById('btnStep3Next');
    if (btnStep3Next) {
        btnStep3Next.addEventListener('click', () => {
            goToStep(4);
        });
    }

    // Step 4: Validate and Submit Form
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const groups = bookingForm.querySelectorAll('.form-group');
            groups.forEach(g => g.classList.remove('invalid'));
            
            const nameInput = document.getElementById('clientName');
            const phoneInput = document.getElementById('clientPhone');
            const emailInput = document.getElementById('clientEmail');
            const notesInput = document.getElementById('clientNotes');
            
            let isValid = true;
            
            if (!nameInput.value.trim()) {
                nameInput.parentElement.classList.add('invalid');
                isValid = false;
            }
            
            const phoneRegex = /^[\s()+-]*([0-9][\s()+-]*){6,15}$/;
            if (!phoneInput.value.trim() || !phoneRegex.test(phoneInput.value)) {
                phoneInput.parentElement.classList.add('invalid');
                isValid = false;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim() || !emailRegex.test(emailInput.value)) {
                emailInput.parentElement.classList.add('invalid');
                isValid = false;
            }
            
            if (isValid) {
                bookingState.clientInfo.name = nameInput.value.trim();
                bookingState.clientInfo.phone = phoneInput.value.trim();
                bookingState.clientInfo.email = emailInput.value.trim();
                bookingState.clientInfo.notes = notesInput.value.trim();
                
                goToStep(5);
            }
        });
    }

    // Handle Back Buttons
    const backBtns = document.querySelectorAll('.btn-step-back');
    backBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            goToStep(bookingState.currentStep - 1);
        });
    });

    // Step 5: Render Booking virtual receipt
    function renderReceiptStep() {
        const receiptService = document.getElementById('receiptService');
        const receiptBarber = document.getElementById('receiptBarber');
        const receiptDateTime = document.getElementById('receiptDateTime');
        const receiptDuration = document.getElementById('receiptDuration');
        const receiptPrice = document.getElementById('receiptPrice');
        
        const svcKey = bookingState.selectedServiceKey;
        const localizedSvcName = TRANSLATIONS[currentLang][`svc-name-${svcKey}`];
        const localizedDuration = TRANSLATIONS[currentLang][`svc-duration-${svcKey}`];
        const localizedPrice = TRANSLATIONS[currentLang][`svc-price-${svcKey}`];

        if (receiptService) receiptService.textContent = localizedSvcName;
        if (receiptBarber) {
            if (bookingState.selectedBarber === "Bárki") {
                receiptBarber.textContent = TRANSLATIONS[currentLang]["anyone-title"];
            } else {
                receiptBarber.textContent = bookingState.selectedBarber;
            }
        }
        
        if (receiptDateTime && bookingState.selectedDate) {
            if (currentLang === 'hu') {
                const months = ['Január', 'Február', 'Március', 'Április', 'Május', 'Június', 'Július', 'Augusztus', 'Szeptember', 'Október', 'November', 'December'];
                const year = bookingState.selectedDate.getFullYear();
                const month = months[bookingState.selectedDate.getMonth()];
                const day = bookingState.selectedDate.getDate();
                receiptDateTime.textContent = `${year}. ${month} ${day}. - ${bookingState.selectedTime}`;
            } else {
                const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
                const year = bookingState.selectedDate.getFullYear();
                const month = months[bookingState.selectedDate.getMonth()];
                const day = bookingState.selectedDate.getDate();
                receiptDateTime.textContent = `${month} ${day}, ${year} - ${bookingState.selectedTime}`;
            }
        }
        
        if (receiptDuration) receiptDuration.textContent = localizedDuration;
        if (receiptPrice) receiptPrice.textContent = localizedPrice;
    }

    // Success Screen Finish Click
    const btnSuccessClose = document.getElementById('btnSuccessClose');
    if (btnSuccessClose) {
        btnSuccessClose.addEventListener('click', closeModal);
    }

    // ==========================================
    // 8. Initialization & LocalStorage Load
    // ==========================================
    // Apply default or saved language
    applyLanguage(currentLang);
});
