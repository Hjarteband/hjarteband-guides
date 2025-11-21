#!/bin/bash

# 🚀 Snabbskript för att deploya till Vercel
# Kör detta: bash deploy.sh

echo "🚀 Hjärteband Deployment till Vercel"
echo "======================================"
echo ""

# Kontrollera om Vercel CLI är installerad
if ! command -v vercel &> /dev/null
then
    echo "❌ Vercel CLI är inte installerad!"
    echo "📦 Installerar Vercel CLI..."
    npm install -g vercel
    echo ""
fi

# Kontrollera om användaren är inloggad
if ! vercel whoami &> /dev/null
then
    echo "⚠️  Du är inte inloggad på Vercel."
    echo "🔐 Loggar in..."
    vercel login
    echo ""
fi

echo "✅ Vercel CLI är redo!"
echo ""
echo "🌐 Deployar projektet..."
echo ""

# Deploya till production
vercel --prod

echo ""
echo "✅ Klart! 🎉"
echo ""
echo "📋 Nästa steg:"
echo "1. Gå till https://vercel.com/dashboard"
echo "2. Välj ditt projekt → Settings → Environment Variables"
echo "3. Lägg till OPENAI_API_KEY (kopiera från .env)"
echo "4. Gå till Settings → Domains och lägg till www.hjarteband.se"
echo "5. Följ DNS-instruktionerna i Vercel Dashboard"
echo ""
echo "📖 För detaljerade instruktioner, läs: DEPLOYMENT_STEG.md"

