const quizData = {
    introduction: [
        {
            question: "What is the main role of a nurse?",
            options: [
                "To diagnose every medical condition",
                "To provide patient care and support health and well-being",
                "To perform surgeries independently",
                "To prescribe medication to all patients"
            ],
            answer: 1
        },
        {
            question: "Which of the following is an important responsibility of a nurse?",
            options: [
                "Monitoring vital signs",
                "Performing every patient's surgery",
                "Making hospital policies independently",
                "Diagnosing all medical conditions"
            ],
            answer: 0
        },
        {
            question: "Where can nurses work?",
            options: [
                "Hospitals only",
                "Hospitals and clinics only",
                "Hospitals, schools, clinics and patients' homes",
                "Emergency departments only"
            ],
            answer: 2
        },
        {
            question: "Why are nurses important in healthcare?",
            options: [
                "They replace all other healthcare professionals.",
                "They provide patient care, monitor health and support recovery.",
                "They only complete paperwork.",
                "They only work with patients who are seriously ill."
            ],
            answer: 1
        },
        {
            question: "Which statement about nursing is TRUE?",
            options: [
                "All nurses work in hospitals.",
                "Nurses do not need to continue learning after graduation.",
                "Nursing only involves caring for older adults.",
                "Nurses can specialize in different areas of healthcare."
            ],
            answer: 3
        }
    ],

    specialties: [
        {
            question: "What does RN stand for?",
            options: [
                "Registered Nurse",
                "Regional Nurse",
                "Residential Nurse",
                "Registered Nutritionist"
            ],
            answer: 0
        },
        {
            question: "What is the main difference between an LPN and an RN?",
            options: [
                "LPNs only work in hospitals.",
                "They have different education requirements and scopes of practice.",
                "LPNs cannot provide patient care.",
                "RNs only work with older adults."
            ],
            answer: 1
        },
        {
            question: "What additional education does a Nurse Practitioner (NP) complete?",
            options: [
                "A medical school degree",
                "A practical nursing diploma",
                "Graduate-level nursing education",
                "No additional education"
            ],
            answer: 2
        },
        {
            question: "Which nursing specialty focuses on caring for infants, children and teenagers?",
            options: [
                "Geriatric Nursing",
                "Pediatric Nursing",
                "Oncology Nursing",
                "Emergency Nursing"
            ],
            answer: 1
        },
        {
            question: "Which type of nurse specializes in caring for patients with cancer?",
            options: [
                "Neonatal Nurse",
                "Critical Care Nurse",
                "Oncology Nurse",
                "Community Health Nurse"
            ],
            answer: 2
        }
    ],

    skills: [
        {
            question: "Which of the following is an example of good communication in nursing?",
            options: [
                "Avoiding patients' questions",
                "Explaining health information clearly",
                "Ignoring patients' concerns",
                "Only communicating with doctors"
            ],
            answer: 1
        },
        {
            question: "What does empathy mean in nursing?",
            options: [
                "Making decisions without considering patients",
                "Avoiding emotional conversations",
                "Understanding and considering another person's feelings",
                "Completing tasks as quickly as possible"
            ],
            answer: 2
        },
        {
            question: "Why are observation skills important for nurses?",
            options: [
                "They help nurses recognize changes in a patient's condition.",
                "They allow nurses to avoid communicating with patients.",
                "They replace the need for patient assessments.",
                "They help nurses complete paperwork faster."
            ],
            answer: 0
        },
        {
            question: "Why is teamwork important in healthcare?",
            options: [
                "It allows nurses to work without other professionals.",
                "It reduces the need to communicate.",
                "It gives every healthcare professional the same responsibilities.",
                "It helps healthcare professionals share information and coordinate patient care."
            ],
            answer: 3
        },
        {
            question: "What is the main purpose of nursing documentation?",
            options: [
                "To record only a patient's personal information.",
                "To keep accurate records of patient care and important observations.",
                "To replace communication between healthcare professionals.",
                "To record information only when a patient requests it."
            ],
            answer: 1
        }
    ],

    vitalSigns: [
        {
            question: "What does heart rate measure?",
            options: [
                "The amount of oxygen in the blood",
                "The number of heartbeats per minute",
                "The force of blood against artery walls",
                "The number of breaths per minute"
            ],
            answer: 1
        },
        {
            question: "What are the two numbers in a blood pressure reading?",
            options: [
                "Heart rate and respiratory rate",
                "Body temperature and oxygen saturation",
                "Systolic pressure and diastolic pressure",
                "Oxygen level and heart rate"
            ],
            answer: 2
        },
        {
            question: "What does respiratory rate measure?",
            options: [
                "The number of breaths taken per minute",
                "The number of heartbeats per minute",
                "The amount of oxygen in the blood",
                "The body's temperature"
            ],
            answer: 0
        },
        {
            question: "Which device is commonly used to measure oxygen saturation?",
            options: [
                "Thermometer",
                "Blood pressure cuff",
                "Stethoscope",
                "Pulse oximeter"
            ],
            answer: 3
        },
        {
            question: "Why do nurses regularly monitor a patient's vital signs?",
            options: [
                "To determine a patient's height",
                "To monitor health and recognize changes in a patient's condition",
                "To identify a patient's medical history",
                "To measure how much food a patient eats"
            ],
            answer: 1
        }
    ],

    patientSafety: [
        {
            question: "Why is hand hygiene important in healthcare?",
            options: [
                "It helps prevent the spread of germs.",
                "It helps patients recover faster from every illness.",
                "It replaces the need for protective equipment.",
                "It prevents all infections."
            ],
            answer: 0
        },
        {
            question: "What does infection prevention and control (IPAC) focus on?",
            options: [
                "Making hospital rooms more comfortable.",
                "Reducing the spread of infections in healthcare settings.",
                "Monitoring patients' blood pressure.",
                "Organizing patient appointments."
            ],
            answer: 1
        },
        {
            question: "Which two identifiers are commonly used to confirm a patient's identity?",
            options: [
                "Room number and hospital floor.",
                "Age and room number.",
                "Full name and date of birth.",
                "Bed number and doctor's name."
            ],
            answer: 2
        },
        {
            question: "What does PPE stand for?",
            options: [
                "Patient Protection Equipment.",
                "Personal Protective Equipment.",
                "Professional Patient Evaluation.",
                "Personal Prevention Essentials."
            ],
            answer: 1
        },
        {
            question: "What does patient confidentiality mean?",
            options: [
                "Sharing patient information with anyone who asks.",
                "Avoiding all communication with patients' families.",
                "Keeping patient information private and sharing it only when appropriate.",
                "Allowing anyone in the hospital to access medical records."
            ],
            answer: 2
        }
    ],

    medicalEquipment: [
        {
            question: "What is a stethoscope mainly used for?",
            options: [
                "Measuring body temperature.",
                "Listening to sounds inside the body.",
                "Measuring blood pressure.",
                "Checking oxygen saturation."
            ],
            answer: 1
        },
        {
            question: "Which piece of equipment is used to measure blood pressure?",
            options: [
                "Thermometer.",
                "Pulse oximeter.",
                "Blood pressure monitor.",
                "Stethoscope."
            ],
            answer: 2
        },
        {
            question: "What does a pulse oximeter measure?",
            options: [
                "Oxygen saturation in the blood.",
                "Body temperature.",
                "Blood pressure.",
                "Body weight."
            ],
            answer: 0
        },
        {
            question: "What is the purpose of IV equipment?",
            options: [
                "Helping patients move around.",
                "Listening to a patient's heartbeat.",
                "Measuring respiratory rate.",
                "Delivering fluids or certain medications into a vein."
            ],
            answer: 3
        },
        {
            question: "Which of the following is an example of personal protective equipment (PPE)?",
            options: [
                "Hospital bed.",
                "Medical gloves.",
                "Wheelchair.",
                "Thermometer."
            ],
            answer: 1
        }
    ],

    nursingEducation: [
        {
            question: "What degree is generally required to become a Registered Nurse (RN) in British Columbia?",
            options: [
                "Bachelor of Science in Nursing (BSN)",
                "High school diploma only",
                "Medical assistant certificate",
                "Master's degree in medicine"
            ],
            answer: 0
        },
        {
            question: "What is the purpose of clinical placements in nursing school?",
            options: [
                "To replace all classroom learning.",
                "To allow students to gain supervised practical experience in healthcare settings.",
                "To allow students to work independently as nurses before graduating.",
                "To focus only on written examinations."
            ],
            answer: 1
        },
        {
            question: "Which subject is commonly studied in nursing school?",
            options: [
                "Architecture",
                "Automotive engineering",
                "Anatomy and physiology",
                "Graphic design"
            ],
            answer: 2
        },
        {
            question: "What examination is generally required for RN registration in British Columbia?",
            options: [
                "MCAT",
                "NCLEX-RN",
                "LSAT",
                "SAT"
            ],
            answer: 1
        },
        {
            question: "Why is continuing education important for nurses?",
            options: [
                "It allows nurses to stop following professional standards.",
                "It is only necessary during nursing school.",
                "It helps nurses keep their knowledge and skills up to date.",
                "It replaces practical nursing experience."
            ],
            answer: 2
        }
    ]
};


