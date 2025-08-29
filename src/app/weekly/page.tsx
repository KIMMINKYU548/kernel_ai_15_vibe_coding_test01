"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ChefHat, 
  Calendar, 
  ShoppingCart, 
  Clock, 
  Heart, 
  CheckCircle, 
  Plus,
  ArrowLeft,
  Star
} from "lucide-react";

interface Recipe {
  id: string;
  title: string;
  time: string;
  difficulty: string;
  tags: string[];
  ingredients: string[];
  instructions: string[];
  isFavorite: boolean;
  isCompleted: boolean;
}

interface ShoppingItem {
  id: string;
  name: string;
  quantity: string;
  isChecked: boolean;
  category: string;
}

export default function WeeklyPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([
    {
      id: "1",
      title: "간단한 김치볶음밥",
      time: "15분",
      difficulty: "초급",
      tags: ["한식", "간단", "김치"],
      ingredients: ["김치", "밥", "계란", "참기름", "깨"],
      instructions: [
        "김치를 잘게 썰어주세요",
        "팬에 참기름을 두르고 김치를 볶아주세요",
        "밥을 넣고 함께 볶아주세요",
        "계란을 올려 완성해주세요"
      ],
      isFavorite: false,
      isCompleted: false
    },
    {
      id: "2",
      title: "닭가슴살 샐러드",
      time: "20분",
      difficulty: "초급",
      tags: ["샐러드", "건강", "단백질"],
      ingredients: ["닭가슴살", "상추", "토마토", "올리브오일", "레몬즙"],
      instructions: [
        "닭가슴살을 소금, 후추로 간을 해주세요",
        "팬에 올리브오일을 두르고 닭가슴살을 굽습니다",
        "상추와 토마토를 썰어주세요",
        "올리브오일과 레몬즙으로 드레싱을 만들어 섞어주세요"
      ],
      isFavorite: true,
      isCompleted: false
    },
    {
      id: "3",
      title: "토마토 파스타",
      time: "25분",
      difficulty: "중급",
      tags: ["양식", "파스타", "토마토"],
      ingredients: ["스파게티", "토마토", "마늘", "올리브오일", "파마산치즈"],
      instructions: [
        "스파게티를 삶아주세요",
        "마늘을 다져서 올리브오일에 볶아주세요",
        "토마토를 넣고 소스를 만들어주세요",
        "스파게티와 섞어 파마산치즈를 뿌려 완성해주세요"
      ],
      isFavorite: false,
      isCompleted: false
    }
  ]);

  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>([
    { id: "1", name: "김치", quantity: "1팩", isChecked: false, category: "반찬" },
    { id: "2", name: "닭가슴살", quantity: "300g", isChecked: false, category: "육류" },
    { id: "3", name: "상추", quantity: "1통", isChecked: false, category: "채소" },
    { id: "4", name: "토마토", quantity: "2개", isChecked: false, category: "채소" },
    { id: "5", name: "스파게티", quantity: "200g", isChecked: false, category: "면류" },
    { id: "6", name: "올리브오일", quantity: "1병", isChecked: false, category: "조미료" },
    { id: "7", name: "파마산치즈", quantity: "100g", isChecked: false, category: "유제품" }
  ]);

  const toggleFavorite = (recipeId: string) => {
    setRecipes(recipes.map(recipe => 
      recipe.id === recipeId 
        ? { ...recipe, isFavorite: !recipe.isFavorite }
        : recipe
    ));
  };

  const toggleCompleted = (recipeId: string) => {
    setRecipes(recipes.map(recipe => 
      recipe.id === recipeId 
        ? { ...recipe, isCompleted: !recipe.isCompleted }
        : recipe
    ));
  };

  const toggleShoppingItem = (itemId: string) => {
    setShoppingList(shoppingList.map(item => 
      item.id === itemId 
        ? { ...item, isChecked: !item.isChecked }
        : item
    ));
  };

  const categories = Array.from(new Set(shoppingList.map(item => item.category)));

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Button variant="ghost" size="sm" className="mr-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              뒤로
            </Button>
            <div className="flex items-center space-x-2">
              <Calendar className="h-6 w-6 text-orange-600" />
              <h1 className="text-xl font-bold text-gray-900">이번 주 레시피</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="recipes" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="recipes" className="flex items-center space-x-2">
              <ChefHat className="h-4 w-4" />
              <span>레시피</span>
            </TabsTrigger>
            <TabsTrigger value="shopping" className="flex items-center space-x-2">
              <ShoppingCart className="h-4 w-4" />
              <span>쇼핑 리스트</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="recipes" className="space-y-6">
            {/* Weekly Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-orange-600" />
                  <span>이번 주 요약</span>
                </CardTitle>
                <CardDescription>
                  총 {recipes.length}개의 레시피가 추천되었습니다
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">
                      {recipes.filter(r => r.isCompleted).length}
                    </div>
                    <div className="text-sm text-gray-600">완료된 요리</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {recipes.filter(r => r.isFavorite).length}
                    </div>
                    <div className="text-sm text-gray-600">즐겨찾기</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {shoppingList.filter(item => item.isChecked).length}
                    </div>
                    <div className="text-sm text-gray-600">구매 완료</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recipe List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recipes.map((recipe) => (
                <Card key={recipe.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <CardTitle className="text-lg">{recipe.title}</CardTitle>
                      <div className="flex space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleFavorite(recipe.id)}
                          className={recipe.isFavorite ? "text-red-500" : "text-gray-400"}
                        >
                          <Heart className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleCompleted(recipe.id)}
                          className={recipe.isCompleted ? "text-green-500" : "text-gray-400"}
                        >
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {recipe.time}
                      </div>
                      <Badge variant="secondary">{recipe.difficulty}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {recipe.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-sm mb-2">필요한 재료</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {recipe.ingredients.slice(0, 3).map((ingredient, index) => (
                          <li key={index}>• {ingredient}</li>
                        ))}
                        {recipe.ingredients.length > 3 && (
                          <li className="text-orange-600">+ {recipe.ingredients.length - 3}개 더</li>
                        )}
                      </ul>
                    </div>

                    <Button className="w-full" size="sm">
                      레시피 보기
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="shopping" className="space-y-6">
            {/* Shopping List Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <ShoppingCart className="h-5 w-5 text-orange-600" />
                  <span>쇼핑 리스트</span>
                </CardTitle>
                <CardDescription>
                  이번 주 레시피에 필요한 재료들입니다
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm text-gray-600">
                    총 {shoppingList.length}개 중 {shoppingList.filter(item => item.isChecked).length}개 완료
                  </div>
                  <Button variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    재료 추가
                  </Button>
                </div>

                {/* Shopping List by Category */}
                {categories.map((category) => (
                  <div key={category} className="mb-6">
                    <h3 className="font-semibold text-gray-900 mb-3">{category}</h3>
                    <div className="space-y-2">
                      {shoppingList
                        .filter(item => item.category === category)
                        .map((item) => (
                          <div
                            key={item.id}
                            className={`flex items-center justify-between p-3 rounded-lg border ${
                              item.isChecked ? "bg-green-50 border-green-200" : "bg-white border-gray-200"
                            }`}
                          >
                            <div className="flex items-center space-x-3">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => toggleShoppingItem(item.id)}
                                className={item.isChecked ? "text-green-600" : "text-gray-400"}
                              >
                                <CheckCircle className="h-4 w-4" />
                              </Button>
                              <span className={item.isChecked ? "line-through text-gray-500" : "text-gray-900"}>
                                {item.name}
                              </span>
                            </div>
                            <span className="text-sm text-gray-600">{item.quantity}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
