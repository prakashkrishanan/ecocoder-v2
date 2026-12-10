# 🔑 Environment Setup Guide

Your environment files have been restored! Follow this guide to add your API keys.

---

## 📁 File Structure

### 1. **`.env.example`** (Safe to commit ✅)
- Template file showing all available configuration options
- Commit this to git
- **Never contains real API keys**
- Serves as documentation for what credentials are needed

### 2. **`.env.local`** (⚠️ DO NOT commit)
- Your actual configuration with real API keys
- In `.gitignore` - automatically excluded from git
- **Contains sensitive information**
- Already created for you - just fill in your keys

---

## 🚀 Quick Setup

### Step 1: Get Supabase Credentials (REQUIRED)

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Select your project
3. Click **Settings** → **API**
4. Copy:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon (public) key** → `VITE_SUPABASE_ANON_KEY`
5. Paste into `.env.local`

### Step 2: Get Google OAuth Credentials (Optional)

1. Go to [https://console.cloud.google.com](https://console.cloud.google.com)
2. Create OAuth 2.0 credentials
3. Copy **Client ID** → `VITE_GOOGLE_CLIENT_ID`
4. Paste into `.env.local`
5. See `GOOGLE_OAUTH_SETUP.md` for detailed instructions

### Step 3: Get AI Provider Keys (Optional)

**Grok AI (xAI):**
1. Visit [https://console.x.ai/](https://console.x.ai/)
2. Create API key
3. Add to `VITE_GROK_API_KEY`

**Groq API:**
1. Visit [https://console.groq.com/](https://console.groq.com/)
2. Create API key
3. Add to `VITE_GROQ_API_KEY`

### Step 4: Get JDoodle Compiler Keys (For Code Execution)

1. Visit https://www.jdoodle.com/compiler-api/
2. Subscribe to the Free Tier (200 credits/day)
3. Get your **Client ID** and **Client Secret**
4. Add to `VITE_JDOODLE_CLIENT_ID` and `VITE_JDOODLE_CLIENT_SECRET` in `.env.local`

---

## ✅ Verification

After filling in `.env.local`, verify by running:

```bash
npm run dev
```

The app should start without environment variable warnings.

---

## ⚠️ Security Notes

- **`.env.local` is in `.gitignore`** - Never committed to git
- **Never share your `.env.local` file**
- **Keep API keys confidential**
- Rotate keys regularly for security
- If a key is exposed, regenerate it immediately

---

## 📋 Required vs Optional

| Key | Required | Purpose |
|-----|----------|---------|
| `VITE_SUPABASE_URL` | ✅ YES | Database & authentication |
| `VITE_SUPABASE_ANON_KEY` | ✅ YES | API access to Supabase |
| `VITE_GOOGLE_CLIENT_ID` | ❌ No | OAuth login feature |
| `VITE_GROK_API_KEY` | ❌ No | AI code optimization |
| `VITE_GROQ_API_KEY` | ❌ No | Alternative AI provider |
| `VITE_JDOODLE_CLIENT_ID` | ❌ No | Code Runner / Converter execution |
| `VITE_JDOODLE_CLIENT_SECRET` | ❌ No | Code Runner / Converter execution |

---

## 🆘 Troubleshooting

**"VITE_SUPABASE_URL is missing"**
- Check `.env.local` exists in project root
- Verify you copied the URL correctly
- Restart dev server after changes

**"Cannot read VITE_SUPABASE_ANON_KEY"**
- Ensure `.env.local` is being read
- Check file is in `.env.local` (not `.env`)
- Verify key value is not empty

**Changes not taking effect**
- Restart the dev server: `npm run dev`
- Clear browser cache (Ctrl+Shift+Del)

---

**Last Updated**: March 2026

Your files are now ready! Fill in `.env.local` with your actual API keys and you're good to go! 🎉