document.addEventListener("DOMContentLoaded", () => {
    const quizElement = document.querySelector("[data-quiz]");

    if (!quizElement) {
        return;
    }

    const quizName = quizElement.dataset.quiz;
    const questions = quizData[quizName];

    if (!questions) {
        return;
    }

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    const letters = ["A", "B", "C", "D"];


    function renderQuestion() {
        answered = false;

        const question = questions[currentQuestion];

        quizElement.innerHTML = `
            <div class="quiz-header">
                <div>
                    <p class="quiz-label">Test Your Knowledge</p>
                    <p class="quiz-progress">
                        Question ${currentQuestion + 1} of ${questions.length}
                    </p>
                </div>

                <span class="quiz-score">
                    Score: ${score}
                </span>
            </div>

            <h2 class="quiz-question">
                ${question.question}
            </h2>

            <div class="quiz-options">
                ${question.options
                    .map(
                        (option, index) => `
                            <button
                                type="button"
                                class="quiz-option"
                                data-answer="${index}"
                            >
                                <span class="quiz-option-letter">
                                    ${letters[index]}
                                </span>

                                <span>
                                    ${option}
                                </span>
                            </button>
                        `
                    )
                    .join("")}
            </div>

            <div
                class="quiz-feedback"
                aria-live="polite"
            ></div>

            <div class="quiz-actions">
                <button
                    type="button"
                    class="button button-primary quiz-next"
                    hidden
                >
                    ${
                        currentQuestion === questions.length - 1
                            ? "View Results"
                            : "Next Question"
                    }
                </button>
            </div>
        `;

        const optionButtons =
            quizElement.querySelectorAll(".quiz-option");

        optionButtons.forEach((button) => {
            button.addEventListener("click", () => {
                selectAnswer(button);
            });
        });

        const nextButton =
            quizElement.querySelector(".quiz-next");

        nextButton.addEventListener("click", () => {
            currentQuestion += 1;

            if (currentQuestion < questions.length) {
                renderQuestion();
            } else {
                renderResults();
            }
        });
    }


    function selectAnswer(selectedButton) {
        if (answered) {
            return;
        }

        answered = true;

        const selectedAnswer =
            Number(selectedButton.dataset.answer);

        const question = questions[currentQuestion];

        const optionButtons =
            quizElement.querySelectorAll(".quiz-option");

        const feedback =
            quizElement.querySelector(".quiz-feedback");

        const nextButton =
            quizElement.querySelector(".quiz-next");

        optionButtons.forEach((button) => {
            button.disabled = true;

            const answerIndex =
                Number(button.dataset.answer);

            if (answerIndex === question.answer) {
                button.classList.add("correct");
            }
        });

        if (selectedAnswer === question.answer) {
            score += 1;

            selectedButton.classList.add("correct");

            feedback.innerHTML = `
                <p class="feedback-correct">
                    Correct! Great job. You got it right!
                </p>
            `;
        } else {
            selectedButton.classList.add("incorrect");

            const correctAnswer =
                question.options[question.answer];

            feedback.innerHTML = `
                <p class="feedback-incorrect">
                    Not quite! The correct answer is
                    <strong>
                        ${letters[question.answer]}.
                        ${correctAnswer}
                    </strong>
                    Reread this section once more.
                </p>
            `;
        }

        nextButton.hidden = false;
    }


    function renderResults() {
        let resultMessage = "";

        if (score === 5) {
            resultMessage =
                "Excellent! You have a great understanding of nursing skills and patient care.";
        } else if (score >= 3) {
            resultMessage =
                "Good job! Review the sections you found challenging.";
        } else {
            resultMessage =
                "Keep learning! Go through the page again and give it another try.";
        }

        quizElement.innerHTML = `
            <div class="quiz-results">
                <p class="quiz-label">
                    Quiz Complete
                </p>

                <h2>
                    You scored ${score}/5! Great work!
                </h2>

                <p class="quiz-result-message">
                    ${resultMessage}
                </p>

                <button
                    type="button"
                    class="button button-primary quiz-retry"
                >
                    Try Again
                </button>
            </div>
        `;

        const retryButton =
            quizElement.querySelector(".quiz-retry");

        retryButton.addEventListener("click", () => {
            currentQuestion = 0;
            score = 0;

            renderQuestion();
        });
    }

    renderQuestion();
});