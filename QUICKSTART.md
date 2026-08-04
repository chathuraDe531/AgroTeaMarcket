# Quick Start: Supabase Authentication

## What's Been Done

Your app now has Supabase authentication integrated! Here's what was added:

### ✅ Installed Packages
- `@supabase/supabase-js` - Supabase client library
- `@react-native-async-storage/async-storage` - For session persistence

### ✅ New Files Created
- `config/supabase.ts` - Supabase client configuration
- `SUPABASE_SETUP.md` - Detailed setup guide
- `.env.example` - Environment variables template

### ✅ Updated Files
- `context/AuthContext.tsx` - Now uses Supabase authentication
- `app/login.tsx` - Updated to support email/phone login with Supabase
- `app/signup.tsx` - Updated to create Supabase accounts with user metadata
- `.gitignore` - Added `.env` to prevent credential leaks

## Next Steps

### 1. Set Up Your Supabase Project (5 minutes)

1. **Create a Supabase account**: Go to https://supabase.com and sign up
2. **Create a new project**: Click "New Project" and fill in the details
3. **Get your credentials**: 
   - Go to Settings → API
   - Copy your Project URL and anon/public key

### 2. Configure Your App (2 minutes)

1. Open `config/supabase.ts`
2. Replace these lines:
   ```typescript
   const SUPABASE_URL = 'YOUR_SUPABASE_URL';
   const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';
   ```
   With your actual credentials:
   ```typescript
   const SUPABASE_URL = 'https://xxxxx.supabase.co';
   const SUPABASE_ANON_KEY = 'eyJhbGc...your-key-here';
   ```

### 3. Enable Email Authentication in Supabase (1 minute)

1. In Supabase dashboard, go to **Authentication** → **Providers**
2. Make sure **Email** is enabled
3. For testing, you can disable "Confirm email" temporarily

### 4. Test Your App! (2 minutes)

```bash
npm start
```

Then:
1. Click "Sign Up" and create a new account
2. Fill in all the fields (email, password, etc.)
3. Click "Sign Up" button
4. Try logging in with your new credentials

## Features

### 🔐 Authentication
- **Email/Phone Login**: Users can log in with either email or phone number
- **Secure Signup**: Password validation with strength requirements
- **Session Management**: Auto-login on app restart
- **User Metadata**: Stores first name, last name, username, location, and mobile

### 🎨 UI Features
- Loading indicators during authentication
- Error handling with user-friendly messages
- Form validation
- Password visibility toggle
- Location picker modal

## How It Works

### Signup Flow
1. User fills in the signup form
2. Form validates all fields (email format, password strength, etc.)
3. Creates Supabase account with email and password
4. Stores additional info (name, location, etc.) in user metadata
5. Sends confirmation email (if enabled)
6. Redirects to login screen

### Login Flow
1. User enters email/phone and password
2. App detects if input is email (contains @) or phone
3. Authenticates with Supabase
4. Stores session in AsyncStorage
5. Redirects to main app (tabs)

### Auto-Login
- When app starts, checks for existing session
- If valid session exists, user is automatically logged in
- No need to log in every time!

## User Data Structure

User data is stored in Supabase Auth with this structure:

```typescript
{
  id: "uuid",
  email: "user@example.com",
  phone: "1234567890", // optional
  user_metadata: {
    first_name: "John",
    last_name: "Doe",
    username: "johndoe",
    location: "Palawatta",
    mobile: "1234567890"
  }
}
```

## Accessing User Data

In any component, you can access the authenticated user:

```typescript
import { useAuth } from '../context/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, signOut } = useAuth();
  
  if (!isAuthenticated) {
    return <Text>Please log in</Text>;
  }
  
  return (
    <View>
      <Text>Welcome, {user?.user_metadata?.first_name}!</Text>
      <Text>Email: {user?.email}</Text>
      <Button title="Sign Out" onPress={signOut} />
    </View>
  );
}
```

## Common Issues & Solutions

### "Invalid credentials" error
- Make sure you're using the correct email/password
- Check if email confirmation is required in Supabase settings

### "Network request failed"
- Check your internet connection
- Verify Supabase URL and key are correct
- Make sure Supabase project is active

### Email not received
- Check spam folder
- Verify email provider settings in Supabase
- For testing, disable email confirmation

## Advanced Setup (Optional)

For production apps, consider:

1. **Environment Variables**: Use `.env` file for credentials
2. **Database Tables**: Create a `profiles` table for extended user data
3. **Row Level Security**: Protect user data with RLS policies
4. **Email Templates**: Customize confirmation and reset emails
5. **Social Auth**: Add Google, Facebook, etc.

See `SUPABASE_SETUP.md` for detailed instructions on these topics.

## Need Help?

- 📖 Read the detailed guide: `SUPABASE_SETUP.md`
- 🌐 Supabase Docs: https://supabase.com/docs
- 💬 Supabase Discord: https://discord.supabase.com

## What's Next?

Now that authentication is set up, you can:

1. **Protect Routes**: Add authentication checks to your screens
2. **User Profiles**: Create a profile screen to edit user data
3. **Password Reset**: Implement forgot password functionality
4. **Dashboard Data**: Connect user-specific data to the dashboard
5. **Logout**: Add logout functionality to your app

Happy coding! 🚀
