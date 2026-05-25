async function pay(foodName, price) {
    // 1. Ask for the phone number using backticks
    const phoneNumber = prompt(`Confirm Order: ${foodName}\nPrice: ${price} ETB\n\nPlease enter your Telebirr / CBE phone number to verify:`);
    
    if (!phoneNumber) {
        alert("Payment canceled. Phone number is required.");
        return;
    }

    try {
        // 2. Connect directly to ShegerPay online from the browser
        const response = await fetch('https://api.shegerpay.com/api/v1/verify', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-API-Key': 'sk_live_z-BcbvB8sXSI9AZIZBODerUdf1AF1Jc' // Your temporary test key
            },
            body: JSON.stringify({ 
                provider: 'telebirr',
                amount: Number(price),
                sender_phone: phoneNumber.trim()
            })
        });

        const data = await response.json();
        console.log("ShegerPay Live Response:", data);

        // 3. Check if the payment matches your business logs
        if (data && data.verified === true) {
            alert("Payment Verified! Thank you.");
            window.location.href = 'https://maamuus.netlify.app/success.html';
        } else {
            alert("We couldn't verify your transaction yet. Please make sure you completed the transfer and entered your PIN in your wallet app, then click again.");
        }

    } catch (error) {
        console.error("Live Connection Error:", error);
        alert("Could not connect directly to the payment network. Please check your internet connection.");
    }
}