import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useActor } from '../hooks/useActor';
import ChatInterface from '../components/ChatInterface';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Alert, AlertDescription } from '../components/ui/alert';
import { LogIn, AlertCircle } from 'lucide-react';
import type { ChatMessage } from '../backend';

export default function Chatbot() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { identity, login, loginStatus } = useInternetIdentity();
  const { actor, isFetching: actorFetching } = useActor();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [historyLoaded, setHistoryLoaded] = useState(false);

  const isAuthenticated = !!identity;

  useEffect(() => {
    if (actor && isAuthenticated && !historyLoaded) {
      loadChatHistory();
    }
  }, [actor, isAuthenticated, historyLoaded]);

  const loadChatHistory = async () => {
    if (!actor) return;
    try {
      const history = await actor.getChatHistory();
      setMessages(history);
      setHistoryLoaded(true);
    } catch (err) {
      console.error('Failed to load chat history:', err);
      setError('Failed to load chat history');
    }
  };

  const handleSendMessage = async (message: string) => {
    if (!actor || !identity) return;

    setIsLoading(true);
    setError(null);

    // Add user message immediately
    const userMessage: ChatMessage = {
      sender: identity.getPrincipal(),
      message,
      timestamp: BigInt(Date.now() * 1000000),
      isAI: false,
    };
    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await actor.sendChatMessage(message);

      // Add AI response
      const aiMessage: ChatMessage = {
        sender: identity.getPrincipal(),
        message: response,
        timestamp: BigInt(Date.now() * 1000000),
        isAI: true,
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (err: any) {
      console.error('Failed to send message:', err);
      setError(err.message || t('chatbot.error'));
      // Remove the optimistic user message on error
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: any) {
      console.error('Login error:', error);
      if (error.message === 'User is already authenticated') {
        window.location.reload();
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container py-12">
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>{t('chatbot.title')}</CardTitle>
            <CardDescription>{t('chatbot.loginRequired')}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <p className="text-center text-muted-foreground">
              Please log in to start chatting with our AI assistant about food safety.
            </p>
            <Button
              onClick={handleLogin}
              disabled={loginStatus === 'logging-in'}
              className="gap-2"
            >
              <LogIn className="h-5 w-5" />
              {loginStatus === 'logging-in' ? 'Logging in...' : 'Login'}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">{t('chatbot.title')}</h1>
        <p className="text-muted-foreground">{t('chatbot.description')}</p>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Card>
        <ChatInterface
          messages={messages}
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          currentUserPrincipal={identity?.getPrincipal().toString()}
        />
      </Card>
    </div>
  );
}
