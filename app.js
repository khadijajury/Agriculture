document.getElementById('contactForm').addEventListener('submit', function (event) {
            event.preventDefault();
            let isValid = true;

            // Clear previous messages
            document.querySelectorAll('.form-feedback').forEach(el => el.textContent = '');
            document.getElementById('successMessage').textContent = '';

            // Validate Name
            const name = document.getElementById('name').value.trim();
            if (name === '') {
                document.getElementById('nameFeedback').textContent = 'Name is required.';
                isValid = false;
            }

            // Validate Email
            const email = document.getElementById('email').value.trim();
            if (email === '') {
                document.getElementById('emailFeedback').textContent = 'Email is required.';
                isValid = false;
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                document.getElementById('emailFeedback').textContent = 'Invalid email format.';
                isValid = false;
            }

            // Validate Message
            const message = document.getElementById('message').value.trim();
            if (message === '') {
                document.getElementById('messageFeedback').textContent = 'Message is required.';
                isValid = false;
            }

            // If form is valid, show success message
            if (isValid) {
                document.getElementById('successMessage').textContent = 'Your message has been sent successfully!';
            }
        });