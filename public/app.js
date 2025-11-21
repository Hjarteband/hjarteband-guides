// Ladda färdiga guider
async function loadGuides() {
  try {
    const response = await fetch('/api/guides');
    const guides = await response.json();
    
    const guidesList = document.getElementById('guides-list');
    
    if (guides.length === 0) {
      guidesList.innerHTML = '<p>Inga guider tillgängliga för tillfället. Kontrollera att PDF:er har genererats i output-mappen.</p>';
      return;
    }
    
    guidesList.innerHTML = guides.map(guide => `
      <div class="guide-card">
        <h3>${guide.title}</h3>
        <p>${guide.situation}</p>
        <p><strong>För:</strong> ${guide.childAge}</p>
        <div class="guide-actions">
          <input type="email" id="email-${guide.slug}" placeholder="din@email.com" style="width: 100%; padding: 0.5rem; margin-bottom: 0.5rem; border: 2px solid var(--turquoise-light); border-radius: 6px;">
          <button onclick="downloadGuide('${guide.slug}')" class="btn-download">Ladda ner gratis</button>
          <button onclick="sendGuideByEmail('${guide.slug}')" class="btn-download" style="background: var(--turquoise); margin-top: 0.5rem;">Skicka till e-post</button>
        </div>
      </div>
    `).join('');
  } catch (error) {
    console.error('Fel vid laddning av guider:', error);
    document.getElementById('guides-list').innerHTML = 
      '<p>Kunde inte ladda guider. Kontrollera att servern är igång.</p>';
  }
}

async function downloadGuide(slug) {
  window.location.href = `/download/${slug}`;
}

async function sendGuideByEmail(slug) {
  const emailInput = document.getElementById(`email-${slug}`);
  const email = emailInput.value.trim();
  
  if (!email || !email.includes('@')) {
    alert('Vänligen ange en giltig e-postadress');
    return;
  }
  
  try {
    const response = await fetch('/api/send-guide-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, slug })
    });
    
    const result = await response.json();
    
    if (response.ok) {
      alert('✅ Guiden skickas till din e-post nu!');
      emailInput.value = '';
    } else {
      alert('Fel: ' + (result.error || 'Kunde inte skicka e-post'));
    }
  } catch (error) {
    console.error('Fel:', error);
    alert('Något gick fel. Försök igen.');
  }
}

// Kör när sidan laddas
if (document.getElementById('guides-list')) {
  loadGuides();
}

