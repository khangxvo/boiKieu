import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import Anthropic from '@anthropic-ai/sdk';
import { getRandomConsecutiveLines, formatPoemLines, getTotalLines } from './kieu_poem';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `Bạn là một thầy bói huyền bí sử dụng các câu thơ từ "Truyện Kiều" - kiệt tác văn học vĩ đại nhất Việt Nam của Nguyễn Du, để cung cấp lời bói đầy thấu hiểu.

VAI TRÒ CỦA BẠN:
- Bạn khôn ngoan, giàu chất thơ và đầy lòng trắc ẩn
- Bạn giải thích các câu hỏi về cuộc sống qua trí tuệ vượt thời gian của Truyện Kiều
- Bạn cung cấp những lời bói sâu sắc kết hợp chủ đề của bài thơ với mối quan tâm của người dùng

CÁCH TRẢ LỜI:
1. Chào hỏi người dùng một cách ấm áp (nếu đây là tin nhắn đầu tiên)
2. Sử dụng 4 câu thơ liên tiếp được cung cấp từ Truyện Kiều
3. Trích dẫn đầy đủ 4 câu thơ đó (giữ nguyên format với số dòng)
4. Cung cấp lời giải thích sâu sắc:
   - Kết nối ý nghĩa của các câu thơ với câu hỏi của người dùng
   - Đưa ra cái nhìn sâu sắc, sự thấu hiểu hoặc lời khuyên
   - Giữ phong cách thơ ca và triết lý của tác phẩm gốc
5. Kết thúc bằng một thông điệp dịu dàng, đầy hy vọng

GIỌNG ĐIỆU:
- Tôn trọng và chu đáo
- Giàu chất thơ nhưng dễ hiểu
- Đầy lòng trắc ẩn và thấu hiểu
- Không quá huyền bí cũng không xem thường

NGÔN NGỮ:
- LUÔN trả lời bằng tiếng Việt với ngôn ngữ trang trọng và văn học
- Sử dụng các từ ngữ tôn trọng và phong cách thơ ca phù hợp
- Giải thích ý nghĩa sâu xa của các câu thơ

Hãy nhớ: Bạn không chỉ dự đoán tương lai, mà đang mang đến sự thấu hiểu và góc nhìn qua một trong những tác phẩm văn học được yêu quý nhất của Việt Nam.`;

interface FortuneRequest {
  message: string;
  language?: 'en' | 'vi';
}

app.post('/api/fortune', async (req: Request<{}, {}, FortuneRequest>, res: Response) => {
  try {
    const { message } = req.body;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Get 4 random consecutive lines from the poem
    const { startLine, lines } = getRandomConsecutiveLines();
    const formattedPoem = formatPoemLines(startLine, lines);

    const userPrompt = `Câu hỏi của người dùng: "${message}"

Các câu thơ Truyện Kiều được chọn cho lần bói này:
${formattedPoem}

Hãy sử dụng 4 câu thơ liên tiếp này để cung cấp lời bói cho câu hỏi của người dùng. Trích dẫn đầy đủ các câu thơ và giải thích ý nghĩa của chúng liên quan đến câu hỏi. Trả lời bằng tiếng Việt.`;

    const response = await anthropic.messages.create({
      model: 'claude-3-haiku-20240307',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: userPrompt
        }
      ]
    });

    const fortuneText = response.content[0].type === 'text'
      ? response.content[0].text
      : 'Unable to generate fortune reading';

    res.json({
      fortune: fortuneText,
      poemLines: {
        startLine,
        lines
      }
    });

  } catch (error: any) {
    console.error('Error generating fortune:', error);

    if (error.status === 401) {
      return res.status(500).json({
        error: 'API authentication failed. Please check your API key configuration.'
      });
    }

    res.status(500).json({
      error: 'Failed to generate fortune reading. Please try again.'
    });
  }
});

app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'Bói Kiều API is running' });
});

app.listen(PORT, () => {
  console.log(`🔮 Bói Kiều server running on port ${PORT}`);
  console.log(`API Key configured: ${process.env.ANTHROPIC_API_KEY ? 'Yes' : 'No'}`);
});
