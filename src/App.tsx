import { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { BookOpen, MessageSquareText, Loader2 } from 'lucide-react';

const BOOKS = [
  "Tarjama-Tul-Quran",
  "Islamiat/Pak Studies",
  "Applied Mathematics-II",
  "Business Communication",
  "Data Communication & Computer Networks",
  "Digital Logic Design",
  "Operating System",
  "Database Management System",
  "Computer Graphics Designing",
  "Web Development"
];

export default function App() {
  const [book, setBook] = useState(BOOKS[0]);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    setAnswer('');
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      
      const textPrompt = `
        Subject: ${book}
        Question: ${question}
        
        Provide the answer in three distinct parts:
        1. Pure Urdu explanation (original Urdu script).
        2. English explanation in exactly 3 lines: first two lines explain, third line is a one-line example related to the subject.
        3. Roman Urdu translation of the English 3 lines.
        
        Format as plain paragraphs, no bullet points.
      `;
      
      const textResponse = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: textPrompt,
      });
      setAnswer(textResponse.text || "No answer generated.");
    } catch (error) {
      console.error(error);
      setAnswer("An error occurred while generating the content.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <header className="max-w-4xl mx-auto mb-8 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Esa's CIT Learning Hub</h1>
        <p className="text-slate-600 mt-2">Your personalized assistant for Computer Information Technology</p>
      </header>

      <main className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
        <section className="md:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2"><BookOpen size={20}/> Input</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
              <input type="text" value="Computer Information Technology (CIT)" disabled className="w-full p-2 rounded-lg bg-slate-100 text-slate-500 border border-slate-200" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Select Book</label>
              <select value={book} onChange={(e) => setBook(e.target.value)} className="w-full p-2 rounded-lg bg-white border border-slate-300">
                {BOOKS.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Your Question</label>
              <textarea value={question} onChange={(e) => setQuestion(e.target.value)} className="w-full p-2 rounded-lg bg-white border border-slate-300" rows={4} placeholder="Ask anything about CIT..." />
            </div>
            <button onClick={handleSubmit} disabled={loading} className="w-full p-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2">
              {loading ? <><Loader2 className="animate-spin" size={20}/> Generating...</> : 'Get Answer'}
            </button>
          </div>
        </section>

        <section className="md:col-span-2 space-y-6">
          {answer && (
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2"><MessageSquareText size={20}/> Answer</h2>
              <div className="whitespace-pre-line text-slate-800 leading-relaxed">{answer}</div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
