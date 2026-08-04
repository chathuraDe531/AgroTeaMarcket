# AgroTea Market 🍃

A React Native mobile application for tea market management with Supabase authentication.

## 🌟 Features

- **User Authentication** - Secure signup and login with Supabase
- **Email/Phone Login** - Support for both email and phone number authentication
- **Session Persistence** - Auto-login on app restart
- **User Profiles** - Store and manage user information
- **Location-based** - Support for multiple tea market locations
- **Modern UI** - Beautiful gradient designs with smooth animations

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase Authentication

**Important:** Before running the app, you need to configure Supabase authentication.

📖 **Follow the setup guide:** [QUICKSTART.md](./QUICKSTART.md)

Or use the detailed guide: [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)

**Quick Setup:**
1. Create a Supabase project at https://supabase.com
2. Get your Project URL and anon key from Settings → API
3. Update `config/supabase.ts` with your credentials
4. Enable Email authentication in Supabase dashboard

### 3. Start the App

```bash
npm start
```

Then choose your platform:
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Scan QR code with Expo Go app

## 📁 Project Structure

```
AgroTeaMarcket/
├── app/                    # App screens (file-based routing)
│   ├── (tabs)/            # Tab navigation screens
│   ├── login.tsx          # Login screen
│   ├── signup.tsx         # Signup screen
│   └── _layout.tsx        # Root layout
├── components/            # Reusable components
│   ├── UserProfile.tsx    # User profile display
│   └── ProtectedRoute.tsx # Route protection wrapper
├── context/              # React Context providers
│   └── AuthContext.tsx   # Authentication context
├── config/               # Configuration files
│   └── supabase.ts       # Supabase client setup
├── constants/           # App constants
```

## 🔐 Authentication

This app uses **Supabase** for authentication, providing:

- ✅ Secure user signup and login
- ✅ Email/Phone number support
- ✅ Session management
- ✅ Password encryption
- ✅ User metadata storage

### Using Authentication in Your Code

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
      <Button title="Logout" onPress={signOut} />
    </View>
  );
}
```

### Protecting Routes

```typescript
import { ProtectedRoute } from '../components/ProtectedRoute';

export default function DashboardScreen() {
  return (
    <ProtectedRoute>
      <View>
        <Text>This content requires authentication</Text>
      </View>
    </ProtectedRoute>
  );
}
```

## 📚 Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Fast setup guide (5 minutes)
- **[SUPABASE_SETUP.md](./SUPABASE_SETUP.md)** - Detailed Supabase configuration
- **[INTEGRATION_SUMMARY.md](./INTEGRATION_SUMMARY.md)** - Complete integration details
- **[SETUP_CHECKLIST.md](./SETUP_CHECKLIST.md)** - Step-by-step checklist

## 🛠️ Tech Stack

- **Framework:** React Native with Expo
- **Navigation:** Expo Router (file-based routing)
- **Authentication:** Supabase
- **Storage:** AsyncStorage (session persistence)
- **UI:** React Native components with custom styling
- **Icons:** @expo/vector-icons
- **Gradients:** expo-linear-gradient

## 📱 Screens

- **Login** - Email/Phone and password authentication
- **Signup** - User registration with profile information
- **Dashboard** - Main app interface (tabs)
- **Profile** - User profile management

## 🔧 Development

### Available Scripts

```bash
npm start          # Start Expo development server
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run web        # Run on web
npm run lint       # Run ESLint
```

### Environment Variables

Create a `.env` file (use `.env.example` as template):

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
```

**Note:** `.env` is in `.gitignore` to protect your credentials.

## 🔒 Security

- Supabase credentials should never be committed to version control
- Use environment variables for production
- Enable Row Level Security (RLS) in Supabase
- Implement proper password policies
- Enable email confirmation for production

## 🐛 Troubleshooting

### Common Issues

**"Cannot find module '@supabase/supabase-js'"**
```bash
npm install
```

**"Invalid credentials" error**
- Check `config/supabase.ts` has correct URL and key
- Verify Supabase project is active

**App won't start**
```bash
npm install
npx expo start --clear
```

See [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) for more troubleshooting tips.

## 📞 Support

- [Expo Documentation](https://docs.expo.dev/)
- [Supabase Documentation](https://supabase.com/docs)
- [React Native Documentation](https://reactnative.dev/)

## 📄 License

This project is private and proprietary.

---

**Ready to get started?** Follow the [QUICKSTART.md](./QUICKSTART.md) guide!

