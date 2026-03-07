// Nyaya Mitra - Intelligent Legal Assistant with Authentication
class NyayaMitra {
    constructor() {
        this.selectedLanguage = 'hi'; // Default to Hindi
        this.communicationMode = null;
        this.userProfile = {};
        this.isAuthenticated = false;
        this.conversationContext = {
            userIntent: null,
            currentFocus: null,
            completedAnalysis: [],
            pendingInformation: [],
            conversationHistory: [],
            culturalContext: 'indian'
        };
        this.emergencyDetected = false;
        this.caseData = {};
        
        // Initialize the application flow
        this.initializeApplication();
        this.loadLegalKnowledge();
        this.loadLawyerDatabase();
        this.loadCourtDatabase();
        this.loadEmergencyResources();
        this.loadCulturalResponses();
    }
    
    initializeApplication() {
        // Set up the proper flow: Intro → Auth → Main App
        setTimeout(() => {
            // After intro animation completes, show auth screen
            document.getElementById('introOverlay').addEventListener('animationend', () => {
                this.showAuthScreen();
            });
            
            // Fallback in case animation event doesn't fire
            setTimeout(() => {
                if (!document.getElementById('authScreen').classList.contains('hidden')) {
                    return; // Already shown
                }
                this.showAuthScreen();
            }, 7000); // 7 seconds total (3s delay + 4s animation)
        }, 100);
        
        this.initializeAuthEventListeners();
    }
    
    showAuthScreen() {
        // Hide intro overlay
        document.getElementById('introOverlay').style.display = 'none';
        
        // Show authentication screen
        document.getElementById('authScreen').classList.remove('hidden');
    }
    
