import React, { useState, useEffect } from 'react';
import { RotateCcw, Clock } from 'lucide-react';

const HackDaysQuiz = () => {
  const quizData = [
    {
      "id": 1,
      "options": ["dict","set","tuple","list","str"],
      "question": "Quels types sont mutables en Python ?",
      "shuffled_answers": [0,1,3]
    },
    {
      "id": 2,
      "options": ["PCA","Régression logistique","SVM","Random Forest","KMeans"],
      "question": "Quels algorithmes sont supervisés ?",
      "shuffled_answers": [1,2,3]
    },
    {
      "id": 3,
      "options": ["loop","for","while","repeat","do-while"],
      "question": "Quels types de boucles existent en Python ?",
      "shuffled_answers": [1,2]
    },
    {
      "id": 4,
      "options": ["TensorFlow","Flask","Django","PyTorch","scikit-learn"],
      "question": "Quels sont des frameworks Python pour le Machine Learning ?",
      "shuffled_answers": [0,3,4]
    },
    {
      "id": 5,
      "options": ["tuple","dict keys","list","str","set"],
      "question": "Quelles structures de données en Python ne supportent pas les doublons ?",
      "shuffled_answers": [1,4]
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [userAnswers, setUserAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(60);

  // Gestion du minuteur
  useEffect(() => {
    if (timeLeft > 0 && !quizCompleted) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !quizCompleted) {
      // Temps écoulé, passer automatiquement à la question suivante
      submitAnswer();
    }
  }, [timeLeft, quizCompleted]);

  // Réinitialiser le minuteur lors du changement de question
  useEffect(() => {
    setTimeLeft(60);
  }, [currentQuestion]);

  const handleAnswerToggle = (optionIndex) => {
    const newSelectedAnswers = [...selectedAnswers];
    if (newSelectedAnswers.includes(optionIndex)) {
      setSelectedAnswers(newSelectedAnswers.filter(ans => ans !== optionIndex));
    } else {
      setSelectedAnswers([...newSelectedAnswers, optionIndex]);
    }
  };

  const submitAnswer = () => {
    const newUserAnswers = { ...userAnswers };
    newUserAnswers[currentQuestion] = [...selectedAnswers];
    setUserAnswers(newUserAnswers);
    
    // Aller directement à la question suivante
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswers([]);
    } else {
      setQuizCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setQuizCompleted(false);
    setUserAnswers({});
    setTimeLeft(60);
  };

  const getTimerColor = () => {
    if (timeLeft > 30) return 'text-green-600';
    if (timeLeft > 10) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getTimerBgColor = () => {
    if (timeLeft > 30) return 'bg-green-100';
    if (timeLeft > 10) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getOptionClass = (optionIndex) => {
    return selectedAnswers.includes(optionIndex) 
      ? 'bg-blue-100 border-blue-500 text-blue-900' 
      : 'bg-white border-gray-300 hover:bg-gray-50';
  };

  const calculateScore = () => {
    let correct = 0;
    quizData.forEach((question, index) => {
      const userAnswer = userAnswers[index] || [];
      const correctAnswer = question.shuffled_answers;
      
      if (userAnswer.length === correctAnswer.length && 
          userAnswer.sort().every((val, idx) => val === correctAnswer.sort()[idx])) {
        correct++;
      }
    });
    return correct;
  };

  if (quizCompleted) {
    const score = calculateScore();
    const percentage = Math.round((score / quizData.length) * 100);
    
    return (
      <div className="max-w-2xl mx-auto p-8 bg-white rounded-lg shadow-lg">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Quiz Terminé!</h2>
          
          <div className="mb-6">
            <div className="text-8xl mb-4">
              {score === quizData.length ? '🎉' : score >= quizData.length / 2 ? '😊' : '📚'}
            </div>
            
            <div className="bg-gray-100 rounded-lg p-6 mb-6">
              <p className="text-2xl font-bold text-gray-800 mb-2">
                Votre Score
              </p>
              <p className="text-4xl font-bold text-blue-600 mb-2">
                {score}/{quizData.length}
              </p>
              <p className="text-xl text-gray-600">
                ({percentage}%)
              </p>
            </div>
            
            <div className="mb-6">
              {percentage === 100 && (
                <p className="text-lg text-green-600 font-medium">Parfait! Excellente maîtrise de Python! 🌟</p>
              )}
              {percentage >= 80 && percentage < 100 && (
                <p className="text-lg text-blue-600 font-medium">Très bien! Vous maîtrisez bien Python! 👍</p>
              )}
              {percentage >= 60 && percentage < 80 && (
                <p className="text-lg text-yellow-600 font-medium">Bien! Continuez à pratiquer Python! 💪</p>
              )}
              {percentage < 60 && (
                <p className="text-lg text-orange-600 font-medium">Keep learning! La pratique fait le maître! 📖</p>
              )}
            </div>
          </div>
          
          <button
            onClick={resetQuiz}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-lg transition-colors flex items-center mx-auto text-lg"
          >
            <RotateCcw className="mr-2 h-5 w-5" />
            Recommencer le Quiz
          </button>
        </div>
      </div>
    );
  }

  const current = quizData[currentQuestion];

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-gray-800">Quiz Python</h1>
          <div className="flex items-center space-x-4">
            <div className={`flex items-center px-3 py-2 rounded-lg ${getTimerBgColor()}`}>
              <Clock className={`h-5 w-5 mr-2 ${getTimerColor()}`} />
              <span className={`font-bold text-lg ${getTimerColor()}`}>
                {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
              </span>
            </div>
            <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
              Question {currentQuestion + 1}/{quizData.length}
            </span>
          </div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div 
            className="bg-blue-500 h-2 rounded-full transition-all duration-300" 
            style={{ width: `${((currentQuestion + 1) / quizData.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          {current.question}
        </h2>
        
        <div className="space-y-3">
          {current.options.map((option, index) => (
            <div
              key={index}
              onClick={() => handleAnswerToggle(index)}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${getOptionClass(index)}`}
            >
              <div className="flex items-center">
                <div className="flex-shrink-0 w-6 h-6 mr-3">
                  {selectedAnswers.includes(index) && (
                    <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                  )}
                  {!selectedAnswers.includes(index) && (
                    <div className="w-4 h-4 border-2 border-gray-400 rounded-full"></div>
                  )}
                </div>
                <span className="font-medium">{option}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={submitAnswer}
          disabled={selectedAnswers.length === 0}
          className={`font-bold py-3 px-8 rounded-lg transition-colors ${
            selectedAnswers.length > 0 
              ? 'bg-blue-500 hover:bg-blue-600 text-white' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {currentQuestion < quizData.length - 1 ? 'Question suivante' : 'Terminer le quiz'}
        </button>
      </div>
    </div>
  );
};

export default HackDaysQuiz;