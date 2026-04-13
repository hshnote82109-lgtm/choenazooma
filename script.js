document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('header');

    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Cherry Blossom Canvas Effect
    const canvas = document.getElementById('cherry-blossom-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const petals = [];
        const numPetals = 120; // 벚꽃잎 개수를 더 풍성하게 늘림

        class Petal {
            constructor() {
                this.reset();
                // 처음 시작할 때는 화면 전체에 무작위로 분포시켜 자연스럽게
                this.y = Math.random() * canvas.height;
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = -Math.random() * 200 - 20; // 화면 위에서 무작위 시작
                this.size = Math.random() * 7 + 5; // 5 ~ 12 크기 (약간 아담하고 예쁘게)
                this.speedY = Math.random() * 1.2 + 0.6; // 떨어지는 속도 다양화
                this.speedX = Math.random() * 1.5 - 0.75; // 좌우 흔들림
                this.rotation = Math.random() * 360;
                this.rotationSpeed = Math.random() * 2 - 1;
                this.opacity = Math.random() * 0.4 + 0.4; // 0.4 ~ 0.8 투명도
                
                // 벚꽃 색상도 조금씩 섞어서 더 자연스럽게 (연핑크 ~ 진핑크)
                const colors = ['#ffd1dc', '#ffb7c5', '#ffc0cb', '#ffe4e1'];
                this.color = colors[Math.floor(Math.random() * colors.length)];
                
                this.wobble = Math.random() * Math.PI * 2;
                this.wobbleSpeed = Math.random() * 0.05 + 0.01;
            }
            
            update() {
                this.y += this.speedY;
                this.wobble += this.wobbleSpeed;
                // 바람에 살랑이는 듯 한 좌우 흔들림 (사인파 응용)
                this.x += this.speedX + Math.sin(this.wobble) * 0.8;
                this.rotation += this.rotationSpeed;
                
                // 화면 아래나 옆으로 벗어나면 위에서 다시 시작
                if (this.y > canvas.height + 50 || this.x > canvas.width + 50 || this.x < -50) {
                    this.reset();
                }
            }
            
            draw() {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotation * Math.PI / 180);
                // 약간의 부드러움을 위해 그림자 효과 추가
                ctx.shadowBlur = 5;
                ctx.shadowColor = this.color;
                ctx.globalAlpha = this.opacity;
                ctx.fillStyle = this.color; 
                ctx.beginPath();
                // 부드러운 벚꽃잎 모양
                ctx.moveTo(0, 0 - this.size / 2);
                ctx.bezierCurveTo(this.size / 2, 0 - this.size / 2, this.size / 2, this.size / 2, 0, this.size / 2);
                ctx.bezierCurveTo(-this.size / 2, this.size / 2, -this.size / 2, 0 - this.size / 2, 0, 0 - this.size / 2);
                ctx.fill();
                ctx.restore();
            }
        }

        for (let i = 0; i < numPetals; i++) {
            petals.push(new Petal());
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            petals.forEach(petal => {
                petal.update();
                petal.draw();
            });
            requestAnimationFrame(animate);
        }
        animate();

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }
});
