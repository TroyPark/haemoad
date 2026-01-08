// 전문적인 인쇄 및 패키지 사이트 JavaScript
document.addEventListener('DOMContentLoaded', function() {

    // 모달 관련 요소
    const modal = document.getElementById('quoteModal');
    const openModalBtn = document.getElementById('openQuoteModal');
    const closeModalBtn = document.getElementById('closeModal');
    const modalOverlay = document.getElementById('modalOverlay');

    // 모든 "견적 문의" 버튼들 가져오기
    const allQuoteBtns = document.querySelectorAll('a[href="#contact"]');

    // 모달 열기 함수
    function openModal() {
        if (modal) {
            modal.classList.add('active');
            document.body.classList.add('modal-open');
        }
    }

    // 모달 열기 (메인 버튼)
    if (openModalBtn) {
        openModalBtn.addEventListener('click', openModal);
    }

    // 모든 견적 문의 링크를 모달 열기로 변경
    allQuoteBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            openModal();
        });
    });

    // 모달 닫기
    function closeModal() {
        if (modal) {
            modal.classList.remove('active');
            document.body.classList.remove('modal-open');
        }
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }

    // ESC 키로 모달 닫기
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // 스무스 스크롤 (모달 제외)
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            // #contact 링크는 이미 위에서 처리했으므로 제외
            if (href.startsWith('#') && href.length > 1 && href !== '#contact') {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);

                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // 폼 제출 처리
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // 폼 데이터 수집
            const formData = {
                name: document.getElementById('name').value,
                company: document.getElementById('company').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                productType: document.getElementById('productType').value,
                message: document.getElementById('message').value,
                privacy: document.getElementById('privacy').checked
            };

            // 유효성 검사
            if (!formData.name || !formData.phone || !formData.message) {
                showMessage('필수 항목을 모두 입력해주세요.', 'error');
                return;
            }

            if (!formData.privacy) {
                showMessage('개인정보 수집 및 이용에 동의해주세요.', 'error');
                return;
            }

            // 전화번호 형식 검증
            const phonePattern = /^[0-9-]+$/;
            if (!phonePattern.test(formData.phone)) {
                showMessage('올바른 전화번호 형식을 입력해주세요.', 'error');
                return;
            }

            // 이메일 형식 검증 (이메일이 입력된 경우)
            if (formData.email) {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(formData.email)) {
                    showMessage('올바른 이메일 형식을 입력해주세요.', 'error');
                    return;
                }
            }

            // 성공 메시지
            showMessage('견적 요청이 성공적으로 전송되었습니다! 빠른 시일 내에 연락드리겠습니다.', 'success');

            // 로컬 스토리지에 저장
            saveToLocalStorage(formData);

            // 폼 리셋 및 모달 닫기
            setTimeout(() => {
                contactForm.reset();
                formMessage.style.display = 'none';
                if (modal && modal.classList.contains('active')) {
                    closeModal();
                }
            }, 2000);
        });
    }

    // 메시지 표시 함수
    function showMessage(message, type) {
        if (formMessage) {
            formMessage.textContent = message;
            formMessage.className = 'form-message ' + type;
            formMessage.style.display = 'block';
        }
    }

    // 로컬 스토리지에 저장
    function saveToLocalStorage(data) {
        try {
            const timestamp = new Date().toISOString();
            const contactData = {
                ...data,
                timestamp: timestamp
            };

            let contacts = JSON.parse(localStorage.getItem('haemoadContacts') || '[]');
            contacts.push(contactData);
            localStorage.setItem('haemoadContacts', JSON.stringify(contacts));

            console.log('견적 요청이 저장되었습니다:', contactData);
        } catch (error) {
            console.error('저장 실패:', error);
        }
    }

    // 헤더 스크롤 효과
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    });

    // 모바일 메뉴 토글
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');

    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
            this.classList.toggle('active');

            // 모바일에서 네비게이션 표시/숨김
            if (window.innerWidth <= 768) {
                if (nav.style.display === 'block') {
                    nav.style.display = 'none';
                } else {
                    nav.style.display = 'block';
                    nav.style.position = 'absolute';
                    nav.style.top = '100%';
                    nav.style.left = '0';
                    nav.style.right = '0';
                    nav.style.background = 'white';
                    nav.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                    nav.style.padding = '20px';
                }
            }
        });

        // 네비게이션 링크 클릭 시 모바일 메뉴 닫기
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    nav.style.display = 'none';
                    mobileMenuBtn.classList.remove('active');
                }
            });
        });
    }

    // 스크롤 애니메이션 (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 애니메이션 대상 요소들
    const animatedElements = document.querySelectorAll('.product-card, .review-card, .why-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// 저장된 견적 요청 조회 함수
function getStoredContacts() {
    try {
        const contacts = JSON.parse(localStorage.getItem('haemoadContacts') || '[]');
        console.table(contacts);
        return contacts;
    } catch (error) {
        console.error('데이터 조회 실패:', error);
        return [];
    }
}

// 콘솔에서 확인: getStoredContacts()
