import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChefHat, Calendar, ShoppingCart, MessageCircle, Heart, Clock } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <ChefHat className="h-8 w-8 text-orange-600" />
              <h1 className="text-xl font-bold text-gray-900">싱글쿡</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                로그인
              </Button>
              <Button size="sm">
                시작하기
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            1인 가구를 위한
            <span className="text-orange-600"> 주간 레시피 플래너</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            매주 월요일, 보유한 재료로 일주일 치 간편 레시피를 자동으로 추천받고 
            AI 챗봇과 함께 맞춤형 요리를 계획해보세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700" asChild>
              <a href="/weekly">
                <Calendar className="mr-2 h-5 w-5" />
                이번 주 레시피 받기
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="/chatbot">
                <MessageCircle className="mr-2 h-5 w-5" />
                AI 챗봇 상담
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            왜 싱글쿡인가요?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                  <Calendar className="h-6 w-6 text-orange-600" />
                </div>
                <CardTitle>주간 자동 추천</CardTitle>
                <CardDescription>
                  매주 월요일 오전 9시, 보유한 재료를 기반으로 일주일 치 레시피를 자동으로 추천받습니다.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                  <MessageCircle className="h-6 w-6 text-orange-600" />
                </div>
                <CardTitle>AI 챗봇 상담</CardTitle>
                <CardDescription>
                  재료와 취향을 말하면 AI가 맞춤형 레시피를 추천해드립니다.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                  <ShoppingCart className="h-6 w-6 text-orange-600" />
                </div>
                <CardTitle>쇼핑 리스트 자동 생성</CardTitle>
                <CardDescription>
                  부족한 재료를 체크하고 필요한 수량까지 자동으로 계산해드립니다.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Sample Recipe Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            이번 주 추천 레시피
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "간단한 김치볶음밥",
                time: "15분",
                difficulty: "초급",
                tags: ["한식", "간단", "김치"]
              },
              {
                title: "닭가슴살 샐러드",
                time: "20분",
                difficulty: "초급",
                tags: ["샐러드", "건강", "단백질"]
              },
              {
                title: "토마토 파스타",
                time: "25분",
                difficulty: "중급",
                tags: ["양식", "파스타", "토마토"]
              }
            ].map((recipe, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-lg">{recipe.title}</CardTitle>
                    <Heart className="h-5 w-5 text-gray-400 hover:text-red-500 cursor-pointer" />
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {recipe.time}
                    </div>
                    <Badge variant="secondary">{recipe.difficulty}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {recipe.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-orange-600">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            지금 시작해서 건강한 집밥 루틴을 만들어보세요
          </h3>
          <p className="text-xl text-orange-100 mb-8">
            매주 고민하는 "뭐 먹을까?" 문제를 해결해드립니다
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-orange-600 hover:bg-gray-100">
            무료로 시작하기
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <ChefHat className="h-6 w-6 text-orange-400" />
                <span className="text-lg font-bold">싱글쿡</span>
              </div>
              <p className="text-gray-400">
                1인 가구를 위한 맞춤형 레시피 플랫폼
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">서비스</h4>
              <ul className="space-y-2 text-gray-400">
                <li>주간 레시피 추천</li>
                <li>AI 챗봇 상담</li>
                <li>쇼핑 리스트</li>
                <li>즐겨찾기</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">고객지원</h4>
              <ul className="space-y-2 text-gray-400">
                <li>자주 묻는 질문</li>
                <li>문의하기</li>
                <li>피드백</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">법적 고지</h4>
              <ul className="space-y-2 text-gray-400">
                <li>이용약관</li>
                <li>개인정보처리방침</li>
                <li>쿠키 정책</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 싱글쿡. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
