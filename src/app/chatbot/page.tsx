"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, 
  Send, 
  ChefHat, 
  ArrowLeft,
  Bot,
  User,
  Sparkles
} from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type: 'text' | 'recipe' | 'suggestion';
}

interface Recipe {
  title: string;
  time: string;
  difficulty: string;
  ingredients: string[];
  instructions: string[];
  tags: string[];
}

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: '안녕하세요! 저는 싱글쿡 AI 챗봇입니다. 🍳\n\n보유한 재료나 원하는 요리 스타일을 알려주시면 맞춤형 레시피를 추천해드릴게요!\n\n예시:\n• "김치, 밥, 계란이 있는데 뭐 만들까요?"\n• "간단한 저녁 메뉴 추천해주세요"\n• "건강한 샐러드 레시피 알려주세요"',
      sender: 'bot',
      timestamp: new Date(),
      type: 'text'
    }
  ]);
  
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickSuggestions = [
    "간단한 저녁 메뉴",
    "김치로 만들 수 있는 요리",
    "건강한 샐러드",
    "15분 이내 요리",
    "닭가슴살 요리"
  ];

  const mockRecipes: Recipe[] = [
    {
      title: "김치볶음밥",
      time: "15분",
      difficulty: "초급",
      ingredients: ["김치", "밥", "계란", "참기름", "깨"],
      instructions: [
        "김치를 잘게 썰어주세요",
        "팬에 참기름을 두르고 김치를 볶아주세요",
        "밥을 넣고 함께 볶아주세요",
        "계란을 올려 완성해주세요"
      ],
      tags: ["한식", "간단", "김치"]
    },
    {
      title: "닭가슴살 샐러드",
      time: "20분",
      difficulty: "초급",
      ingredients: ["닭가슴살", "상추", "토마토", "올리브오일", "레몬즙"],
      instructions: [
        "닭가슴살을 소금, 후추로 간을 해주세요",
        "팬에 올리브오일을 두르고 닭가슴살을 굽습니다",
        "상추와 토마토를 썰어주세요",
        "올리브오일과 레몬즙으로 드레싱을 만들어 섞어주세요"
      ],
      tags: ["샐러드", "건강", "단백질"]
    }
  ];

  const generateBotResponse = (userInput: string): Message[] => {
    const responses: Message[] = [];
    
    // 간단한 키워드 기반 응답 (실제로는 OpenAI API 사용)
    if (userInput.includes('김치') && userInput.includes('밥')) {
      responses.push({
        id: Date.now().toString(),
        text: '김치와 밥이 있으시군요! 김치볶음밥을 추천드릴게요. 간단하고 맛있어요! 🍚',
        sender: 'bot',
        timestamp: new Date(),
        type: 'text'
      });
      
      responses.push({
        id: (Date.now() + 1).toString(),
        text: JSON.stringify(mockRecipes[0]),
        sender: 'bot',
        timestamp: new Date(),
        type: 'recipe'
      });
    } else if (userInput.includes('닭가슴살') || userInput.includes('샐러드')) {
      responses.push({
        id: Date.now().toString(),
        text: '건강한 닭가슴살 샐러드를 추천드릴게요! 단백질도 풍부하고 맛있어요! 🥗',
        sender: 'bot',
        timestamp: new Date(),
        type: 'text'
      });
      
      responses.push({
        id: (Date.now() + 1).toString(),
        text: JSON.stringify(mockRecipes[1]),
        sender: 'bot',
        timestamp: new Date(),
        type: 'recipe'
      });
    } else if (userInput.includes('간단') || userInput.includes('빠른')) {
      responses.push({
        id: Date.now().toString(),
        text: '간단한 요리를 원하시는군요! 15분 이내로 만들 수 있는 요리들을 추천드릴게요:\n\n• 김치볶음밥 (15분)\n• 계란볶음밥 (10분)\n• 라면 업그레이드 (12분)\n• 토스트 샌드위치 (8분)\n\n어떤 재료가 있으신가요?',
        sender: 'bot',
        timestamp: new Date(),
        type: 'text'
      });
    } else {
      responses.push({
        id: Date.now().toString(),
        text: '좋은 질문이네요! 더 구체적으로 알려주시면 더 정확한 레시피를 추천해드릴 수 있어요.\n\n• 보유한 재료가 있나요?\n• 특별히 원하는 요리 스타일이 있나요?\n• 조리 시간은 어느 정도로 생각하시나요?',
        sender: 'bot',
        timestamp: new Date(),
        type: 'text'
      });
    }
    
    return responses;
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    // 실제로는 OpenAI API 호출
    setTimeout(() => {
      const botResponses = generateBotResponse(inputText);
      setMessages(prev => [...prev, ...botResponses]);
      setIsLoading(false);
    }, 1000);
  };

  const handleQuickSuggestion = (suggestion: string) => {
    setInputText(suggestion);
  };

  const renderMessage = (message: Message) => {
    if (message.type === 'recipe') {
      try {
        const recipe: Recipe = JSON.parse(message.text);
        return (
          <Card className="bg-orange-50 border-orange-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center space-x-2">
                <ChefHat className="h-5 w-5 text-orange-600" />
                <span>{recipe.title}</span>
              </CardTitle>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span>⏱️ {recipe.time}</span>
                <Badge variant="secondary">{recipe.difficulty}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-sm mb-2">필요한 재료</h4>
                <div className="flex flex-wrap gap-2">
                  {recipe.ingredients.map((ingredient, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {ingredient}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-sm mb-2">조리 순서</h4>
                <ol className="text-sm text-gray-700 space-y-1">
                  {recipe.instructions.map((step, index) => (
                    <li key={index} className="flex">
                      <span className="font-semibold mr-2">{index + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {recipe.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        );
      } catch {
        return <div className="text-gray-600">{message.text}</div>;
      }
    }

    return (
      <div className="text-gray-600 whitespace-pre-line">
        {message.text}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Button variant="ghost" size="sm" className="mr-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              뒤로
            </Button>
            <div className="flex items-center space-x-2">
              <Bot className="h-6 w-6 text-orange-600" />
              <h1 className="text-xl font-bold text-gray-900">AI 챗봇 상담</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-lg shadow-lg h-[600px] flex flex-col">
          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                  <div className={`flex items-start space-x-2 ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      message.sender === 'user' 
                        ? 'bg-orange-600 text-white' 
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {message.sender === 'user' ? (
                        <User className="h-4 w-4" />
                      ) : (
                        <Bot className="h-4 w-4" />
                      )}
                    </div>
                    <div className={`rounded-lg p-3 ${
                      message.sender === 'user' 
                        ? 'bg-orange-600 text-white' 
                        : 'bg-gray-100'
                    }`}>
                      {renderMessage(message)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="bg-gray-100 rounded-lg p-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          {messages.length === 1 && (
            <div className="px-6 pb-4">
              <div className="flex flex-wrap gap-2">
                {quickSuggestions.map((suggestion, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickSuggestion(suggestion)}
                    className="text-xs"
                  >
                    <Sparkles className="h-3 w-3 mr-1" />
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="border-t p-4">
            <div className="flex space-x-2">
              <Input
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="보유한 재료나 원하는 요리를 알려주세요..."
                className="flex-1"
                disabled={isLoading}
              />
              <Button 
                onClick={handleSendMessage}
                disabled={!inputText.trim() || isLoading}
                className="bg-orange-600 hover:bg-orange-700"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
