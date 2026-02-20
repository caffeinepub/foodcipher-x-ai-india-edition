import React, { useEffect, useRef } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Card } from './ui/card';
import { useLanguage } from '../contexts/LanguageContext';
import type { ChatMessage } from '../backend';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  currentUserPrincipal?: string;
}

export default function ChatInterface({
  messages,
  onSendMessage,
  isLoading,
  currentUserPrincipal,
}: ChatInterfaceProps) {
  const { t } = useLanguage();
  const [inputValue, setInputValue] = React.useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  const formatTimestamp = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] max-w-4xl mx-auto">
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
            <Bot className="h-16 w-16 mb-4 opacity-50" />
            <p className="text-lg">{t('chatbot.emptyState')}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg, index) => {
              const isUser = !msg.isAI;
              return (
                <div
                  key={index}
                  className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      isUser ? 'bg-chart-2' : 'bg-primary'
                    }`}
                  >
                    {isUser ? (
                      <User className="h-5 w-5 text-white" />
                    ) : (
                      <Bot className="h-5 w-5 text-white" />
                    )}
                  </div>
                  <Card
                    className={`max-w-[80%] p-3 ${
                      isUser
                        ? 'bg-chart-2/10 border-chart-2/20'
                        : 'bg-primary/10 border-primary/20'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap break-words">{msg.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatTimestamp(msg.timestamp)}
                    </p>
                  </Card>
                </div>
              );
            })}
            {isLoading && (
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-primary">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <Card className="max-w-[80%] p-3 bg-primary/10 border-primary/20">
                  <p className="text-sm text-muted-foreground">{t('chatbot.loading')}</p>
                </Card>
              </div>
            )}
          </div>
        )}
      </ScrollArea>

      <form onSubmit={handleSubmit} className="p-4 border-t bg-background">
        <div className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={t('chatbot.inputPlaceholder')}
            disabled={isLoading}
            className="flex-1"
          />
          <Button type="submit" disabled={isLoading || !inputValue.trim()} size="icon">
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </form>
    </div>
  );
}
