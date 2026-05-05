// ===== GOOGLE SHEETS CONFIGURATION =====
const GOOGLE_SHEETS_URL = ""; // PEG LA URL DEL APPS SCRIPT AQUI

// ===== DATA STRUCTURE =====
const problems = [
    {
        id: 1,
        title: "Exercici 1: Geometria de la intersecció",
        fields: {
            cambio: "p1-cambio",
            formula: "p1-formula",
            ecuaciones: "p1-ecuaciones",
            intervals: "p1-intervals",
            resultat: "p1-resultat"
        }
    },
    {
        id: 2,
        title: "Exercici 2: Paràbola i recta",
        fields: {
            cambio: "p2-cambio",
            formula: "p2-formula",
            ecuaciones: "p2-ecuaciones",
            intervals: "p2-intervals",
            resultat: "p2-resultat"
        }
    },
    {
        id: 3,
        title: "Exercici 3: Paràbola i rectes diverses",
        fields: {
            cambio: "p3-cambio",
            formula: "p3-formula",
            ecuaciones: "p3-ecuaciones",
            intervals: "p3-intervals",
            resultat: "p3-resultat"
        }
    },
    {
        id: 4,
        title: "Exercici 4: Integració triple",
        fields: {
            cambio: "p4-cambio",
            formula: "p4-formula",
            ecuaciones: "p4-ecuaciones",
            intervals: "p4-intervals",
            resultat: "p4-resultat"
        }
    }
];

// ===== STATE =====
// Leer URL de Google Sheets (guardada en configurador)
let GOOGLE_SHEETS_URL = localStorage.getItem('google_sheets_url') || 
                         sessionStorage.getItem('google_sheets_url') || '';

// ===== STATE =====
let currentUser = null;
let currentProblem = 1;
let focusedTextarea = null;

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    renderMathJax();
    loadUserSession();
});

function initializeEventListeners() {
    // Login
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    
    // Problem Navigation
    document.querySelectorAll('.problem-tab').forEach(tab => {
        tab.addEventListener('click', switchProblem);
    });
    
    // Math Keyboard
    document.querySelectorAll('.math-input').forEach(textarea => {
        textarea.addEventListener('focus', openMathKeyboard);
    });
    
    // Modal close
    document.querySelector('.modal-close').addEventListener('click', closeMathKeyboard);
    document.getElementById('mathKeyboardModal').addEventListener('click', function(e) {
        if (e.target === this) closeMathKeyboard();
    });
    
    // Keyboard buttons
    document.querySelectorAll('.key-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            insertMathSymbol(this.dataset.insert);
        });
    });
    
    // Keyboard actions
    document.getElementById('keyboardClear').addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('keyboardDisplay').value = '';
    });
    
    document.getElementById('keyboardInsert').addEventListener('click', function(e) {
        e.preventDefault();
        insertFromKeyboard();
    });
    
    // Export
    document.getElementById('exportBtn').addEventListener('click', exportResults);
}

// ===== LOGIN HANDLERS =====
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('emailInput').value.trim();
    const errorDiv = document.getElementById('loginError');
    
    // Validate @upc.edu domain
    if (!email.endsWith('@upc.edu')) {
        errorDiv.textContent = '❌ Si us plau, utilitza un correu de la UPC (@upc.edu)';
        errorDiv.style.display = 'block';
        return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@upc\.edu$/;
    if (!emailRegex.test(email)) {
        errorDiv.textContent = '❌ El format del correu no és vàlid';
        errorDiv.style.display = 'block';
        return;
    }
    
    // Success - Store user and switch screens
    currentUser = email;
    errorDiv.style.display = 'none';
    
    // Save to localStorage
    localStorage.setItem('calcII_user', email);
    localStorage.setItem('calcII_login_time', new Date().toISOString());
    
    // Switch screens
    document.getElementById('loginScreen').classList.remove('active');
    document.getElementById('appScreen').classList.add('active');
    document.getElementById('userEmail').textContent = `📧 ${email}`;
    
    // Initialize app
    renderMathJax();
}

function handleLogout() {
    if (confirm('Segur que vols sortir?')) {
        currentUser = null;
        localStorage.removeItem('calcII_user');
        localStorage.removeItem('calcII_login_time');
        
        // Clear responses
        localStorage.removeItem('calcII_responses');
        
        // Switch screens
        document.getElementById('appScreen').classList.remove('active');
        document.getElementById('loginScreen').classList.add('active');
        document.getElementById('emailInput').value = '';
        document.getElementById('loginError').style.display = 'none';
    }
}

