// Script to handle scroll animations with error handling
window.addEventListener('error', (event) => {
    console.error('Global error caught:', event.error);
});

document.addEventListener('DOMContentLoaded', () => {
    try {
        // Select timeline items, education cards, and AI definition box
        const animatedElements = document.querySelectorAll('.timeline-item, .edu-card, .ai-definition-box');

        // Safety check
        if (animatedElements.length === 0) {
            console.warn('No animated elements found in the DOM.');
            return;
        }

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.2
        };

        const observer = new IntersectionObserver((entries, observer) => {
            try {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            } catch (observerError) {
                console.error('Error in IntersectionObserver callback:', observerError);
            }
        }, observerOptions);

        animatedElements.forEach(item => {
            try {
                observer.observe(item);
            } catch (observeError) {
                console.error('Error observing item:', item, observeError);
            }
        });

    } catch (e) {
        console.error('Critical initialization error:', e);
    }

    // --- IMPROVED RIPPLE EFFECT ---
    function createRipple(e) {
        try {
            const button = e.currentTarget;
            const circle = document.createElement("span");
            const diameter = Math.max(button.clientWidth, button.clientHeight);
            const radius = diameter / 2;

            // Get click coordinates relative to button
            const rect = button.getBoundingClientRect();
            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${e.clientX - rect.left - radius}px`;
            circle.style.top = `${e.clientY - rect.top - radius}px`;
            circle.classList.add("ripple");

            // Remove existing ripples to prevent buildup
            const existingRipple = button.querySelector(".ripple");
            if (existingRipple) {
                existingRipple.remove();
            }

            button.appendChild(circle);
        } catch (err) {
            console.error("Ripple error:", err);
        }
    }

    // Attach ripple to existing buttons initially
    try {
        const rippleButtons = document.querySelectorAll('.submit-btn, .options-grid button, .modern-btn');
        rippleButtons.forEach(btn => {
            btn.addEventListener('click', createRipple);
        });
    } catch (e) {
        console.warn("Initial ripple attachment failed", e);
    }

    // --- LESSON MODAL LOGIC ---
    window.openLesson = function (modalId) {
        try {
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
            }
        } catch (e) {
            console.error("Error opening lesson:", e);
        }
    };

    window.closeLesson = function (modalId) {
        try {
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = ''; // Restore scrolling

                // Optional: Stop video by re-setting src (Safety check added)
                const iframe = modal.querySelector('iframe');
                if (iframe) {
                    const src = iframe.src;
                    iframe.src = '';
                    iframe.src = src;
                }
            }
        } catch (e) {
            console.error("Error closing lesson:", e);
        }
    };

    // Close modal when clicking outside
    window.addEventListener('click', function (e) {
        try {
            if (e.target.classList.contains('modal-overlay')) {
                // Find which one is active and close it
                const activeModal = document.querySelector('.modal-overlay.active');
                if (activeModal) {
                    window.closeLesson(activeModal.id);
                }
            }
        } catch (e) {
            console.error("Error clicking outside modal:", e);
        }
    });

    // --- 40 QUESTIONS DATA (EdTech) ---
    const allQuestions = [
        // --- Introduction & History (1-5) ---
        {
            question: "เทคโนโลยีการศึกษา (Educational Technology) หมายถึงอะไร?",
            options: ["การใช้คอมพิวเตอร์เล่นเกม", "การนำความรู้ทางวิทยาศาสตร์มาประยุกต์ใช้เพื่อแก้ปัญหาทางการศึกษา", "การเรียนเขียนโปรแกรมเท่านั้น", "การซ่อมบำรุงอุปกรณ์คอมพิวเตอร์"],
            correct: 1
        },
        {
            question: "ยุคการศึกษา 1.0 (Traditional) เน้นวิธีการสอนแบบใด?",
            options: ["การสอนผ่านออนไลน์", "การใช้ AR/VR", "การบรรยายและการท่องจำจากครู", "การใช้ AI ช่วยสอน"],
            correct: 2
        },
        {
            question: "นวัตกรรมใดเกิดขึ้นในยุค 2.0 (Audio-Visual)?",
            options: ["อินเทอร์เน็ตความเร็วสูง", "วิทยุและโทรทัศน์เพื่อการศึกษา", "ปัญญาประดิษฐ์", "Blockchain"],
            correct: 1
        },
        {
            question: "CAI ย่อมาจากอะไร?",
            options: ["Computer Assisted Instruction", "Central Art Intelligence", "Creative Application Interface", "Cyber Artificial Internet"],
            correct: 0
        },
        {
            question: "ลักษณะเด่นของการศึกษา 4.0 คืออะไร?",
            options: ["เน้นครูเป็นศูนย์กลาง", "เน้นการท่องจำ", "Personalized Learning และการใช้ AI", "ห้ามใช้อุปกรณ์อิเล็กทรอนิกส์"],
            correct: 2
        },

        // --- Unit 1: Application (6-13) ---
        {
            question: "Flipped Classroom คืออะไร?",
            options: ["การเรียนในห้องเรียนกลับหัว", "การเรียนเนื้อหาที่บ้านและทำกิจกรรมที่โรงเรียน", "การเรียนเฉพาะวิชาพละศึกษา", "การสอบก่อนเรียนทุกครั้ง"],
            correct: 1
        },
        {
            question: "Blended Learning หมายถึงอะไร?",
            options: ["การเรียนผสมผสานระหว่างออนไลน์และออฟไลน์", "การเรียนวิชาเคมี", "การเรียนโดยไม่มีครู", "การเรียนผ่านวิทยุเท่านั้น"],
            correct: 0
        },
        {
            question: "ข้อใดคือตัวอย่างของ Game-based Learning?",
            options: ["การอ่านหนังสือเรียน", "การเล่นเกม Minecraft Education เพื่อเรียนรู้", "การฟังบรรยาย 3 ชั่วโมง", "การคัดลายมือ"],
            correct: 1
        },
        {
            question: "ข้อดีของ Mobile Learning (m-Learning) คือ?",
            options: ["หน้าจอใหญ่กว่าคอมพิวเตอร์", "เรียนรู้ได้ทุกที่ ทุกเวลา", "ไม่ต้องใช้อินเทอร์เน็ต", "ราคาแพงกว่า"],
            correct: 1
        },
        {
            question: "MOOC ย่อมาจาก?",
            options: ["Massive Open Online Course", "Mobile Online Open Class", "Master Of Online Computer", "Media Open Offset Center"],
            correct: 0
        },
        {
            question: "การเรียนรู้ที่ผู้เรียนเป็นศูนย์กลาง (Student-centered) คือ?",
            options: ["ครูพูดคนเดียว", "ผู้เรียนมีส่วนร่วมและสร้างองค์ความรู้เอง", "ผู้เรียนนั่งสมาธิ", "ผู้ปกครองเรียนแทน"],
            correct: 1
        },
        {
            question: "Gamification คือการนำสิ่งใดมาใช้?",
            options: ["กลไกของเกมมาใช้ในบริบทอื่นที่ไม่ใช่เกม", "การเล่นเกมให้จบ", "การซื้อไอเทมในเกม", "การห้ามเล่นเกม"],
            correct: 0
        },
        {
            question: "VR (Virtual Reality) ช่วยในการเรียนรู้เรื่องใดได้ดีที่สุด?",
            options: ["การฝึกพิมพ์ดีด", "การจำลองสถานการณ์ที่อันตรายหรือเข้าถึงยาก", "การคิดเลขเร็ว", "การเขียนเรียงความ"],
            correct: 1
        },

        // --- Unit 2: Tools & Platforms (14-22) ---
        {
            question: "Google Classroom จัดเป็นเครื่องมือประเภทใด?",
            options: ["Video Editor", "LMS (Learning Management System)", "Social Media", "Anti-virus"],
            correct: 1
        },
        {
            question: "ข้อใดไม่ใช่เครื่องมือ Google Workspace for Education?",
            options: ["Google Docs", "Google Slides", "Adobe Photoshop", "Google Drive"],
            correct: 2
        },
        {
            question: "Kahoot! มักใช้เพื่อวัตถุประสงค์ใด?",
            options: ["พิมพ์เอกสารราชการ", "สร้างแบบทดสอบเกมเพื่อความสนุกสนาน", "ตัดต่อวิดีโอ", "เขียนโปรแกรม"],
            correct: 1
        },
        {
            question: "Padlet เปรียบเสมือนสิ่งใดในห้องเรียน?",
            options: ["กระดานบอร์ดออนไลน์สำหรับแปะโพสต์อิท", "ไม้เรียวครู", "สมุดการบ้าน", "ลำโพงขยายเสียง"],
            correct: 0
        },
        {
            question: "Zoom และ Google Meet เป็นเครื่องมือประเภทใด?",
            options: ["Video Conference", "LMS", "Programming IDE", "Graphic Design"],
            correct: 0
        },
        {
            question: "LMS ย่อมาจาก?",
            options: ["Learning Management System", "Local Media Service", "Long Message System", "Linear Math Solution"],
            correct: 0
        },
        {
            question: "ข้อใดคือแพลตฟอร์มสำหรับสร้างห้องเรียนออนไลน์?",
            options: ["Spotify", "Netflix", "Google Classroom", "Tiktok"],
            correct: 2
        },
        {
            question: "Canva ใช้ทำอะไรได้ดีที่สุด?",
            options: ["เขียนโค้ดภาษา C", "ออกแบบงานกราฟิกและสื่อการสอน", "จัดการฐานข้อมูล", "ป้องกันไวรัส"],
            correct: 1
        },
        {
            question: "ข้อใดเป็นเครื่องมือสำหรับการวัดผลออนไลน์?",
            options: ["Google Forms", "Winamp", "Notepad", "Calculator"],
            correct: 0
        },

        // --- Unit 3: Lesson Design (23-31) ---
        {
            question: "ADDIE Model ขั้นตอนแรก 'A' คืออะไร?",
            options: ["Action", "Analysis (วิเคราะห์)", "Ask", "Apply"],
            correct: 1
        },
        {
            question: "ขั้นตอนสุดท้ายของ ADDIE Model คือ?",
            options: ["Evaluation (ประเมินผล)", "Execute", "Enter", "End"],
            correct: 0
        },
        {
            question: "SAM Model มีจุดเด่นคือ?",
            options: ["ทำงานครั้งเดียวจบ", "ทำซ้ำและแก้ไขเร็ว (Iterative)", "ใช้เวลานานมาก", "ไม่ต้องมีการวางแผน"],
            correct: 1
        },
        {
            question: "วัตถุประสงค์เชิงพฤติกรรมควรมีลักษณะอย่างไร?",
            options: ["วัดผลและสังเกตได้", "เป็นนามธรรม", "เข้าใจยาก", "ยาวที่สุดเท่าที่จะทำได้"],
            correct: 0
        },
        {
            question: "การประเมินแบบ Formative คือ?",
            options: ["การสอบปลายภาค", "การประเมินระหว่างเรียนเพื่อปรับปรุง", "การประเมินครู", "การประเมินสถานที่"],
            correct: 1
        },
        {
            question: "แผนการสอนที่ดีควรเริ่มจากสิ่งใด?",
            options: ["การเลือกเครื่องมือหรูๆ", "การกำหนดวัตถุประสงค์การเรียนรู้", "การสั่งการบ้าน", "การเช็คชื่อ"],
            correct: 1
        },
        {
            question: "Bloom's Taxonomy เกี่ยวข้องกับอะไร?",
            options: ["การจัดสวน", "ลำดับขั้นการเรียนรู้ทางพุทธิพิสัย", "การทำอาหาร", "กฎหมายคอมพิวเตอร์"],
            correct: 1
        },
        {
            question: "Active Learning คือ?",
            options: ["การนั่งฟังเฉยๆ", "กระบวนการเรียนรู้ที่ผู้เรียนได้ลงมือทำและคิดวิเคราะห์", "การเรียนพละ", "การเรียนแบบเร่งรัด"],
            correct: 1
        },
        {
            question: "Micro-learning คือ?",
            options: ["การเรียนรู้เรื่องขนาดเล็ก", "การเรียนรู้เนื้อหาสั้นๆ กระชับ จบในเวลาสั้น", "การเรียนรู้เกี่ยวกับจุลินทรีย์", "การใช้กล้องจุลทรรศน์"],
            correct: 1
        },

        // --- Unit 4: Content Creation & Rights (32-40) ---
        {
            question: "หลักการออกแบบ Infographic ที่ดีคือ?",
            options: ["ใส่ตัวหนังสือเยอะๆ", "ย่อข้อมูลให้เข้าใจง่ายด้วยภาพ", "ใช้สีสะท้อนแสงทั้งภาพ", "ห้ามใส่รูปภาพ"],
            correct: 1
        },
        {
            question: "Storytelling มีความสำคัญในการสร้างสื่ออย่างไร?",
            options: ["ช่วยให้เนื้อหาน่าติดตามและจดจำง่าย", "ทำให้วิดีโอยาวขึ้น", "ไม่มีประโยชน์", "ทำให้ไฟล์ใหญ่ขึ้น"],
            correct: 0
        },
        {
            question: "AR (Augmented Reality) คือ?",
            options: ["โลกเสมือนจริงทั้งใบ", "การซ้อนภาพจำลองลงบนโลกจริง", "แว่นตากันแดด", "การฉายหนังกลางแปลง"],
            correct: 1
        },
        {
            question: "ลิขสิทธิ์ (Copyright) คุ้มครองอะไร?",
            options: ["ความคิดในหัว", "ผลงานที่สร้างสรรค์และแสดงออกมาเป็นรูปธรรม", "ชื่อคน", "สัตว์เลี้ยง"],
            correct: 1
        },
        {
            question: "Fair Use หมายถึง?",
            options: ["การใช้ผลงานของผู้อื่นโดยชอบธรรมตามข้อยกเว้นกฎหมาย", "การขโมยงาน", "การขายงานราคาถูก", "การประกวดนางงาม"],
            correct: 0
        },
        {
            question: "Creative Commons (CC) คือ?",
            options: ["สัญญาอนุญาตให้ผู้อื่นนำผลงานไปใช้ได้ตามเงื่อนไข", "ชื่อโปรแกรมตัดต่อ", "ชื่อยี่ห้อกล้อง", "กฎหมายจราจร"],
            correct: 0
        },
        {
            question: "การนำรูปจาก Google มาใช้โดยไม่ตรวจสอบลิขสิทธิ์ เป็นสิ่งที่ควรทำหรือไม่?",
            options: ["ควรทำ เพราะง่ายดี", "ไม่ควรทำ อาจละเมิดลิขสิทธิ์", "ทำได้ถ้ารูปสวย", "ทำได้ถ้าไม่บอกใคร"],
            correct: 1
        },
        {
            question: "ข้อใดคือโปรแกรมตัดต่อวิดีโอ?",
            options: ["Microsoft Word", "Adobe Premiere Pro / CapCut", "Excel", "Paint"],
            correct: 1
        },
        {
            question: "ในการทำสื่อการสอน ควรคำนึงถึงสิ่งใดเป็นอันดับแรก?",
            options: ["ความสวยงาม", "กลุ่มเป้าหมายและวัตถุประสงค์", "งบประมาณ", "ความยาว"],
            correct: 1
        }
    ];

    try {
        // Quiz State
        let currentQuestionIndex = 0;
        let score = 0;

        // DOM Elements (Safely selected)
        const quizStartScreen = document.getElementById('quiz-start-screen');
        const quizGameScreen = document.getElementById('quiz-game-screen');
        const quizResultScreen = document.getElementById('quiz-result-screen');
        const startBtn = document.getElementById('start-btn');
        const restartBtn = document.getElementById('restart-btn');

        const questionTextEl = document.getElementById('question-text');
        const optionsContainer = document.getElementById('options-container');
        const countDisplay = document.getElementById('question-count');
        const scoreDisplay = document.getElementById('score-display');
        const finalScoreDisplay = document.getElementById('final-score');
        const feedbackText = document.getElementById('feedback-text');

        // --- GAME LOGIC ---

        function showScreen(screen) {
            try {
                // Hide all
                [quizStartScreen, quizGameScreen, quizResultScreen].forEach(s => {
                    if (s) s.classList.remove('active');
                });
                // Show specific
                if (screen) screen.classList.add('active');
            } catch (err) {
                console.error("Error showing screen:", err);
            }
        }

        function startGame() {
            try {
                score = 0;
                currentQuestionIndex = 0;
                showScreen(quizGameScreen);
                loadQuestion();
            } catch (err) {
                console.error("Error starting game:", err);
            }
        }

        function loadQuestion() {
            try {
                if (currentQuestionIndex >= allQuestions.length) {
                    endGame();
                    return;
                }

                const q = allQuestions[currentQuestionIndex];

                // Update UI
                if (questionTextEl) questionTextEl.textContent = `${currentQuestionIndex + 1}. ${q.question}`;
                if (countDisplay) countDisplay.textContent = `ข้อที่ ${currentQuestionIndex + 1} / ${allQuestions.length}`;
                if (scoreDisplay) scoreDisplay.textContent = `คะแนน: ${score}`;

                // Create Options
                if (optionsContainer) {
                    optionsContainer.innerHTML = ''; // Clear old buttons

                    q.options.forEach((optText, idx) => {
                        const btn = document.createElement('button');
                        btn.className = 'quiz-option-btn';
                        btn.textContent = optText;
                        btn.onclick = (e) => handleAnswer(idx, btn, e);
                        // Add ripple listener dynamically
                        btn.addEventListener('click', createRipple);
                        optionsContainer.appendChild(btn);
                    });
                }
            } catch (err) {
                console.error("Error loading question:", err);
            }
        }

        function handleAnswer(selectedIndex, btn, e) {
            try {
                // Prevent double clicks
                if (btn.disabled) return;

                // Disable all buttons immediately
                const allBtns = optionsContainer.querySelectorAll('.quiz-option-btn');
                allBtns.forEach(b => b.disabled = true);

                const correctIndex = allQuestions[currentQuestionIndex].correct;
                if (selectedIndex === correctIndex) {
                    score++;
                    btn.classList.add('correct');
                } else {
                    btn.classList.add('wrong');
                    // Highlight correct one
                    allBtns[correctIndex].classList.add('correct');
                }

                // Wait and go next
                setTimeout(() => {
                    currentQuestionIndex++;
                    loadQuestion();
                }, 1000); // 1 second delay
            } catch (err) {
                console.error("Error handling answer:", err);
            }
        }

        function endGame() {
            try {
                showScreen(quizResultScreen);
                if (finalScoreDisplay) finalScoreDisplay.textContent = `${score} / ${allQuestions.length}`;

                let msg = "";
                const percentage = (score / allQuestions.length) * 100;
                if (percentage >= 80) msg = "สุดยอด! คุณคือผู้เชี่ยวชาญ AI! 🏆";
                else if (percentage >= 50) msg = "เก่งมาก! พัฒนาต่อไปนะ 📚";
                else msg = "พยายามเข้า! ลองศึกษาเพิ่มอีกนิดนะ ✌️";

                if (feedbackText) feedbackText.textContent = msg;
            } catch (err) {
                console.error("Error ending game:", err);
            }
        }

        // --- EVENT LISTENERS ---
        if (startBtn) startBtn.addEventListener('click', startGame);
        if (restartBtn) restartBtn.addEventListener('click', startGame);

        // Initialize - Check if we need to show start screen
        if (quizStartScreen) {
            showScreen(quizStartScreen);
        }

    } catch (criticalError) {
        console.error("Critical error in Quiz initialization:", criticalError);
    }
});
