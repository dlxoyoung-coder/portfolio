"use client";

import { useState } from "react";

export default function Home() {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [recipe, setRecipe] = useState("");
  const [loading, setLoading] = useState(false);

  const addIngredient = () => {
    if (input.trim()) {
      setIngredients([...ingredients, input.trim()]);
      setInput("");
    }
  };

  const removeIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const getRecipe = async () => {
    if (ingredients.length === 0) {
      alert("재료를 최소 1개 이상 추가해주세요");
      return;
    }

    setLoading(true);
    setRecipe("");

    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients }),
      });

      const data = await response.json();

      if (data.error) {
        setRecipe(`오류: ${data.error}`);
      } else {
        setRecipe(data.recipe);
      }
    } catch (error) {
      setRecipe("요리 추천 중 오류가 발생했습니다. 다시 시도해주세요.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 p-6">
      <div className="max-w-2xl mx-auto">
        {/* 헤더 */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-orange-700 mb-2">🍳 AI 요리 추천</h1>
          <p className="text-gray-600">냉장고의 재료를 입력하면 AI가 맛있는 요리를 추천해줍니다</p>
        </div>

        {/* 재료 입력 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="mb-6">
            <label className="block text-lg font-semibold text-gray-700 mb-3">
              냉장고의 재료를 입력하세요
            </label>
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && addIngredient()}
                placeholder="예: 계란, 우유, 치즈..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button
                onClick={addIngredient}
                className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-semibold"
              >
                추가
              </button>
            </div>

            {/* 재료 목록 */}
            <div className="flex flex-wrap gap-2">
              {ingredients.map((ingredient, index) => (
                <div
                  key={index}
                  className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full flex items-center gap-2"
                >
                  <span>{ingredient}</span>
                  <button
                    onClick={() => removeIngredient(index)}
                    className="text-orange-700 hover:text-orange-900 font-bold"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 추천 버튼 */}
          <button
            onClick={getRecipe}
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold rounded-lg hover:from-orange-600 hover:to-yellow-600 disabled:opacity-50 transition-all"
          >
            {loading ? "요리 추천 중... 🤔" : "요리 추천 받기 🍽️"}
          </button>
        </div>

        {/* 추천 결과 */}
        {recipe && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-orange-700 mb-4">추천 요리</h2>
            <div className="prose prose-sm max-w-none whitespace-pre-wrap text-gray-700 leading-relaxed">
              {recipe}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