function loadUserSession() {
    const savedUser = localStorage.getItem('calcII_user');
    if (savedUser) {
        currentUser = savedUser;
        document.getElementById('loginScreen').classList.remove('active');
        document.getElementById('appScreen').classList.add('active');
        document.getElementById('userEmail').textContent = `📧 ${savedUser}`;
        renderMathJax();
    }
}

// ===== PROBLEM NAVIGATION =====
function switchProblem(e) {
    const problemNum = e.target.dataset.problem;
    
    // Update active tab
    document.querySelectorAll('.problem-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    e.target.classList.add('active');
    
    // Update active section
    document.querySelectorAll('.problem-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(`problem-${problemNum}`).classList.add('active');
    
    currentProblem = parseInt(problemNum);
    
    // Load any saved responses for this problem
    loadSavedResponses(currentProblem);
    renderMathJax();
}

// ===== MATH KEYBOARD =====
function openMathKeyboard(e) {
    focusedTextarea = e.target;
    const modal = document.getElementById('mathKeyboardModal');
    const displayArea = document.getElementById('keyboardDisplay');
    displayArea.value = focusedTextarea.value;
    modal.classList.add('active');
}

function closeMathKeyboard() {
    const modal = document.getElementById('mathKeyboardModal');
    modal.classList.remove('active');
}

function insertMathSymbol(symbol) {
    const displayArea = document.getElementById('keyboardDisplay');
    displayArea.value += symbol;
}

function insertFromKeyboard() {
    if (!focusedTextarea) return;
    
    const displayArea = document.getElementById('keyboardDisplay');
    focusedTextarea.value = displayArea.value;
    
    // Save response
    saveResponse();
    
    // Trigger input event to update preview
    focusedTextarea.dispatchEvent(new Event('input', { bubbles: true }));
    
    // Close keyboard
    closeMathKeyboard();
}

// ===== RESPONSE MANAGEMENT =====
function saveResponse() {
    const responses = getAllResponses();
    responses[`problem_${currentProblem}`] = getProblemResponses(currentProblem);
    localStorage.setItem('calcII_responses', JSON.stringify(responses));
}

function getProblemResponses(problemNum) {
    const problem = problems[problemNum - 1];
    const responses = {};
    
    for (const [key, fieldId] of Object.entries(problem.fields)) {
        responses[key] = document.getElementById(fieldId).value;
    }
    
    return responses;
}

function getAllResponses() {
    const saved = localStorage.getItem('calcII_responses');
    return saved ? JSON.parse(saved) : {};
}

function loadSavedResponses(problemNum) {
    const allResponses = getAllResponses();
    const problem = problems[problemNum - 1];
    
    if (allResponses[`problem_${problemNum}`]) {
        const responses = allResponses[`problem_${problemNum}`];
        for (const [key, fieldId] of Object.entries(problem.fields)) {
            if (responses[key]) {
                document.getElementById(fieldId).value = responses[key];
            }
        }
    }
}

// ===== AUTO-SAVE =====
document.addEventListener('input', function(e) {
    if (e.target.classList.contains('math-input')) {
        saveResponse();
    }
}, true);

// ===== EXPORT RESULTS =====
function exportResults() {
    const allResponses = getAllResponses();
    
    if (Object.keys(allResponses).length === 0) {
        alert('No hi ha dades per exportar. Completa almenys un exercici.');
        return;
    }
    
    // Guardar a Google Sheets
    if (GOOGLE_SHEETS_URL) {
        saveToGoogleSheets(allResponses);
    }
    
    // Ask user for format
    const format = confirm('Exportar com a JSON? (OK per JSON, Cancel per CSV)') ? 'json' : 'csv';
    
    if (format === 'json') {
        exportJSON(allResponses);
    } else {
        exportCSV(allResponses);
    }
}

function exportJSON(data) {
    const exportData = {
        user: currentUser,
        timestamp: new Date().toISOString(),
        responses: data
    };
    
    const jsonString = JSON.stringify(exportData, null, 2);
    downloadFile(jsonString, `calcul-II-responses-${Date.now()}.json`, 'application/json');
}

function exportCSV(data) {
    let csv = 'Exercici,Camp,Resposta\n';
    
    for (const [problemKey, responses] of Object.entries(data)) {
        const problemNum = problemKey.replace('problem_', '');
        
        for (const [fieldKey, value] of Object.entries(responses)) {
            const fieldName = getFieldName(fieldKey);
            const escapedValue = `"${value.replace(/"/g, '""')}"`;
            csv += `${problemNum},"${fieldName}",${escapedValue}\n`;
        }
    }
    
    downloadFile(csv, `calcul-II-responses-${Date.now()}.csv`, 'text/csv');
}

function getFieldName(fieldKey) {
    const names = {
        cambio: 'Canvi de coordenades',
        formula: 'Fórmula del canvi de variable',
        ecuaciones: 'Equacions de les figures',
        intervals: 'Intervals d\'integració',
        resultat: 'Resultat de la integral'
    };
    return names[fieldKey] || fieldKey;
}

function downloadFile(content, filename, type) {

    // ===== GOOGLE SHEETS =====
    function saveToGoogleSheets(allResponses) {
        if (!GOOGLE_SHEETS_URL) {
            console.log('Google Sheets URL no configurada');
            return;
        }
    
        try {
            // Preparar datos para enviar
            const data = {
                email: currentUser,
                p1_cambio: allResponses.problem_1?.cambio || '',
                p1_formula: allResponses.problem_1?.formula || '',
                p1_ecuaciones: allResponses.problem_1?.ecuaciones || '',
                p1_intervals: allResponses.problem_1?.intervals || '',
                p1_resultat: allResponses.problem_1?.resultat || '',
                p2_cambio: allResponses.problem_2?.cambio || '',
                p2_formula: allResponses.problem_2?.formula || '',
                p2_ecuaciones: allResponses.problem_2?.ecuaciones || '',
                p2_intervals: allResponses.problem_2?.intervals || '',
                p2_resultat: allResponses.problem_2?.resultat || '',
                p3_cambio: allResponses.problem_3?.cambio || '',
                p3_formula: allResponses.problem_3?.formula || '',
                p3_ecuaciones: allResponses.problem_3?.ecuaciones || '',
                p3_intervals: allResponses.problem_3?.intervals || '',
                p3_resultat: allResponses.problem_3?.resultat || '',
                p4_cambio: allResponses.problem_4?.cambio || '',
                p4_formula: allResponses.problem_4?.formula || '',
                p4_ecuaciones: allResponses.problem_4?.ecuaciones || '',
                p4_intervals: allResponses.problem_4?.intervals || '',
                p4_resultat: allResponses.problem_4?.resultat || ''
            };
        
            // Enviar a Google Sheets
            fetch(GOOGLE_SHEETS_URL, {
                method: 'POST',
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(result => {
                if (result.status === 'success') {
                    console.log('✅ Dades guardades a Google Sheets');
                } else {
                    console.log('⚠️ Error al guardar:', result.message);
                }
            })
            .catch(error => {
                console.log('Error de xarxa:', error);
            });
        
        } catch (error) {
            console.log('Error preparant dades:', error);
        }
    }
    const blob = new Blob([content], { type: type });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
}

// ===== MATHJAX RENDERING =====
function renderMathJax() {
    // Configure MathJax to use $...$ for inline and $$...$$ for display
    if (typeof window.MathJax !== 'undefined') {
        MathJax.typesetPromise().catch(err => console.log('MathJax error:', err));
    }
}

// Run MathJax after page loads
document.addEventListener('DOMContentLoaded', function() {
    // Load MathJax dynamically
    if (typeof window.MathJax === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js';
        script.async = true;
        script.onload = function() {
            MathJax.typesetPromise().catch(err => console.log('MathJax initialization:', err));
        };
        document.head.appendChild(script);
    }
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', function(e) {
    // Ctrl+S / Cmd+S to save (just for emphasis)
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        saveResponse();
        alert('✅ Respostes guardades');
        return false;
    }
    
    // Escape to close modal
    if (e.key === 'Escape') {
        const modal = document.getElementById('mathKeyboardModal');
        if (modal.classList.contains('active')) {
            closeMathKeyboard();
        }
    }
});

// ===== UTILITY FUNCTIONS =====
function getCurrentProblem() {
    return problems[currentProblem - 1];
}

// Persist responses on page unload
window.addEventListener('beforeunload', function() {
    saveResponse();
});

console.log('App initialized successfully ✅');
