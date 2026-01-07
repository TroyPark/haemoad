// DOM 로드 완료 후 실행
document.addEventListener('DOMContentLoaded', function() {

    // 모달 관련 요소
    const modal = document.getElementById('quoteModal');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');
    const closeModalBtn = document.getElementById('closeModal');
    const modalOverlay = document.querySelector('.modal-overlay');

    // 모달 열기
    function openModal() {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // 스크롤 방지
    }

    // 모달 닫기
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // 스크롤 복원
    }

    // 모달 열기 버튼들에 이벤트 리스너 추가
    openModalBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            openModal();
        });
    });

    // 모달 닫기 버튼
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    // 오버레이 클릭 시 모달 닫기
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }

    // ESC 키로 모달 닫기
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // 스무스 스크롤 (네비게이션 링크만)
    const navLinks = document.querySelectorAll('.nav a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            if (href.startsWith('#')) {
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

    // 모바일 메뉴 토글
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
            this.classList.toggle('active');
        });
    }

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
                printType: document.getElementById('printType').value,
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

            // 전화번호 형식 검증 (선택적)
            const phonePattern = /^[0-9-]+$/;
            if (!phonePattern.test(formData.phone)) {
                showMessage('올바른 전화번호 형식을 입력해주세요.', 'error');
                return;
            }

            // 이메일 형식 검증 (이메일이 입력된 경우에만)
            if (formData.email) {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(formData.email)) {
                    showMessage('올바른 이메일 형식을 입력해주세요.', 'error');
                    return;
                }
            }

            // 실제 서버로 전송하는 코드 (현재는 콘솔에 출력)
            console.log('견적 요청 데이터:', formData);

            // 여기에 실제 서버 전송 로직을 추가할 수 있습니다
            // 예: fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })

            // 성공 메시지 표시
            showMessage('견적 요청이 성공적으로 전송되었습니다! 빠른 시일 내에 연락드리겠습니다.', 'success');

            // 로컬 스토리지에 저장 (임시 방편)
            saveToLocalStorage(formData);

            // 2초 후 폼 리셋 및 모달 닫기
            setTimeout(() => {
                contactForm.reset();
                closeModal();
            }, 2000);
        });
    }

    // 메시지 표시 함수
    function showMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = 'form-message ' + type;
        formMessage.style.display = 'block';

        // 5초 후 메시지 자동 숨김
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }

    // 로컬 스토리지에 저장 (백엔드가 없을 때 임시로 사용)
    function saveToLocalStorage(data) {
        try {
            const timestamp = new Date().toISOString();
            const contactData = {
                ...data,
                timestamp: timestamp
            };

            // 기존 데이터 가져오기
            let contacts = JSON.parse(localStorage.getItem('haemoadContacts') || '[]');

            // 새 데이터 추가
            contacts.push(contactData);

            // 저장
            localStorage.setItem('haemoadContacts', JSON.stringify(contacts));

            console.log('연락처가 로컬 스토리지에 저장되었습니다.');
            console.log('저장된 전체 연락처:', contacts);
        } catch (error) {
            console.error('로컬 스토리지 저장 실패:', error);
        }
    }

    // 스크롤 시 헤더 그림자 효과
    const header = document.querySelector('.header');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });

    // 포트폴리오 아이템 클릭 시 효과 (선택적)
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    portfolioItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('.portfolio-overlay h3').textContent;
            console.log('클릭된 포트폴리오:', title);
            // 여기에 모달 창을 띄우거나 상세 페이지로 이동하는 로직 추가 가능
        });
    });

    // 반응형 네비게이션 스타일 추가
    if (window.innerWidth <= 768) {
        const navUl = document.querySelector('.nav ul');
        if (navUl) {
            navUl.style.cssText = `
                flex-direction: column;
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: white;
                box-shadow: 0 5px 10px rgba(0,0,0,0.1);
                display: none;
                padding: 1rem 0;
            `;
        }

        // 모바일 메뉴 활성화 시 네비게이션 표시
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', function() {
                if (navUl) {
                    if (navUl.style.display === 'flex') {
                        navUl.style.display = 'none';
                    } else {
                        navUl.style.display = 'flex';
                    }
                }
            });
        }

        // 메뉴 항목 클릭 시 모바일 메뉴 닫기
        const mobileNavLinks = document.querySelectorAll('.nav a');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (navUl && window.innerWidth <= 768) {
                    navUl.style.display = 'none';
                    mobileMenuBtn.classList.remove('active');
                }
            });
        });
    }

    // 페이지 로드 시 애니메이션 효과 (선택적)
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
    const animatedElements = document.querySelectorAll('.service-card, .portfolio-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s, transform 0.6s';
        observer.observe(el);
    });
});

// 로컬 스토리지에서 연락처 데이터 조회하는 유틸리티 함수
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

// 콘솔에서 저장된 연락처 확인: getStoredContacts()
