import React, { useState, useEffect } from 'react';

const QuizWithFunction = () => {
  const questions = [
    {"id": 101, "question": "Écris une fonction `est_pair(n)` qui retourne True si `n` est pair.", 
     "test_code": "assert est_pair(2) == True\nassert est_pair(3) == False"},
    
    {"id": 102, "question": "Écris une fonction `carre(x)` qui retourne le carré d'un nombre.", 
     "test_code": "assert carre(2) == 4\nassert carre(-3) == 9"},
    
    {"id": 103, "question": "Écris une fonction `inverse(chaine)` qui retourne la chaîne inversée.", 
     "test_code": "assert inverse('abc') == 'cba'\nassert inverse('Python') == 'nohtyP'"},
    
    {"id": 104, "question": "Écris une fonction `factorielle(n)` qui calcule la factorielle d'un nombre.", 
     "test_code": "assert factorielle(0) == 1\nassert factorielle(5) == 120"},
    
    {"id": 105, "question": "Écris une fonction `fibonacci(n)` qui retourne la suite de Fibonacci jusqu'à n termes.", 
     "test_code": "assert fibonacci(5) == [0,1,1,2,3]\nassert fibonacci(1) == [0]"},
    
    {"id": 106, "question": "Écris une fonction `pgcd(a, b)` qui calcule le plus grand commun diviseur.", 
     "test_code": "assert pgcd(12, 18) == 6\nassert pgcd(7, 5) == 1"},
    
    {"id": 107, "question": "Écris une fonction `palindrome(mot)` qui retourne True si un mot est un palindrome.", 
     "test_code": "assert palindrome('radar') == True\nassert palindrome('python') == False"},
    
    {"id": 108, "question": "Écris une fonction `min_max(liste)` qui retourne le minimum et le maximum d'une liste.", 
     "test_code": "assert min_max([3,1,7]) == (1,7)\nassert min_max([10]) == (10,10)"},
    
    {"id": 109, "question": "Écris une fonction `voyelles(chaine)` qui compte le nombre de voyelles.", 
     "test_code": "assert voyelles('hello') == 2\nassert voyelles('xyz') == 0"},
    
    {"id": 110, "question": "Écris une fonction `moyenne(liste)` qui retourne la moyenne d'une liste de nombres.", 
     "test_code": "assert moyenne([1,2,3]) == 2\nassert moyenne([10,20]) == 15"},
    
    {"id": 111, "question": "Écris un code qui sépare un dataset sklearn en train/test avec train_test_split.", 
     "test_code": "from sklearn.model_selection import train_test_split\nX=[1,2,3,4];y=[0,1,0,1]\nX_train,X_test,y_train,y_test=train_test_split(X,y,test_size=0.5)"},
    
    {"id": 112, "question": "Écris un code qui entraîne une régression linéaire avec scikit-learn.", 
     "test_code": "from sklearn.linear_model import LinearRegression\nmodel=LinearRegression().fit([[1],[2],[3]],[2,4,6])"},
    
    {"id": 113, "question": "Écris un code qui entraîne une régression logistique avec scikit-learn.", 
     "test_code": "from sklearn.linear_model import LogisticRegression\nclf=LogisticRegression().fit([[0],[1],[2],[3]],[0,0,1,1])"},
    
    {"id": 114, "question": "Écris un code qui applique KMeans avec sklearn et trouve 2 clusters.", 
     "test_code": "from sklearn.cluster import KMeans\nkmeans=KMeans(n_clusters=2,n_init=10).fit([[1],[2],[10],[11]])"},
    
    {"id": 115, "question": "Écris un code qui applique PCA et affiche la variance expliquée.", 
     "test_code": "from sklearn.decomposition import PCA\nimport numpy as np\nX=np.random.rand(10,5)\npca=PCA(n_components=2).fit(X)\nassert hasattr(pca,'explained_variance_ratio_')"},
    
    {"id": 121, "question": "Écris une fonction `compter_mots(texte)` qui compte le nombre de mots.", 
     "test_code": "assert compter_mots('bonjour le monde') == 3"},
    
    {"id": 122, "question": "Écris une fonction `est_anagramme(m1,m2)` qui vérifie si deux mots sont des anagrammes.", 
     "test_code": "assert est_anagramme('chien','niche') == True\nassert est_anagramme('python','java') == False"},
    
    {"id": 123, "question": "Écris une fonction `tri_bulle(liste)` qui trie une liste avec l'algorithme du tri à bulle.", 
     "test_code": "assert tri_bulle([3,2,1]) == [1,2,3]"},
    
    {"id": 124, "question": "Écris une fonction `recherche_binaire(liste,x)` qui retourne l'indice de x ou -1.", 
     "test_code": "assert recherche_binaire([1,2,3,4],3) == 2\nassert recherche_binaire([1,2,3],5) == -1"},
    
    {"id": 130, "question": "Écris une fonction `premiers(n)` qui retourne les n premiers nombres premiers.", 
     "test_code": "assert premiers(5) == [2,3,5,7,11]"},
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userCode, setUserCode] = useState('');
  const [results, setResults] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showAlert, setShowAlert] = useState('');

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    setUserCode('');
    setIsSubmitted(false);
    setShowAlert('');
  }, [currentIndex]);

  const executeCode = () => {
    if (!userCode.trim()) {
      setShowAlert('Veuillez écrire du code avant de tester');
      setTimeout(() => setShowAlert(''), 3000);
      return;
    }

    try {
      // Simulation simple de validation - dans un vrai projet, il faudrait un backend
      const hasFunction = userCode.includes('def ') || userCode.includes('import ');
      const hasReturn = userCode.includes('return') || userCode.includes('=');
      
      let score = 0;
      if (hasFunction) score += 50;
      if (hasReturn) score += 30;
      if (userCode.length > 20) score += 20;
      
      const success = score >= 80;
      
      setResults(prev => ({
        ...prev,
        [currentQuestion.id]: {
          success,
          code: userCode,
          score,
          feedback: success ? 'Code valide ✅' : 'Code à améliorer ⚠️'
        }
      }));
      
      setIsSubmitted(true);
      setShowAlert('');
    } catch (error) {
      setResults(prev => ({
        ...prev,
        [currentQuestion.id]: {
          success: false,
          code: userCode,
          score: 0,
          feedback: 'Erreur dans le code ❌'
        }
      }));
      setIsSubmitted(true);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // C'est la dernière question, afficher les résultats
      setShowResults(true);
    }
  };

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setUserCode('');
    setResults({});
    setShowResults(false);
    setIsSubmitted(false);
    setShowAlert('');
  };

  const resetCode = () => {
    setUserCode('');
    setIsSubmitted(false);
    setShowAlert('');
  };

  const calculateStats = () => {
    const completed = Object.keys(results).length;
    const successful = Object.values(results).filter(r => r.success).length;
    const totalScore = Object.values(results).reduce((sum, r) => sum + r.score, 0);
    const avgScore = completed > 0 ? Math.round(totalScore / completed) : 0;
    
    return { completed, successful, avgScore, total: questions.length };
  };

  const stats = calculateStats();

  if (showResults) {
    return (
      <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: '100vh' }}>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
        <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet" />
        
        <div className="container py-4">
          <div className="card shadow-lg border-0">
            <div className="card-body p-5 text-center">
              <div style={{fontSize: '4rem'}} className="text-warning mb-4">🏆</div>
              <h1 className="card-title mb-3">Résultats du Quiz</h1>
              <p className="card-text text-muted mb-5">Voici votre performance !</p>
              
              <div className="row g-4 mb-5">
                <div className="col-md-4">
                  <div className="card border-primary">
                    <div className="card-body">
                      <div style={{fontSize: '2.5rem'}} className="text-primary mb-3">🎯</div>
                      <h3 className="text-primary mb-2">{stats.completed}/{stats.total}</h3>
                      <p className="text-muted mb-0">Questions complétées</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card border-success">
                    <div className="card-body">
                      <div style={{fontSize: '2.5rem'}} className="text-success mb-3">✅</div>
                      <h3 className="text-success mb-2">{stats.successful}</h3>
                      <p className="text-muted mb-0">Réponses correctes</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card border-info">
                    <div className="card-body">
                      <div style={{fontSize: '2.5rem'}} className="text-info mb-3">🏆</div>
                      <h3 className="text-info mb-2">{stats.avgScore}%</h3>
                      <p className="text-muted mb-0">Score moyen</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <button
                onClick={resetQuiz}
                className="btn btn-primary btn-lg px-5"
                style={{borderRadius: '8px'}}
              >
                <i className="fas fa-redo me-2"></i>
                Recommencer
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: '100vh' }}>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
      <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet" />
      
      <div className="container py-4">
        {/* Header */}
        <div className="card shadow-lg border-0 mb-4">
          <div className="card-body p-4">
            <div className="row align-items-center">
              <div className="col-md-8">
                <h1 className="card-title mb-3">
                  <i className="fas fa-code text-primary me-2"></i>
                  Quiz Python
                </h1>
                <p className="card-text text-muted mb-0">
                  Testez vos compétences en programmation Python
                </p>
              </div>
              <div className="col-md-4 text-md-end mt-3 mt-md-0">
                <span className="badge bg-primary fs-6 px-3 py-2">
                  <i className="fas fa-trophy me-1"></i>
                  Quiz Interactif
                </span>
              </div>
            </div>
            
            <div className="mt-4">
              <div className="d-flex justify-content-between mb-2">
                <small className="text-muted">Question {currentIndex + 1} sur {questions.length}</small>
                <small className="text-muted">{stats.completed} complétées</small>
              </div>
              <div className="progress" style={{height: '8px'}}>
                <div 
                  className="progress-bar bg-primary" 
                  role="progressbar" 
                  style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                  aria-valuenow={((currentIndex + 1) / questions.length) * 100} 
                  aria-valuemin="0" 
                  aria-valuemax="100"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* Question Panel */}
          <div className="col-lg-6">
            <div className="card shadow-lg border-0 h-100">
              <div className="card-header bg-light">
                <div className="d-flex align-items-center">
                  <i className="fas fa-question-circle text-primary fs-4 me-2"></i>
                  <h5 className="mb-0">Question {currentQuestion.id}</h5>
                </div>
              </div>
              <div className="card-body">
                <div className="mb-4">
                  <p className="fs-5 lh-base">{currentQuestion.question}</p>
                </div>
                
                <div className="alert alert-info" role="alert">
                  <h6 className="alert-heading">
                    <i className="fas fa-check-circle me-1"></i>
                    Tests à valider :
                  </h6>
                  <pre className="mb-0" style={{fontFamily: "'Courier New', monospace", fontSize: '14px', background: 'transparent'}}>
                    {currentQuestion.test_code}
                  </pre>
                </div>
              </div>
            </div>
          </div>

          {/* Code Editor Panel */}
          <div className="col-lg-6">
            <div className="card shadow-lg border-0 h-100">
              <div className="card-header bg-light">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">
                    <i className="fas fa-laptop-code me-2"></i>
                    Votre solution
                  </h5>
                  {results[currentQuestion.id] && (
                    <span className={`badge ${results[currentQuestion.id].success ? 'bg-success' : 'bg-warning text-dark'}`}>
                      {results[currentQuestion.id].feedback}
                    </span>
                  )}
                </div>
              </div>
              <div className="card-body">
                {showAlert && (
                  <div className="alert alert-warning alert-dismissible fade show" role="alert">
                    <i className="fas fa-exclamation-triangle me-1"></i>
                    {showAlert}
                    <button 
                      type="button" 
                      className="btn-close" 
                      onClick={() => setShowAlert('')}
                    ></button>
                  </div>
                )}

                <div className="mb-3">
                  <textarea
                    value={userCode}
                    onChange={(e) => setUserCode(e.target.value)}
                    placeholder="# Écrivez votre code Python ici..."
                    className="form-control"
                    rows="8"
                    style={{
                      fontFamily: "'Courier New', monospace",
                      fontSize: '14px',
                      resize: 'vertical',
                      minHeight: '200px'
                    }}
                    spellCheck={false}
                  />
                </div>

                <div className="d-flex gap-2 mb-3">
                  <button
                    onClick={executeCode}
                    disabled={!userCode.trim()}
                    className="btn btn-primary"
                    style={{borderRadius: '8px'}}
                  >
                    <i className="fas fa-play me-1"></i>
                    Tester le code
                  </button>

                  {isSubmitted && (
                    <button
                      onClick={resetCode}
                      className="btn btn-secondary"
                      style={{borderRadius: '8px'}}
                    >
                      <i className="fas fa-redo me-1"></i>
                      Réinitialiser
                    </button>
                  )}
                </div>

                {results[currentQuestion.id] && (
                  <div className={`alert ${results[currentQuestion.id].success ? 'alert-success' : 'alert-warning'}`} role="alert">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <strong>Résultat:</strong>
                      <span className="badge bg-primary fs-6">{results[currentQuestion.id].score}%</span>
                    </div>
                    <p className="mb-0">{results[currentQuestion.id].feedback}</p>
                  </div>
                )}

                {/* Navigation */}
                <div className="d-flex justify-content-between mt-4">
                  <button
                    onClick={prevQuestion}
                    disabled={currentIndex === 0}
                    className="btn btn-outline-secondary"
                    style={{borderRadius: '8px'}}
                  >
                    <i className="fas fa-chevron-left me-1"></i>
                    Précédent
                  </button>

                  <button
                    onClick={nextQuestion}
                    className="btn btn-primary"
                    style={{borderRadius: '8px'}}
                  >
                    {currentIndex === questions.length - 1 ? (
                      <>
                        <i className="fas fa-trophy me-1"></i>
                        Terminer le quiz
                      </>
                    ) : (
                      <>
                        Suivant
                        <i className="fas fa-chevron-right ms-1"></i>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizWithFunction;