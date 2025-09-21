// Cambio de idioma (simplificado)
   document.getElementById('lang-switch').addEventListener('click', () => {
       let lang = document.getElementById('lang-switch').textContent === 'English' ? 'en' : 'es';
       document.getElementById('lang-switch').textContent = lang === 'es' ? 'English' : 'Español';
       alert('Cambio a ' + (lang === 'es' ? 'Español' : 'Inglés'));
   });

   // Registro
   document.getElementById('registerBtn').addEventListener('click', () => {
       const username = document.getElementById('username').value;
       const password = document.getElementById('password').value;
       if (!username || !password) {
           document.getElementById('loginMessage').textContent = 'Por favor, completa todos los campos';
           return;
       }
       let users = JSON.parse(localStorage.getItem('users')) || [];
       if (users.find(u => u.username === username)) {
           document.getElementById('loginMessage').textContent = 'Usuario ya existe';
           return;
       }
       users.push({ username, password, role: 'padre' });
       localStorage.setItem('users', JSON.stringify(users));
       document.getElementById('loginMessage').textContent = 'Registro exitoso!';
   });

   // Login
   document.getElementById('loginForm').addEventListener('submit', (e) => {
       e.preventDefault();
       const username = document.getElementById('username').value;
       const password = document.getElementById('password').value;
       let users = JSON.parse(localStorage.getItem('users')) || [];
       const user = users.find(u => u.username === username && u.password === password);
       if (!user) {
           document.getElementById('loginMessage').textContent = 'Credenciales inválidas';
           return;
       }
       localStorage.setItem('currentUser', username);
       document.getElementById('loginMessage').textContent = 'Login exitoso!';
   });

   // Inscripciones
   document.getElementById('inscriptionForm').addEventListener('submit', (e) => {
       e.preventDefault();
       const currentUser = localStorage.getItem('currentUser');
       if (!currentUser) {
           document.getElementById('inscriptionMessage').textContent = 'Debes iniciar sesión';
           return;
       }
       const childName = document.getElementById('childName').value;
       const age = document.getElementById('age').value;
       const service = document.getElementById('service').value;
       if (!childName || !age || !service) {
           document.getElementById('inscriptionMessage').textContent = 'Por favor, completa todos los campos';
           return;
       }
       let inscriptions = JSON.parse(localStorage.getItem('inscriptions')) || [];
       inscriptions.push({ childName, age: Number(age), service, parentUsername: currentUser });
       localStorage.setItem('inscriptions', JSON.stringify(inscriptions));
       document.getElementById('inscriptionMessage').textContent = 'Inscripción exitosa!';
   });

   // Contacto
   document.getElementById('contactForm').addEventListener('submit', (e) => {
       e.preventDefault();
       const name = document.getElementById('contactName').value;
       const email = document.getElementById('contactEmail').value;
       const message = document.getElementById('contactMessage').value;
       if (!name || !email || !message) {
           document.getElementById('contactMessage').textContent = 'Por favor, completa todos los campos';
           return;
       }
       let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
       contacts.push({ name, email, message, timestamp: new Date().toISOString() });
       localStorage.setItem('contacts', JSON.stringify(contacts));
       document.getElementById('contactMessage').textContent = 'Mensaje enviado!';
   });