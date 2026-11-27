localStorage.getItem('loggedInUser')


document.getElementById('month').innerText = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });

function loginPopup() {
    if (document.getElementById('popup-overlay')) {
        return;
    }
    
    const overlay = document.createElement('div');
    overlay.className = 'popup-overlay';
    overlay.id = 'popup-overlay';
    
    const popup = document.createElement('div');
    popup.className = 'login-popup bg-white rounded shadow position-relative';
    popup.id = 'login-popup';
    
    popup.innerHTML = `
        <button type="button" class="btn-close popup-close-btn" id="close-popup" aria-label="Close"></button>
        <h3 class="mb-2 fw-semibold">Welcome Back</h3>
        <p class="text-muted mb-4">Sign in to continue</p>
        <div class="mb-3">
            <input type="text" class="form-control form-control-lg" id="username" placeholder="Username" required>
        </div>
        <div class="mb-3">
            <input type="password" class="form-control form-control-lg" id="pin" placeholder="PIN" required>
        </div>
        <button type="button" class="btn btn-primary btn-lg w-100 mt-2" id="submit-login">Sign In</button>
    `;

    overlay.appendChild(popup);
    document.body.appendChild(overlay);
    
    document.getElementById('submit-login').addEventListener('click', handleLogin);
    document.getElementById('close-popup').addEventListener('click', closePopup);
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) closePopup();
    });
}

function closePopup() {
    const overlay = document.getElementById('popup-overlay');
    if (overlay) {
        overlay.remove();
    }
}

function handleLogin() {
    const username = document.getElementById('username').value;
    const pin = document.getElementById('pin').value;

    if (username && pin) {
        fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, pin })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('Login successful! Welcome, ' + data.username);
                closePopup();
            } else {
                alert('Login failed: ' + data.error);
            }
        })
        .catch(error => {
            console.error('Error during login:', error);
            alert('An error occurred during login. Please try again.');
        });
    } else {
        alert('Username and PIN are required for login.');
    }
}