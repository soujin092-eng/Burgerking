// Toggle delivery/picku
const deliveryBtn = document.getElementById('deliveryBtn');
        const pickupBtn = document.getElementById('pickupBtn');

        deliveryBtn.addEventListener('click', function() {
            deliveryBtn.classList.add('active');
            pickupBtn.classList.remove('active');
        });

        pickupBtn.addEventListener('click', function() {
            pickupBtn.classList.add('active');
            deliveryBtn.classList.remove('active');
        });

        // Find food button click
        document.querySelector('.find-btn').addEventListener('click', function() {
            const address = document.querySelector('.search-input-group input').value;
            if (address) {
                alert('Searching for food in: ' + address);
            } else {
                alert('Please enter your address');
            }
        });

        // Login button
        document.querySelector('.login-btn').addEventListener('click', function() {
            alert('Login page would open here');
        });
