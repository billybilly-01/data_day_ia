import React, { useState, useEffect } from 'react';
import { RotateCcw, Clock, Code, CheckCircle2, AlertTriangle } from 'lucide-react';
import logo from "../assets/logo.png"

const Quiz = () => {
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [apiSource, setApiSource] = useState('api');
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState([]);
    const [showResults, setShowResults] = useState(false);
    const [userAnswers, setUserAnswers] = useState({});
    const [quizCompleted, setQuizCompleted] = useState(false);
    const [questionTimers, setQuestionTimers] = useState({ 0: 60 });
    const [timeLeft, setTimeLeft] = useState(60);
    const [hoveredOption, setHoveredOption] = useState(null);
    const [hoveredButton, setHoveredButton] = useState(null);

    // Fonction pour récupérer les questions depuis l'API
    const fetchQuestions = async () => {
        try {
            setLoading(true);
            setError(null);

            const API_URL = 'http://127.0.0.1:5000/questions_qcm';
            // console.log('🔄 Tentative de chargement depuis l\'API:', API_URL);

            const response = await fetch(API_URL, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
                timeout: 5000, // 5 secondes
            });

            // console.log('📡 Réponse API reçue, status:', response.status);

            if (!response.ok) {
                throw new Error(`Erreur HTTP ${response.status}: ${response.statusText}`);
            }

            const data = await response.json();
            // console.log("DATA QUESTIONS: ", data);

            if (!data || !Array.isArray(data) || data.length === 0) {
                throw new Error('Aucune question reçue de l\'API');
            }

            // Debug: afficher le format de la première question
            console.log('🔍 Format de la première question:', data[0]);
            console.log('🔍 Propriétés disponibles:', Object.keys(data[0] || {}));

            setQuestions(data);
            setApiSource('api');

        } catch (err) {
            console.error('❌ Erreur lors du chargement depuis l\'API:', err.message);
            setError(err.message);
            setQuestions([]);
            setApiSource('error');

        } finally {
            setLoading(false);
        }
    };

    // Charger les questions au montage du composant
    useEffect(() => {
        fetchQuestions();
    }, []);

    // Fonction pour recommencer le quiz
    const restartQuiz = () => {
        setCurrentQuestion(0);
        setSelectedAnswers([]);
        setUserAnswers({});
        setQuizCompleted(false);
        setShowResults(false);
        setQuestionTimers({ 0: 60 });
        setTimeLeft(60);
        setError(null);
    };

    const isQuestionLocked = userAnswers.hasOwnProperty(currentQuestion);

    const styles = {
        container: {
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '12px',
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
        },
        card: {
            background: 'white',
            borderRadius: '20px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            maxWidth: '900px',
            width: '100%',
            padding: '32px',
            position: 'relative',
            overflow: 'hidden'
        },
        topBorder: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'linear-gradient(90deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4)'
        },
        header: {
            textAlign: 'center',
            marginBottom: '32px'
        },
        title: {
            fontSize: '2.25rem',
            fontWeight: '700',
            color: '#1f2937',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px'
        },
        progressInfo: {
            color: '#6b7280',
            fontSize: '1.125rem',
            fontWeight: '500',
            marginBottom: '20px'
        },
        progressBar: {
            width: '100%',
            height: '10px',
            background: '#e5e7eb',
            borderRadius: '20px',
            overflow: 'hidden'
        },
        progressFill: {
            height: '10px',
            background: 'linear-gradient(90deg, #ff6b6b, #4ecdc4, #45b7d1)',
            borderRadius: '20px',
            transition: 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
        },
        timer: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '24px',
            padding: '16px',
            borderRadius: '12px',
            fontSize: '1.25rem',
            fontWeight: '700',
            border: '2px solid',
            transition: 'all 0.3s ease'
        },
        timerNormal: {
            background: 'linear-gradient(135deg, #f9fafb, #f3f4f6)',
            borderColor: '#d1d5db',
            color: '#374151'
        },
        timerWarning: {
            background: 'linear-gradient(135deg, #fffbeb, #fef3c7)',
            borderColor: '#fbbf24',
            color: '#92400e'
        },
        timerDanger: {
            background: 'linear-gradient(135deg, #fef2f2, #fee2e2)',
            borderColor: '#f87171',
            color: '#dc2626',
            animation: 'pulse 1s infinite'
        },
        timerLocked: {
            background: 'linear-gradient(135deg, #eff6ff, #dbeafe)',
            borderColor: '#93c5fd',
            color: '#1d4ed8'
        },
        questionContainer: {
            textAlign: 'center',
            marginBottom: '32px'
        },
        questionNumber: {
            color: '#9ca3af',
            fontSize: '0.875rem',
            fontWeight: '500',
            marginBottom: '12px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
        },
        question: {
            fontSize: '1.5rem',
            fontWeight: '600',
            color: '#1f2937',
            marginBottom: '16px',
            lineHeight: '1.4'
        },
        instruction: {
            color: '#6b7280',
            fontStyle: 'italic',
            fontSize: '1rem'
        },
        instructionLocked: {
            color: '#dc2626',
            fontWeight: '600'
        },
        optionsContainer: {
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            marginBottom: '32px'
        },
        option: {
            width: '100%',
            padding: '16px 20px',
            textAlign: 'left',
            borderRadius: '12px',
            border: '2px solid',
            background: 'white',
            cursor: 'pointer',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '1.1rem'
        },
        optionNormal: {
            borderColor: '#d1d5db'
        },
        optionHover: {
            borderColor: '#3b82f6',
            boxShadow: '0 8px 25px -5px rgba(0, 0, 0, 0.1)',
            transform: 'translateY(-2px)'
        },
        optionSelected: {
            borderColor: '#10b981',
            background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)',
            boxShadow: '0 10px 30px -5px rgba(16, 185, 129, 0.2)',
            transform: 'translateY(-3px)'
        },
        optionLocked: {
            borderColor: '#d1d5db',
            background: '#f9fafb',
            opacity: 0.7,
            cursor: 'not-allowed'
        },
        optionText: {
            color: '#374151',
            fontWeight: '500'
        },
        checkIcon: {
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: '#10b981',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            opacity: 0,
            transition: 'opacity 0.2s ease',
            flexShrink: 0
        },
        checkIconVisible: {
            opacity: 1
        },
        buttonsContainer: {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '24px',
            flexWrap: 'wrap'
        },
        button: {
            padding: '14px 28px',
            borderRadius: '12px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            minWidth: '140px',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            justifyContent: 'center'
        },
        buttonSecondary: {
            background: 'linear-gradient(135deg, #f3f4f6, #e5e7eb)',
            color: '#6b7280'
        },
        buttonSecondaryHover: {
            background: 'linear-gradient(135deg, #e5e7eb, #d1d5db)',
            boxShadow: '0 8px 25px -5px rgba(0, 0, 0, 0.1)',
            transform: 'translateY(-1px)'
        },
        buttonPrimary: {
            background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
            color: 'white',
            boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.5)'
        },
        buttonPrimaryHover: {
            boxShadow: '0 20px 40px -5px rgba(59, 130, 246, 0.6)',
            transform: 'translateY(-2px)'
        },
        buttonSuccess: {
            background: 'linear-gradient(135deg, #10b981, #059669)',
            color: 'white',
            boxShadow: '0 10px 25px -5px rgba(16, 185, 129, 0.5)'
        },
        buttonSuccessHover: {
            boxShadow: '0 20px 40px -5px rgba(16, 185, 129, 0.6)',
            transform: 'translateY(-2px)'
        },
        buttonDisabled: {
            background: '#f3f4f6',
            color: '#9ca3af',
            cursor: 'not-allowed',
            transform: 'none',
            boxShadow: 'none'
        },
        resultsContainer: {
            minHeight: '100vh',
            background: '#f8f9fa',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
        },
        resultsCard: {
            background: 'white',
            borderRadius: '24px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            maxWidth: '600px',
            width: '100%',
            padding: '48px',
            position: 'relative',
            overflow: 'hidden',
            textAlign: 'center'
        },
        resultsIcon: {
            width: '100px',
            height: '100px',
            background: 'linear-gradient(135deg, #10b981, #059669)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 32px',
            boxShadow: '0 20px 40px -10px rgba(16, 185, 129, 0.4)'
        },
        resultsTitle: {
            fontSize: '2.5rem',
            fontWeight: '700',
            color: '#1f2937',
            marginBottom: '32px'
        },
        score: {
            fontSize: '5rem',
            fontWeight: '800',
            marginBottom: '16px'
        },
        percentage: {
            fontSize: '2rem',
            fontWeight: '700',
            marginBottom: '24px'
        },
        message: {
            fontSize: '1.5rem',
            fontWeight: '600',
            marginBottom: '48px'
        },
        apiIndicator: {
            display: 'inline-flex',
            alignItems: 'center',
            padding: '8px 16px',
            borderRadius: '20px',
            fontSize: '0.875rem',
            fontWeight: '500',
            marginBottom: '16px',
            gap: '8px'
        },
        apiIndicatorSuccess: {
            background: 'linear-gradient(135deg, #d1fae5, #a7f3d0)',
            color: '#065f46',
            border: '1px solid #10b981'
        },
        errorNotice: {
            background: '#fee2e2',
            border: '1px solid #fca5a5',
            color: '#dc2626',
            padding: '12px 16px',
            borderRadius: '8px',
            fontSize: '0.875rem',
            marginTop: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
        }
    };

    useEffect(() => {
        console.log("TEST")
        // Détecter quand l'utilisateur quitte/revient sur l'onglet
        document.addEventListener('visibilitychange', function () {
            if (document.hidden) {
                console.log("Utilisateur a quitté l'onglet")
            } else {
                console.log("Utilisateur est revenu sur l'onglet");
            }
        });

        // Détecter la perte de focus de la fenêtre
        window.addEventListener('blur', function () {
            console.log('Fenêtre a perdu le focus');
        });

        window.addEventListener('focus', function () {
            console.log('Fenêtre a récupéré le focus');
        });
    }, [])

    // Timer effect
    useEffect(() => {
        if (questions.length > 0 && !quizCompleted && !showResults && timeLeft > 0 && !isQuestionLocked) {
            const timer = setTimeout(() => {
                const newTime = timeLeft - 1;
                setTimeLeft(newTime);
                setQuestionTimers(prev => ({
                    ...prev,
                    [currentQuestion]: newTime
                }));
            }, 1000);
            return () => clearTimeout(timer);
        } else if (questions.length > 0 && timeLeft === 0 && !quizCompleted && !isQuestionLocked) {
            handleNext();
        }
    }, [timeLeft, quizCompleted, showResults, currentQuestion, isQuestionLocked, questions]);

    // Question change effect
    useEffect(() => {
        if (questions.length > 0) {
            if (questionTimers[currentQuestion] !== undefined) {
                setTimeLeft(questionTimers[currentQuestion]);
            } else {
                setTimeLeft(60);
                setQuestionTimers(prev => ({
                    ...prev,
                    [currentQuestion]: 60
                }));
            }

            if (userAnswers[currentQuestion]) {
                setSelectedAnswers(userAnswers[currentQuestion]);
            } else {
                setSelectedAnswers([]);
            }
        }
    }, [currentQuestion, questions]);

    const handleAnswerSelect = (optionIndex) => {
        if (isQuestionLocked) return;

        const newSelectedAnswers = selectedAnswers.includes(optionIndex)
            ? selectedAnswers.filter(answer => answer !== optionIndex)
            : [...selectedAnswers, optionIndex];

        setSelectedAnswers(newSelectedAnswers);
    };

    const handleNext = () => {
        if (questions.length === 0) return;

        const newUserAnswers = { ...userAnswers };
        newUserAnswers[currentQuestion] = [...selectedAnswers];
        setUserAnswers(newUserAnswers);

        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            if (!userAnswers[currentQuestion + 1]) {
                setSelectedAnswers([]);
            }
        } else {
            setQuizCompleted(true);
            setShowResults(true);
        }
    };

    const handlePrevious = () => {
        if (questions.length === 0) return;

        if (currentQuestion > 0) {
            setCurrentQuestion(currentQuestion - 1);
        }
    };

    const isCorrectAnswer = (questionIndex, userAnswer) => {
        // Vérifications de sécurité
        if (!questions || !questions[questionIndex] || !userAnswer) {
            // console.log('❌ isCorrectAnswer - Données manquantes:', { questionIndex, userAnswer, hasQuestion: !!questions[questionIndex] });
            return false;
        }

        const question = questions[questionIndex];
        // console.log('🔍 Question analysée:', question);

        // Vérifier différents formats possibles pour les réponses correctes
        let correctAnswers = null;

        if (question.shuffled_answers && Array.isArray(question.shuffled_answers)) {
            correctAnswers = question.shuffled_answers;
        } else if (question.correct_answers && Array.isArray(question.correct_answers)) {
            correctAnswers = question.correct_answers;
        } else if (question.correctAnswers && Array.isArray(question.correctAnswers)) {
            correctAnswers = question.correctAnswers;
        } else if (question.answer && Array.isArray(question.answer)) {
            correctAnswers = question.answer;
        }

        // console.log('✅ Réponses correctes trouvées:', correctAnswers);
        // console.log('👤 Réponses utilisateur:', userAnswer);

        // Vérifier que les deux sont des tableaux
        if (!Array.isArray(correctAnswers) || !Array.isArray(userAnswer)) {
            // console.log('❌ Format incorrect - correctAnswers ou userAnswer n\'est pas un tableau');
            return false;
        }

        // Trier les tableaux pour une comparaison correcte
        const sortedCorrect = [...correctAnswers].sort((a, b) => a - b);
        const sortedUser = [...userAnswer].sort((a, b) => a - b);

        const isCorrect = sortedCorrect.length === sortedUser.length &&
            sortedCorrect.every((answer, index) => answer === sortedUser[index]);

        // console.log('🎯 Résultat comparaison:', {
        //     sortedCorrect,
        //     sortedUser,
        //     isCorrect,
        //     lengthMatch: sortedCorrect.length === sortedUser.length
        // });

        return isCorrect;
    };

    const getScore = () => {
        if (!questions || questions.length === 0 || !userAnswers) {
            // console.log('❌ getScore - Données manquantes:', {
            //     questionsLength: questions?.length,
            //     userAnswersKeys: Object.keys(userAnswers || {})
            // });
            return 0;
        }

        // console.log('📊 Calcul du score - Données disponibles:');
        // console.log('- Questions:', questions.length);
        // console.log('- Réponses utilisateur:', userAnswers);

        let correct = 0;
        Object.keys(userAnswers).forEach(questionIndex => {
            const questionIdx = parseInt(questionIndex);
            // console.log(`\n🔍 Analyse question ${questionIdx}:`);

            if (questionIdx >= 0 && questionIdx < questions.length && userAnswers[questionIndex]) {
                const isCorrect = isCorrectAnswer(questionIdx, userAnswers[questionIndex]);
                // console.log(`✅ Question ${questionIdx} ${isCorrect ? 'CORRECTE' : 'INCORRECTE'}`);
                if (isCorrect) {
                    correct++;
                }
            } else {
                // console.log(`❌ Question ${questionIdx} - Données invalides`);
            }
        });

        // console.log(`🎯 Score final: ${correct}/${Object.keys(userAnswers).length}`);
        return correct;
    };

    const getTimerStyle = () => {
        const baseStyle = { ...styles.timer };
        if (isQuestionLocked) {
            return { ...baseStyle, ...styles.timerLocked };
        } else if (timeLeft <= 10) {
            return { ...baseStyle, ...styles.timerDanger };
        } else if (timeLeft <= 20) {
            return { ...baseStyle, ...styles.timerWarning };
        }
        return { ...baseStyle, ...styles.timerNormal };
    };

    const getOptionStyle = (index) => {
        const baseStyle = { ...styles.option };

        if (isQuestionLocked) {
            return { ...baseStyle, ...styles.optionLocked };
        }

        if (selectedAnswers.includes(index)) {
            return { ...baseStyle, ...styles.optionSelected };
        }

        if (hoveredOption === index) {
            return { ...baseStyle, ...styles.optionNormal, ...styles.optionHover };
        }

        return { ...baseStyle, ...styles.optionNormal };
    };

    const getButtonStyle = (type, isDisabled, buttonId) => {
        const baseStyle = { ...styles.button };

        if (isDisabled) {
            return { ...baseStyle, ...styles.buttonDisabled };
        }

        if (type === 'primary') {
            const primaryStyle = { ...baseStyle, ...styles.buttonPrimary };
            if (hoveredButton === buttonId) {
                return { ...primaryStyle, ...styles.buttonPrimaryHover };
            }
            return primaryStyle;
        }

        if (type === 'success') {
            const successStyle = { ...baseStyle, ...styles.buttonSuccess };
            if (hoveredButton === buttonId) {
                return { ...successStyle, ...styles.buttonSuccessHover };
            }
            return successStyle;
        }

        const secondaryStyle = { ...baseStyle, ...styles.buttonSecondary };
        if (hoveredButton === buttonId) {
            return { ...secondaryStyle, ...styles.buttonSecondaryHover };
        }
        return secondaryStyle;
    };

    // Écran de chargement
    if (loading) {
        return (
            <div style={styles.container}>
                <div style={styles.card}>
                    <div style={styles.topBorder}></div>
                    <div style={{ textAlign: 'center', padding: '60px 40px' }}>
                        <div style={{
                            width: '60px',
                            height: '60px',
                            border: '4px solid #e5e7eb',
                            borderTop: '4px solid #3b82f6',
                            borderRadius: '50%',
                            animation: 'spin 1s linear infinite',
                            margin: '0 auto 24px'
                        }}></div>
                        <h3 style={{ color: '#1f2937', marginBottom: '12px', fontSize: '1.25rem' }}>
                            Chargement du quiz...
                        </h3>
                        <p style={{ color: '#6b7280', fontSize: '1rem' }}>
                            Récupération des questions depuis l'API
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // Écran de résultats
    if (showResults) {
        const score = getScore();
        const percentage = Math.round((score / questions.length) * 100);

        let scoreColor, message;
        if (percentage >= 90) {
            scoreColor = '#10b981';
            message = 'Excellent travail ! 🎉';
        } else if (percentage >= 70) {
            scoreColor = '#f59e0b';
            message = 'Très bien joué ! 👍';
        } else if (percentage >= 50) {
            scoreColor = '#3b82f6';
            message = 'Bon effort ! 😊';
        } else {
            scoreColor = '#ef4444';
            message = 'Continuez à pratiquer ! 💪';
        }

        return (
            <div style={styles.resultsContainer}>
                <div style={styles.resultsCard}>
                    <div style={styles.topBorder}></div>

                    <div style={styles.resultsIcon}>
                        <CheckCircle2 size={50} color="white" />
                    </div>
                    <h2 style={styles.resultsTitle}>Quiz Terminé !</h2>
                    <div style={{ ...styles.score, color: scoreColor }}>
                        {score}/{questions.length}
                    </div>
                    <div style={{ ...styles.percentage, color: scoreColor }}>
                        {percentage}%
                    </div>
                    <div style={{ ...styles.message, color: scoreColor }}>
                        {message}
                    </div>

                    <button type="reset" onClick={() => window.location.reload()}>A bientot</button>

                </div>
            </div>
        );
    }

    // Protection supplémentaire
    if (questions.length === 0 && !loading) {
        return (
            <div style={styles.container}>
                <div style={styles.card}>
                    <div style={styles.topBorder}></div>
                    <div style={{ textAlign: 'center', padding: '40px' }}>
                        <div style={styles.errorNotice}>
                            <AlertTriangle size={24} />
                            <div>
                                <strong>Quiz indisponible</strong><br />
                                {error ? `Erreur API : ${error}` : 'Aucune question disponible'}
                            </div>
                        </div>
                        <button
                            onClick={fetchQuestions}
                            style={getButtonStyle('primary', false, 'retry')}
                            onMouseEnter={() => setHoveredButton('retry')}
                            onMouseLeave={() => setHoveredButton(null)}
                        >
                            <RotateCcw size={20} />
                            Réessayer
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const question = questions[currentQuestion];
    const progress = questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0;

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.topBorder}></div>

                {/* Header */}
                <div style={styles.header}>
                    <h1 style={styles.title}>
                        <img src={logo} style={{ width: 32, height: 32 }} />
                        QUIZ HACKDAY'S IA SGCI
                    </h1>
                    <div style={styles.progressInfo}>
                        Question {currentQuestion + 1} sur {questions.length}
                    </div>
                    <div style={styles.progressBar}>
                        <div
                            style={{ ...styles.progressFill, width: `${progress}%` }}
                        />
                    </div>
                </div>

                {/* Timer */}
                <div style={getTimerStyle()}>
                    {isQuestionLocked ? (
                        <>
                            <CheckCircle2 size={24} style={{ marginRight: '12px' }} />
                            Question déjà répondue ✓
                        </>
                    ) : (
                        <>
                            <Clock size={24} style={{ marginRight: '12px' }} />
                            {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                        </>
                    )}
                </div>

                {/* Question */}
                <div style={styles.questionContainer}>
                    <div style={styles.questionNumber}>
                        Question #{currentQuestion + 1}
                    </div>
                    <h2 style={styles.question}>
                        {question.question}
                    </h2>
                    <p style={isQuestionLocked ? { ...styles.instruction, ...styles.instructionLocked } : styles.instruction}>
                        {isQuestionLocked ? '🔒 Question verrouillée - Réponse déjà enregistrée' : '✨ Sélectionnez toutes les bonnes réponses'}
                    </p>
                </div>

                {/* Options */}
                <div style={styles.optionsContainer}>
                    {question.options && question.options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleAnswerSelect(index)}
                            disabled={isQuestionLocked}
                            style={getOptionStyle(index)}
                            onMouseEnter={() => !isQuestionLocked && setHoveredOption(index)}
                            onMouseLeave={() => setHoveredOption(null)}
                        >
                            <span style={styles.optionText}>
                                {option || `Option ${index + 1}`}
                            </span>
                            <div style={{
                                ...styles.checkIcon,
                                ...(selectedAnswers.includes(index) ? styles.checkIconVisible : {})
                            }}>
                                ✓
                            </div>
                        </button>
                    ))}
                </div>

                {/* Navigation */}
                <div style={styles.buttonsContainer}>
                    <button
                        onClick={handlePrevious}
                        disabled={currentQuestion === 0}
                        style={getButtonStyle('secondary', currentQuestion === 0, 'previous')}
                        onMouseEnter={() => currentQuestion !== 0 && setHoveredButton('previous')}
                        onMouseLeave={() => setHoveredButton(null)}
                    >
                        ← Précédent
                    </button>

                    <button
                        onClick={handleNext}
                        disabled={selectedAnswers.length === 0}
                        style={getButtonStyle('primary', selectedAnswers.length === 0, 'next')}
                        onMouseEnter={() => selectedAnswers.length > 0 && setHoveredButton('next')}
                        onMouseLeave={() => setHoveredButton(null)}
                    >
                        {currentQuestion === questions.length - 1 ? 'Terminer ✓' : 'Suivant →'}
                    </button>
                </div>
            </div>

            <style>{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.5; }
                }
            `}</style>
        </div>
    );
};

export default Quiz;