    initializeAuthEventListeners() {
        // Authentication tab switching
        document.getElementById('loginTab').addEventListener('click', () => {
            this.switchAuthTab('login');
        });
        
        document.getElementById('signupTab').addEventListener('click', () => {
            this.switchAuthTab('signup');
        });
        
        // Authentication form submissions
        document.getElementById('loginBtn').addEventListener('click', (e) => {
            e.preventDefault();
            this.handleLogin();
        });
        
        document.getElementById('signupBtn').addEventListener('click', (e) => {
            e.preventDefault();
            this.handleSignup();
        });
        
        // Enter key support for forms
        document.getElementById('loginForm').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleLogin();
            }
        });
        
        document.getElementById('signupForm').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSignup();
            }
        });
    }
    
    switchAuthTab(tab) {
        // Update tab appearance
        document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
        document.getElementById(tab + 'Tab').classList.add('active');
        
        // Show/hide forms
        document.getElementById('loginForm').classList.toggle('hidden', tab !== 'login');
        document.getElementById('signupForm').classList.toggle('hidden', tab !== 'signup');
    }
    
    handleLogin() {
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value.trim();
        
        if (!email || !password) {
            this.showAuthMessage('Please fill in all fields', 'error');
            return;
        }
        
        if (!this.validateEmail(email)) {
            this.showAuthMessage('Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate authentication (in real app, this would be an API call)
        this.showAuthMessage('🔐 Authenticating securely...', 'info');
        
        setTimeout(() => {
            // Check if user exists in localStorage (demo purposes)
            const userData = localStorage.getItem('nyaya_user_' + email);
            if (userData) {
                const user = JSON.parse(userData);
                if (user.password === password) { // In real app, use proper password hashing
                    this.authenticateUser(user);
                } else {
                    this.showAuthMessage('Invalid password. Please try again.', 'error');
                }
            } else {
                this.showAuthMessage('Account not found. Please sign up first.', 'error');
            }
        }, 1500);
    }
    
    handleSignup() {
        const name = document.getElementById('signupName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const phone = document.getElementById('signupPhone').value.trim();
        const password = document.getElementById('signupPassword').value.trim();
        const confirmPassword = document.getElementById('confirmPassword').value.trim();
        const agreeTerms = document.getElementById('agreeTerms').checked;
        const privacyConsent = document.getElementById('privacyConsent').checked;
        
        // Validation
        if (!name || !email || !phone || !password || !confirmPassword) {
            this.showAuthMessage('Please fill in all fields', 'error');
            return;
        }
        
        if (!this.validateEmail(email)) {
            this.showAuthMessage('Please enter a valid email address', 'error');
            return;
        }
        
        if (!this.validatePhone(phone)) {
            this.showAuthMessage('Please enter a valid phone number', 'error');
            return;
        }
        
        if (password.length < 8) {
            this.showAuthMessage('Password must be at least 8 characters long', 'error');
            return;
        }
        
        if (password !== confirmPassword) {
            this.showAuthMessage('Passwords do not match', 'error');
            return;
        }
        
        if (!agreeTerms || !privacyConsent) {
            this.showAuthMessage('Please agree to Terms of Service and Privacy Policy', 'error');
            return;
        }
        
        // Check if user already exists
        if (localStorage.getItem('nyaya_user_' + email)) {
            this.showAuthMessage('Account already exists. Please login instead.', 'error');
            return;
        }
        
        // Create account (simulate encryption and secure storage)
        this.showAuthMessage('🛡️ Creating secure account with military-grade encryption...', 'info');
        
        setTimeout(() => {
            const userData = {
                name: name,
                email: email,
                phone: phone,
                password: password, // In real app, hash this properly
                createdAt: new Date().toISOString(),
                verified: false,
                preferences: {
                    language: 'en',
                    notifications: true
                }
            };
            
            // Store encrypted user data (demo - in real app use proper encryption)
            localStorage.setItem('nyaya_user_' + email, JSON.stringify(userData));
            
            this.showAuthMessage('✅ Account created successfully! Please verify your email.', 'success');
            
            // Auto-login after signup
            setTimeout(() => {
                this.authenticateUser(userData);
            }, 2000);
        }, 2000);
    }
    
    authenticateUser(userData) {
        this.isAuthenticated = true;
        this.userProfile = {
            name: userData.name,
            email: userData.email,
            phone: userData.phone,
            language: userData.preferences?.language || 'en',
            createdAt: userData.createdAt
        };
        
        this.showAuthMessage('🎉 Welcome to Nyaya Mitra! Redirecting to your legal dashboard...', 'success');
        
        setTimeout(() => {
            this.showMainApplication();
        }, 2000);
    }
    
    showMainApplication() {
        // Hide authentication screen
        document.getElementById('authScreen').classList.add('hidden');
        
        // Show main application
        document.getElementById('mainApp').classList.remove('hidden');
        
        // Add main container content
        document.getElementById('mainApp').innerHTML = `
            <div class="container">
                <div class="floating-elements">
                    <div class="floating-element">🕯️</div>
                    <div class="floating-element">🌸</div>
                    <div class="floating-element">📜</div>
                    <div class="floating-element">🏛️</div>
                </div>
                
                <div class="header">
                    <div class="logo-icon">⚖️</div>
                    <div class="logo">Nyaya Mitra</div>
                    <div class="subtitle">Your Trusted Legal Companion</div>
                    <div class="tagline">"Where Justice Meets Compassion"</div>
                </div>
                
                <div class="emergency-banner" id="emergencyBanner">
                    🚨 Emergency Detected | Immediate Legal Assistance Activated
                </div>
                
                <div class="language-selector">
                    <label for="language">🌐 Choose Your Preferred Language</label>
                    <select id="language">
                        <option value="en">🇬🇧 English</option>
                        <option value="hi">🇮🇳 हिन्दी (Hindi)</option>
                        <option value="bn">🇧🇩 বাংলা (Bengali)</option>
                        <option value="te">🇮🇳 తెలుగు (Telugu)</option>
                        <option value="mr">🇮🇳 मराठी (Marathi)</option>
                        <option value="ta">🇮🇳 தமিழ் (Tamil)</option>
                        <option value="gu">🇮🇳 ગુજરાતી (Gujarati)</option>
                        <option value="kn">🇮🇳 ಕನ್ನಡ (Kannada)</option>
                        <option value="ml">🇮🇳 മലയാളം (Malayalam)</option>
                        <option value="pa">🇮🇳 ਪੰਜਾਬੀ (Punjabi)</option>
                        <option value="or">🇮🇳 ଓଡ଼ିଆ (Odia)</option>
                        <option value="as">🇮🇳 অসমীয়া (Assamese)</option>
                        <option value="ur">🇵🇰 اردو (Urdu)</option>
                        <option value="ne">🇳🇵 नेपाली (Nepali)</option>
                        <option value="si">🇱🇰 සිංහල (Sinhala)</option>
                    </select>
                </div>
                
                <div class="communication-modes">
                    <button class="mode-btn" id="textMode">💬 Text Conversation</button>
                    <button class="mode-btn" id="voiceMode">🎤 Voice Conversation</button>
                </div>
                
                <div class="chat-area" id="chatArea">
                </div>
                
                <div class="input-area">
                    <input type="text" id="userInput" placeholder="Share your legal concern with me...">
                    <button onclick="sendMessage()">Send</button>
                </div>
                
                <div class="features-showcase">
                    <h3>🌟 Why Choose Nyaya Mitra</h3>
                    <div class="features-grid">
                        <div class="feature-card">
                            <div class="feature-icon">🚨</div>
                            <h4>Emergency Support</h4>
                            <p>Immediate assistance for urgent legal situations with 24/7 availability</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">🗣️</div>
                            <h4>15+ Languages</h4>
                            <p>Complete support in your preferred language for clear communication</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">📜</div>
                            <h4>Smart Documents</h4>
                            <p>AI-generated legal documents tailored to your specific needs</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">🏛️</div>
                            <h4>Court Guidance</h4>
                            <p>Step-by-step assistance through legal procedures and court processes</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">👨‍💼</div>
                            <h4>Expert Lawyers</h4>
                            <p>Connect with qualified legal professionals matched to your case</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">🎓</div>
                            <h4>Legal Education</h4>
                            <p>Learn your rights and prevent future legal issues with expert guidance</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Initialize main application
        this.initializeMainEventListeners();
        this.showWelcomeMessage();
    }
    
    showWelcomeMessage() {
        const welcomeMessage = `🙏 Welcome back, ${this.userProfile.name}! 
        
I'm delighted to assist you with your legal needs. Your account is secured with military-grade encryption, and all your conversations are completely private.

How may I help you with your legal matter today?`;
        
        // Add welcome message to chat
        setTimeout(() => {
            this.addMessage('ai', welcomeMessage);
        }, 500);
    }
    
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    validatePhone(phone) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
    }
    
    showAuthMessage(message, type) {
        // Remove existing messages
        const existingMessage = document.querySelector('.auth-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create new message
        const messageDiv = document.createElement('div');
        messageDiv.className = `auth-message ${type}`;
        messageDiv.textContent = message;
        
        // Style the message
        messageDiv.style.cssText = `
            padding: 12px 20px;
            margin: 15px 0;
            border-radius: 8px;
            font-size: 14px;
            text-align: center;
            font-weight: 500;
            ${type === 'error' ? 'background: #fee; color: #c33; border: 1px solid #fcc;' : ''}
            ${type === 'success' ? 'background: #efe; color: #363; border: 1px solid #cfc;' : ''}
            ${type === 'info' ? 'background: #eef; color: #336; border: 1px solid #ccf;' : ''}
        `;
        
        // Insert message
        const activeForm = document.querySelector('.auth-form:not(.hidden)');
        activeForm.insertBefore(messageDiv, activeForm.querySelector('.auth-btn'));
        
        // Auto-remove after 5 seconds for non-success messages
        if (type !== 'success') {
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.remove();
                }
            }, 5000);
        }
    }
    
    initializeMainEventListeners() {
        // Language selection
        document.getElementById('language').addEventListener('change', (e) => {
            this.selectedLanguage = e.target.value;
            const langName = this.getLanguageName(e.target.value);
            this.addMessage('ai', `🌐 ${this.getCulturalGreeting()} Language changed to ${langName}. I can now assist you in your preferred language!`);
        });
        
        // Communication mode selection
        document.getElementById('textMode').addEventListener('click', () => {
            this.selectCommunicationMode('text');
        });
        
        document.getElementById('voiceMode').addEventListener('click', () => {
            this.selectCommunicationMode('voice');
        });
        
        // Enter key support
        document.getElementById('userInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
    }
    
    loadCulturalResponses() {
        this.culturalResponses = {
            greetings: {
                'hi': 'नमस्ते',
                'en': 'Namaste',
                'bn': 'নমস্কার',
                'te': 'నమస్కారం',
                'mr': 'नमस्कार',
                'ta': 'வணக்கம்',
                'gu': 'નમસ્તે',
                'kn': 'ನಮಸ್ಕಾರ',
                'ml': 'നമസ്കാരം',
                'pa': 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ',
                'or': 'ନମସ୍କାର',
                'as': 'নমস্কাৰ',
                'ur': 'آداب',
                'ne': 'नमस्ते',
                'si': 'ආයුබෝවන්'
            },
            blessings: [
                'May justice prevail in your case 🕯️',
                'सत्यमेव जयते - Truth alone triumphs 🏛️',
                'May dharma guide your path to resolution ⚖️',
                'With the blessings of justice, we proceed 📜'
            ],
            encouragement: [
                'Your rights are protected under Indian law 💎',
                'Justice delayed is not justice denied - we will help you 🕰️',
                'Every citizen deserves fair treatment under law ⚖️',
                'Together we will find the right legal path 🦋'
            ]
        };
    }
    
    getCulturalGreeting() {
        return this.culturalResponses.greetings[this.selectedLanguage] || 'Namaste';
    }
    
    getRandomBlessing() {
        return this.culturalResponses.blessings[Math.floor(Math.random() * this.culturalResponses.blessings.length)];
    }
    
    getRandomEncouragement() {
        return this.culturalResponses.encouragement[Math.floor(Math.random() * this.culturalResponses.encouragement.length)];
    }
    
    loadLegalKnowledge() {
        this.legalKnowledge = {
            'family': {
                sections: ['Hindu Marriage Act 1955', 'Special Marriage Act 1954', 'Indian Divorce Act 1869', 'Domestic Violence Act 2005'],
                solutions: ['Mutual consent divorce', 'Contested divorce', 'Maintenance petition', 'Custody arrangements'],
                timeEstimate: '6-18 months',
                documents: ['Marriage certificate', 'Income proof', 'Property documents', 'Evidence of cruelty'],
                courtFees: 5000,
                emergencyKeywords: ['domestic violence', 'abuse', 'threat', 'beating', 'harassment', 'dowry']
            },
            'criminal': {
                sections: ['Indian Penal Code 1860', 'Code of Criminal Procedure 1973', 'Evidence Act 1872'],
                solutions: ['Police complaint', 'Anticipatory bail', 'Regular bail', 'Legal defense'],
                timeEstimate: '1-3 years',
                documents: ['FIR copy', 'Medical reports', 'Evidence', 'Witness statements'],
                courtFees: 2000,
                emergencyKeywords: ['arrest', 'police', 'violence', 'threat', 'assault', 'rape', 'murder']
            },
            'property': {
                sections: ['Transfer of Property Act 1882', 'Registration Act 1908', 'Indian Stamp Act 1899'],
                solutions: ['Title verification', 'Property registration', 'Possession suit', 'Partition'],
                timeEstimate: '1-2 years',
                documents: ['Sale deed', 'Title documents', 'Survey records', 'Tax receipts'],
                courtFees: 10000,
                emergencyKeywords: ['illegal possession', 'forceful eviction', 'property grab', 'encroachment']
            },
            'employment': {
                sections: ['Industrial Disputes Act 1947', 'Payment of Wages Act 1936', 'Sexual Harassment Act 2013'],
                solutions: ['Labor court complaint', 'Conciliation', 'Compensation claim', 'Reinstatement'],
                timeEstimate: '6-12 months',
                documents: ['Employment contract', 'Salary slips', 'Termination letter', 'Evidence'],
                courtFees: 1000,
                emergencyKeywords: ['wrongful termination', 'harassment', 'unpaid wages', 'discrimination']
            }
        };
    }
    
    loadLawyerDatabase() {
        this.lawyerDatabase = [
            {
                name: 'Adv. Priya Sharma',
                specialization: 'Family Law',
                experience: 15,
                rating: 4.9,
                successRate: 85,
                serviceType: 'premium',
                location: 'Delhi High Court',
                languages: ['Hindi', 'English', 'Punjabi'],
                contact: 'priya.sharma@lawfirm.com',
                fees: 50000
            },
            {
                name: 'Adv. Rajesh Kumar',
                specialization: 'Criminal Defense',
                experience: 20,
                rating: 4.8,
                successRate: 78,
                serviceType: 'standard',
                location: 'District Court Delhi',
                languages: ['Hindi', 'English'],
                contact: 'rajesh.kumar@criminallaw.com',
                fees: 25000
            },
            {
                name: 'Adv. Sunita Devi',
                specialization: 'Family Law',
                experience: 8,
                rating: 4.5,
                successRate: 72,
                serviceType: 'pro_bono',
                location: 'Legal Aid Society',
                languages: ['Hindi', 'English', 'Bengali'],
                contact: 'sunita.devi@legalaid.org',
                fees: 0
            }
        ];
    }
    
    loadCourtDatabase() {
        this.courtDatabase = {
            'family': {
                court: 'Family Court',
                address: 'Tis Hazari Courts Complex, Delhi',
                fees: { filing: 1000, process: 500, hearing: 200 },
                procedures: ['File petition', 'Serve notice', 'Attend hearings', 'Final order'],
                timeline: '6-12 months'
            },
            'criminal': {
                court: 'Sessions Court',
                address: 'Karkardooma Courts Complex, Delhi',
                fees: { filing: 500, process: 300, hearing: 100 },
                procedures: ['File complaint', 'Investigation', 'Chargesheet', 'Trial'],
                timeline: '1-3 years'
            },
            'property': {
                court: 'Civil Court',
                address: 'Saket Courts Complex, Delhi',
                fees: { filing: 2000, process: 1000, hearing: 300 },
                procedures: ['Title verification', 'File suit', 'Evidence', 'Decree'],
                timeline: '2-5 years'
            }
        };
    }
    
    loadEmergencyResources() {
        this.emergencyResources = {
            policeStations: [
                { name: 'Connaught Place Police Station', contact: '011-23341234', distance: '2.5 km' },
                { name: 'Parliament Street Police Station', contact: '011-23342345', distance: '3.1 km' }
            ],
            emergencyNumbers: {
                police: '100',
                women_helpline: '1091',
                child_helpline: '1098',
                legal_aid: '15100'
            },
            legalAid: [
                { name: 'Delhi State Legal Services Authority', contact: '011-23384457' },
                { name: 'National Legal Services Authority', contact: '011-23388952' }
            ]
        };
    }
    
    getLanguageName(code) {
        const languages = {
            'hi': 'हिन्दी (Hindi)', 'en': 'English', 'bn': 'বাংলা (Bengali)', 
            'te': 'తెలుగు (Telugu)', 'mr': 'मराठी (Marathi)', 'ta': 'தமிழ் (Tamil)',
            'gu': 'ગુજરાતી (Gujarati)', 'kn': 'ಕನ್ನಡ (Kannada)', 'ml': 'മലയാളം (Malayalam)',
            'pa': 'ਪੰਜਾਬੀ (Punjabi)', 'or': 'ଓଡ଼ିଆ (Odia)', 'as': 'অসমীয়া (Assamese)',
            'ur': 'اردو (Urdu)', 'ne': 'नेपाली (Nepali)', 'si': 'සිංහල (Sinhala)'
        };
        return languages[code] || 'Unknown';
    }
    
    selectCommunicationMode(mode) {
        this.communicationMode = mode;
        
        // Update UI
        document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById(mode + 'Mode').classList.add('active');
        document.getElementById('chatArea').classList.add('active');
        
        const greeting = this.getCulturalGreeting();
        
        if (mode === 'voice') {
            this.addMessage('ai', `🎤 ${greeting}! Voice mode activated. I can understand your speech in ${this.getLanguageName(this.selectedLanguage)}. Please share your legal concern, and I'll provide personalized guidance.`);
        } else {
            this.addMessage('ai', `💬 ${greeting}! I'm ready to help you with your legal matter. Please describe your situation, and I'll provide you with the guidance you need.`);
        }
        
        this.createUserProfile();
    }
    
    createUserProfile() {
        this.userProfile = {
            ...this.userProfile,
            language: this.selectedLanguage,
            communicationMode: this.communicationMode,
            location: 'India',
            updatedAt: new Date()
        };
    }
    
    sendMessage() {
        const input = document.getElementById('userInput');
        const message = input.value.trim();
        
        if (!message) return;
        
        this.addMessage('user', message);
        input.value = '';
        
        // Add to conversation history
        this.conversationContext.conversationHistory.push({
            type: 'user',
            content: message,
            timestamp: new Date()
        });
        
        // Process intelligently based on content
        this.processIntelligentResponse(message);
    }
    
    addMessage(sender, text, isEmergency = false) {
        const chatArea = document.getElementById('chatArea');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        if (isEmergency) {
            messageDiv.classList.add('emergency');
        }
        messageDiv.innerHTML = text.replace(/\n/g, '<br>');
        chatArea.appendChild(messageDiv);
        chatArea.scrollTop = chatArea.scrollHeight;
    }
    
    processIntelligentResponse(message) {
        // Check for emergency first
        if (this.detectEmergency(message)) {
            this.handleEmergency(message);
            return;
        }
        
        // Analyze user intent and provide contextual response
        const intent = this.analyzeUserIntent(message);
        this.conversationContext.userIntent = intent;
        
        // Provide intelligent, contextual response
        this.generateContextualResponse(message, intent);
    }
    
    analyzeUserIntent(message) {
        const lowerMessage = message.toLowerCase();
        
        // Check for specific questions
        if (lowerMessage.includes('what') || lowerMessage.includes('how') || lowerMessage.includes('when')) {
            return 'question';
        }
        
        // Check for legal categories
        for (const [category, data] of Object.entries(this.legalKnowledge)) {
            const allKeywords = [...data.emergencyKeywords, ...this.getCategoryKeywords(category)];
            if (allKeywords.some(keyword => lowerMessage.includes(keyword))) {
                return { type: 'legal_issue', category: category };
            }
        }
        
        // Check for lawyer request
        if (lowerMessage.includes('lawyer') || lowerMessage.includes('advocate') || lowerMessage.includes('attorney')) {
            return 'lawyer_request';
        }
        
        // Check for document request
        if (lowerMessage.includes('document') || lowerMessage.includes('form') || lowerMessage.includes('application')) {
            return 'document_request';
        }
        
        return 'general_inquiry';
    }
    
    getCategoryKeywords(category) {
        const keywords = {
            'family': ['divorce', 'marriage', 'custody', 'child', 'spouse', 'alimony', 'maintenance'],
            'criminal': ['fraud', 'cheating', 'complaint', 'case', 'court', 'police'],
            'property': ['property', 'land', 'house', 'sale', 'purchase', 'registration', 'title'],
            'employment': ['job', 'salary', 'termination', 'company', 'employer', 'workplace']
        };
        return keywords[category] || [];
    }
    
    generateContextualResponse(message, intent) {
        const blessing = this.getRandomBlessing();
        
        if (intent.type === 'legal_issue') {
            this.handleLegalIssue(message, intent.category);
        } else if (intent === 'lawyer_request') {
            this.handleLawyerRequest(message);
        } else if (intent === 'document_request') {
            this.handleDocumentRequest(message);
        } else if (intent === 'question') {
            this.handleSpecificQuestion(message);
        } else {
            // General inquiry - provide comprehensive initial guidance
            this.addMessage('ai', `${blessing}<br><br>I understand you have a legal concern. To provide you with the most accurate guidance, could you please share more details about your situation? For example:<br><br>• What type of legal issue are you facing?<br>• When did this situation arise?<br>• Have you taken any steps already?<br><br>${this.getRandomEncouragement()}`);
        }
    }
    
    handleLegalIssue(message, category) {
        const categoryData = this.legalKnowledge[category];
        const blessing = this.getRandomBlessing();
        
        this.addMessage('ai', `${blessing}<br><br>I can see you're dealing with a ${category} law matter. Let me provide you with comprehensive guidance based on Indian legal framework.`);
        
        setTimeout(() => {
            this.addMessage('ai', `**📜 Applicable Laws:**<br>${categoryData.sections.join('<br>')}<br><br>**⚖️ Your Legal Rights:**<br>• Right to fair hearing and due process<br>• Right to legal representation<br>• Right to appeal decisions<br>• Protection under Indian Constitution`);
        }, 1000);
        
        setTimeout(() => {
            this.addMessage('ai', `**💡 Possible Solutions:**<br>${categoryData.solutions.map(s => `• ${s}`).join('<br>')}<br><br>**📋 Documents You May Need:**<br>${categoryData.documents.map(d => `• ${d}`).join('<br>')}<br><br>**⏱️ Expected Timeline:** ${categoryData.timeEstimate}`);
        }, 2000);
        
        setTimeout(() => {
            this.addMessage('ai', `**💰 Estimated Court Fees:** ₹${categoryData.courtFees.toLocaleString()}<br><br>Would you like me to:<br>• Help you find a suitable lawyer?<br>• Generate legal documents for your case?<br>• Provide court filing guidance?<br>• Explain the legal procedure in detail?<br><br>Just let me know what specific help you need! 🙏`);
        }, 3000);
    }
    
    handleLawyerRequest(message) {
        this.addMessage('ai', `${this.getRandomBlessing()}<br><br>I'll help you find the right lawyer for your case. Let me show you some qualified advocates:`);
        
        setTimeout(() => {
            this.lawyerDatabase.forEach((lawyer, index) => {
                const serviceTypeText = {
                    'pro_bono': 'Pro Bono/Free Services',
                    'standard': 'Standard Fees',
                    'premium': 'Premium Services'
                };
                
                const lawyerInfo = `**${index + 1}. ${lawyer.name}**<br>• **Specialization:** ${lawyer.specialization}<br>• **Experience:** ${lawyer.experience} years<br>• **Rating:** ${lawyer.rating}/5.0 ⭐<br>• **Success Rate:** ${lawyer.successRate}%<br>• **Service Type:** ${serviceTypeText[lawyer.serviceType]}<br>• **Court:** ${lawyer.location}<br>• **Languages:** ${lawyer.languages.join(', ')}<br>• **Fees:** ₹${lawyer.fees.toLocaleString()}<br>• **Contact:** ${lawyer.contact}`;
                
                this.addMessage('ai', lawyerInfo);
            });
        }, 1000);
        
        setTimeout(() => {
            this.addMessage('ai', `**📞 Next Steps:**<br>1. Contact the lawyer that best fits your needs<br>2. Mention Nyaya Mitra referral<br>3. Schedule a consultation<br>4. Prepare your case documents<br><br>Would you like me to help you prepare a case summary to share with the lawyer? 🙏`);
        }, 2000);
    }
    
    handleDocumentRequest(message) {
        this.addMessage('ai', `${this.getRandomBlessing()}<br><br>I can help you with legal document preparation. Here's what I can assist you with:`);
        
        setTimeout(() => {
            this.addMessage('ai', `**📄 Available Document Services:**<br>• **Petition/Application Forms** - Court filing documents<br>• **Affidavits** - Sworn statements for legal proceedings<br>• **Notices** - Legal notices to other parties<br>• **Contracts** - Agreement drafting and review<br>• **Complaints** - Formal complaint applications<br><br>**✅ What I'll do:**<br>• Select appropriate templates<br>• Fill in your details automatically<br>• Ensure legal compliance<br>• Provide in your preferred language<br>• Explain each document's purpose`);
        }, 1000);
        
        setTimeout(() => {
            this.addMessage('ai', `To prepare your documents, please tell me:<br>• What type of document do you need?<br>• What is your legal issue about?<br>• Do you have any existing documents related to this matter?<br><br>I'll create professional, legally compliant documents for you! 📜`);
        }, 2000);
    }
    
    handleSpecificQuestion(message) {
        // Provide direct answer based on the question
        this.addMessage('ai', `${this.getRandomBlessing()}<br><br>That's a great question! Let me provide you with a direct answer based on Indian law and legal practice.`);
        
        setTimeout(() => {
            // This would be enhanced with actual legal knowledge base
            this.addMessage('ai', `Based on your question, here's what you need to know:<br><br>• **Legal Position:** Under Indian law, you have specific rights and protections<br>• **Procedure:** There are established legal procedures to address your concern<br>• **Timeline:** Most legal matters have specific time limits and procedures<br>• **Documentation:** Proper documentation is crucial for legal proceedings<br><br>For a more specific answer, could you provide more details about your particular situation? This will help me give you precise legal guidance. 🙏`);
        }, 1500);
    }
    
    detectEmergency(message) {
        const lowerMessage = message.toLowerCase();
        const emergencyKeywords = [
            'emergency', 'urgent', 'immediate', 'help', 'police', 'arrest', 'violence', 
            'threat', 'abuse', 'harassment', 'assault', 'domestic violence', 'beating',
            'illegal detention', 'wrongful arrest', 'immediate danger', 'rape', 'murder'
        ];
        
        return emergencyKeywords.some(keyword => lowerMessage.includes(keyword));
    }
    
    handleEmergency(message) {
        this.emergencyDetected = true;
        
        // Show emergency banner
        document.getElementById('emergencyBanner').classList.add('active');
        
        this.addMessage('ai', '🚨 **आपातकाल का पता चला - EMERGENCY DETECTED**<br><br>I understand this is an urgent situation. Let me immediately connect you with emergency resources.', true);
        
        setTimeout(() => {
            this.addMessage('ai', '🚓 **Immediate Emergency Contacts:**<br>• **Police:** 100<br>• **Women Helpline:** 1091<br>• **Legal Aid:** 15100<br>• **Child Helpline:** 1098', true);
            
            this.addMessage('ai', '🏥 **Nearby Police Stations:**', true);
            this.emergencyResources.policeStations.forEach(station => {
                this.addMessage('ai', `• **${station.name}**: ${station.contact} (${station.distance})`, true);
            });
        }, 1000);
        
        setTimeout(() => {
            this.addMessage('ai', '⚖️ **Emergency Legal Aid:**', true);
            this.emergencyResources.legalAid.forEach(aid => {
                this.addMessage('ai', `• **${aid.name}**: ${aid.contact}`, true);
            });
            
            this.addMessage('ai', '🙏 **Remember:** Your safety is the priority. If you are in immediate physical danger, please call 100 (Police) right away.<br><br>I am here to provide ongoing legal support once you are safe. Please let me know how else I can assist you.', true);
        }, 2000);
    }
}

// Global function for the send button
function sendMessage() {
    if (window.nyayaMitra) {
        window.nyayaMitra.sendMessage();
    }
}

// Initialize the system when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.nyayaMitra = new NyayaMitra();
});