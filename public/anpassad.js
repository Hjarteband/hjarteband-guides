document.getElementById('custom-guide-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const data = {
    email: formData.get('email'),
    childAge: formData.get('childAge'),
    challenges: formData.get('challenges'),
    desiredOutcome: formData.get('desiredOutcome'),
    lifeSituation: formData.getAll('lifeSituation'),
    additionalInfo: formData.get('additionalInfo')
  };

  // Kontrollera att minst en livssituation är vald
  if (data.lifeSituation.length === 0) {
    alert('Välj minst en livssituation som påverkar.');
    return;
  }

  try {
    const response = await fetch('/api/create-custom-guide', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (response.ok) {
      // Visa success-meddelande
      document.getElementById('custom-guide-form').style.display = 'none';
      document.getElementById('success-message').style.display = 'block';
      document.getElementById('guide-id').textContent = `Guide-ID: ${result.guideId}`;
      
      // Här kan du lägga till betalningsintegration (t.ex. Stripe)
      // För nu visar vi bara success-meddelandet
      console.log('Guide skapad:', result);
    } else {
      alert('Fel: ' + result.error);
    }
  } catch (error) {
    console.error('Fel:', error);
    alert('Något gick fel. Försök igen.');
  }
});

