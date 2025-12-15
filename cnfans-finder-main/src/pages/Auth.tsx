import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type AuthMode = 'login' | 'register';

const Auth = () => {
  const navigate = useNavigate();
  const { login, register, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  // Redirect if already authenticated
  if (isAuthenticated) {
    navigate('/compte');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Veuillez remplir tous les champs');
      return;
    }

    if (mode === 'register' && password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    const { error } = mode === 'login'
      ? await login(email, password)
      : await register(email, password);

    if (error) {
      setError(error);
      return;
    }

    toast({
      title: mode === 'login' ? 'Connexion réussie' : 'Inscription réussie',
      description: 'Bienvenue sur STOXOR !',
    });

    navigate('/compte');
  };

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {mode === 'login' ? 'Connexion' : 'Créer un compte'}
            </h1>
            <p className="text-muted-foreground">
              {mode === 'login'
                ? 'Connectez-vous pour accéder à vos favoris'
                : 'Inscrivez-vous pour sauvegarder vos favoris'}
            </p>
          </div>

          {/* Mode Toggle */}
          <div className="flex gap-2 p-1 bg-secondary/50 rounded-lg mb-8">
            <button
              onClick={() => setMode('login')}
              className={cn(
                "flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-colors",
                mode === 'login'
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Connexion
            </button>
            <button
              onClick={() => setMode('register')}
              className={cn(
                "flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-colors",
                mode === 'register'
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Inscription
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vous@exemple.com"
                className="mt-1"
                disabled={isLoading}
              />
            </div>

            <div>
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1"
                disabled={isLoading}
              />
            </div>

            {mode === 'register' && (
              <div>
                <Label htmlFor="confirmPassword">Confirmer le mot de passe</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1"
                  disabled={isLoading}
                />
              </div>
            )}

            {error && (
              <p className="text-sm text-destructive bg-destructive/10 rounded-lg p-3">
                {error}
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full bg-gradient-gold text-primary-foreground hover:opacity-90"
              disabled={isLoading}
            >
              {isLoading
                ? 'Chargement...'
                : mode === 'login'
                ? 'Se connecter'
                : "S'inscrire"}
            </Button>
          </form>

          {/* Footer */}
          <p className="text-center text-sm text-muted-foreground mt-8">
            En continuant, vous acceptez nos conditions d'utilisation
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Auth;
