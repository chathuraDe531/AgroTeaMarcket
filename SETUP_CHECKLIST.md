# Supabase Setup Checklist ✅

Use this checklist to ensure your Supabase authentication is properly set up.

## 📋 Pre-Setup

- [ ] I have a Supabase account (sign up at https://supabase.com)
- [ ] I have Node.js and npm installed
- [ ] I have reviewed the QUICKSTART.md file

## 🏗️ Supabase Project Setup

- [ ] Created a new Supabase project
- [ ] Noted down my database password (stored securely)
- [ ] Waited for project to finish setting up
- [ ] Project is showing as "Active" in dashboard

## 🔑 Get Credentials

- [ ] Navigated to Settings → API in Supabase dashboard
- [ ] Copied Project URL (looks like: https://xxxxx.supabase.co)
- [ ] Copied anon/public key (starts with eyJ...)
- [ ] Stored credentials securely (not in public repository)

## ⚙️ Configure App

- [ ] Opened `config/supabase.ts` file
- [ ] Replaced `YOUR_SUPABASE_URL` with actual Project URL
- [ ] Replaced `YOUR_SUPABASE_ANON_KEY` with actual anon key
- [ ] Saved the file

## 🔐 Enable Authentication

- [ ] Went to Authentication → Providers in Supabase
- [ ] Verified Email provider is enabled
- [ ] (Optional) Disabled "Confirm email" for testing
- [ ] (Optional) Configured email templates

## 🧪 Test Basic Setup

- [ ] Ran `npm install` to ensure all packages are installed
- [ ] Ran `npm start` to start the app
- [ ] App starts without errors
- [ ] Can see login screen

## 👤 Test Signup

- [ ] Clicked "Sign Up" button
- [ ] Filled in all required fields:
  - [ ] First Name
  - [ ] Last Name
  - [ ] Mobile Number
  - [ ] Email (valid format)
  - [ ] Username
  - [ ] Location (selected from dropdown)
  - [ ] Password (meets requirements: 8+ chars, uppercase, lowercase, symbol)
  - [ ] Confirm Password (matches password)
- [ ] Clicked "Sign Up" button
- [ ] Saw success message
- [ ] (If email confirmation enabled) Received confirmation email
- [ ] (If email confirmation enabled) Clicked confirmation link
- [ ] Redirected to login screen

## 🔓 Test Login

- [ ] Entered email used during signup
- [ ] Entered password
- [ ] Clicked "Log In" button
- [ ] Successfully logged in
- [ ] Redirected to main app (tabs)

## 🔄 Test Session Persistence

- [ ] Logged in successfully
- [ ] Closed the app completely
- [ ] Reopened the app
- [ ] Still logged in (didn't need to log in again)

## 📱 Verify User Data

- [ ] Checked Supabase dashboard → Authentication → Users
- [ ] Can see the newly created user
- [ ] User metadata contains:
  - [ ] first_name
  - [ ] last_name
  - [ ] username
  - [ ] location
  - [ ] mobile

## 🛡️ Security Checks

- [ ] `.env` is in `.gitignore`
- [ ] Not committing Supabase credentials to git
- [ ] Using strong passwords for testing
- [ ] Reviewed security best practices in SUPABASE_SETUP.md

## 🎨 Optional Enhancements

- [ ] Tested UserProfile component
- [ ] Tested ProtectedRoute component
- [ ] Customized UI colors/styles
- [ ] Added logout functionality to a screen
- [ ] Tested logout and re-login

## 🚀 Production Readiness (Optional)

- [ ] Set up environment variables (`.env` file)
- [ ] Enabled email confirmation
- [ ] Created profiles table in Supabase
- [ ] Set up Row Level Security (RLS)
- [ ] Customized email templates
- [ ] Tested password reset flow
- [ ] Added error logging
- [ ] Tested on physical device
- [ ] Tested on both iOS and Android

## 📚 Documentation Review

- [ ] Read QUICKSTART.md
- [ ] Read SUPABASE_SETUP.md
- [ ] Read INTEGRATION_SUMMARY.md
- [ ] Understand how to use useAuth hook
- [ ] Know how to access user data
- [ ] Know how to protect routes

## ✅ Final Verification

- [ ] All core features working:
  - [ ] Signup
  - [ ] Login
  - [ ] Session persistence
  - [ ] User data storage
- [ ] No console errors
- [ ] App is stable
- [ ] Ready to build additional features

## 🎉 Completion

- [ ] All items checked
- [ ] Authentication is fully functional
- [ ] Ready to move forward with app development

---

## 📝 Notes

Use this space to note any issues, customizations, or reminders:

```
[Your notes here]
```

---

## 🆘 If Something Doesn't Work

1. **Check the Troubleshooting section** in SUPABASE_SETUP.md
2. **Verify all credentials** are correct in config/supabase.ts
3. **Check Supabase dashboard** for error logs
4. **Review console logs** in your development environment
5. **Ensure internet connection** is stable
6. **Verify Supabase project** is active and not paused

## 📞 Get Help

- Supabase Documentation: https://supabase.com/docs
- Supabase Discord: https://discord.supabase.com
- GitHub Issues: Check @supabase/supabase-js issues

---

**Once all items are checked, you're ready to go! 🚀**
