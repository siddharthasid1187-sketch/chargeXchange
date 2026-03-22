import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Mail, Lock, User as UserIcon, Car, BatteryCharging, Wallet } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card } from '../components/ui/card';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { toast } from 'sonner';

export default function AuthPage() {
  const navigate = useNavigate();
  const { role } = useParams<{ role: 'ev-user' | 'charger-owner' }>();
  const { setUser, addUser, loginUser, setUserRole } = useApp();
  
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');
  
  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Signup state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [signupEvModel, setSignupEvModel] = useState('');
  const [walletAddress, setWalletAddress] = useState('');

  const isEvUser = role === 'ev-user';

  const handleSignup = async () => {
    // Validation
    if (!signupName || !signupEmail || !signupPassword) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (signupPassword !== signupConfirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (signupPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    if (isEvUser && !signupEvModel) {
      toast.error('Please enter your EV model');
      return;
    }

    // Do not generate a fake wallet address.
    const finalWalletAddress = walletAddress || "";

    // Create new user
    const newUser = {
      id: `${role}-${Date.now()}`,
      name: signupName,
      email: signupEmail,
      password: signupPassword,
      role: role!,
      evModel: isEvUser ? signupEvModel : undefined,
      walletAddress: finalWalletAddress,
      batteryLevel: isEvUser ? 100 : undefined,
    };

    const success = await addUser(newUser);
    
    if (success) {
      setUser(newUser);
      setUserRole(role!);

      toast.success(`Welcome to ChargeXchange, ${signupName}!`);

      // Navigate to appropriate dashboard
      if (isEvUser) {
        navigate('/ev-user/home');
      } else {
        navigate('/owner/dashboard');
      }
    } else {
      toast.error('Registration failed.');
    }
  };

  const handleLogin = async () => {
    if (!loginEmail || !loginPassword) {
      toast.error('Please enter your email and password');
      return;
    }

    const user = await loginUser(loginEmail, loginPassword, role!);

    if (user) {
      setUser(user);
      setUserRole(role!);
      toast.success(`Welcome back, ${user.name}!`);
      
      if (isEvUser) {
        navigate('/ev-user/home');
      } else {
        navigate('/owner/dashboard');
      }
    } else {
      toast.error('Invalid email or password');
    }
  };

  const handleWalletConnect = async () => {
    try {
      if (typeof (window as any).ethereum !== 'undefined') {
        const accounts = await (window as any).ethereum.request({ method: 'eth_requestAccounts' });
        if (accounts.length > 0) {
          setWalletAddress(accounts[0]);
          toast.success('Wallet connected successfully!');
        }
      } else {
        toast.error('Please install MetaMask to connect your wallet.');
      }
    } catch (error) {
      console.error('Wallet connection error:', error);
      toast.error('Failed to connect wallet');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 flex items-center justify-center">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className={`${isEvUser ? 'bg-[#00E676]' : 'bg-[#0D1B2A]'} bg-opacity-10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center`}>
            {isEvUser ? (
              <Car className="w-8 h-8 text-[#00E676]" />
            ) : (
              <BatteryCharging className="w-8 h-8 text-[#0D1B2A]" />
            )}
          </div>
          
          <h1 className="text-2xl font-bold text-[#0D1B2A] mb-2">
            {isEvUser ? 'EV User' : 'Charger Owner'}
          </h1>
          <p className="text-gray-600">
            {authMode === 'signup' ? 'Create your account' : 'Sign in to your account'}
          </p>
        </div>

        <Tabs value={authMode} onValueChange={(v) => setAuthMode(v as 'login' | 'signup')} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
            <TabsTrigger value="login">Login</TabsTrigger>
          </TabsList>

          {/* SIGNUP TAB */}
          <TabsContent value="signup" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="signup-name">Full Name *</Label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="signup-name"
                  type="text"
                  placeholder="John Doe"
                  className="pl-10"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="signup-email">Email *</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="your@email.com"
                  className="pl-10"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                />
              </div>
            </div>

            {isEvUser && (
              <div className="space-y-2">
                <Label htmlFor="ev-model">EV Model *</Label>
                <div className="relative">
                  <Car className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="ev-model"
                    type="text"
                    placeholder="e.g., Tesla Model 3, Tata Nexon EV"
                    className="pl-10"
                    value={signupEvModel}
                    onChange={(e) => setSignupEvModel(e.target.value)}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="signup-password">Password *</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="signup-password"
                  type="password"
                  placeholder="••••••••"
                  className="pl-10"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="signup-confirm-password">Confirm Password *</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="signup-confirm-password"
                  type="password"
                  placeholder="••••••••"
                  className="pl-10"
                  value={signupConfirmPassword}
                  onChange={(e) => setSignupConfirmPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="wallet">Wallet Address (Optional)</Label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Wallet className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="wallet"
                    type="text"
                    placeholder="0x..."
                    className="pl-10"
                    value={walletAddress}
                    onChange={(e) => setWalletAddress(e.target.value)}
                  />
                </div>
                <Button 
                  variant="outline" 
                  onClick={handleWalletConnect}
                  className="shrink-0"
                >
                  Connect
                </Button>
              </div>
              <p className="text-xs text-gray-500">
                Auto-generated if not provided
              </p>
            </div>

            <Button 
              className={`w-full ${isEvUser ? 'bg-[#00E676] hover:bg-[#00D16A] text-[#0D1B2A]' : 'bg-[#0D1B2A] hover:bg-[#1B3A4B] text-white'}`}
              onClick={handleSignup}
            >
              Create Account
            </Button>
          </TabsContent>

          {/* LOGIN TAB */}
          <TabsContent value="login" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="login-email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="login-email"
                  type="email"
                  placeholder="your@email.com"
                  className="pl-10"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="login-password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  className="pl-10"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                />
              </div>
            </div>

            <Button 
              className={`w-full ${isEvUser ? 'bg-[#00E676] hover:bg-[#00D16A] text-[#0D1B2A]' : 'bg-[#0D1B2A] hover:bg-[#1B3A4B] text-white'}`}
              onClick={handleLogin}
            >
              Sign In
            </Button>
          </TabsContent>
        </Tabs>

        <div className="mt-6 text-center text-xs text-gray-500">
          By continuing, you agree to ChargeXchange's Terms & Privacy Policy
        </div>
      </Card>
    </div>
  );
}
