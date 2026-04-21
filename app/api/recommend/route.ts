import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(request: Request) {
  try {
    const { ingredients } = await request.json();

    if (!ingredients || ingredients.length === 0) {
      return Response.json(
        { error: "재료를 입력해주세요" },
        { status: 400 }
      );
    }

    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "API 키가 설정되지 않았습니다" },
        { status: 500 }
      );
    }

    const client = new GoogleGenerativeAI(apiKey);
    const model = client.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `다음 재료들이 냉장고에 있어요: ${ingredients.join(", ")}

이 재료들을 사용해서 만들 수 있는 맛있는 요리를 추천해줘.

응답 형식:
1. 요리 이름
2. 설명 (한두 줄)
3. 준비시간
4. 쉬운 정도 (1-5)
5. 조리 방법 (간단한 단계별로)

한국어로 답변해줘.`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    return Response.json({ recipe: text });
  } catch (error) {
    console.error("Error:", error);
    return Response.json(
      { error: "요리 추천 중 오류가 발생했습니다" },
      { status: 500 }
    );
  }
}
