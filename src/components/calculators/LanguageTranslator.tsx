import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { History, Trash2, ArrowRightLeft, Copy, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface HistoryItem {
  text: string;
  from: string;
  to: string;
  result: string;
  timestamp: number;
}

const languages = [
  { code: "en", name: "English" },
  { code: "hi", name: "Hindi" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "ru", name: "Russian" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "zh", name: "Chinese (Simplified)" },
  { code: "zh-TW", name: "Chinese (Traditional)" },
  { code: "ar", name: "Arabic" },
  { code: "bn", name: "Bengali" },
  { code: "ur", name: "Urdu" },
  { code: "tr", name: "Turkish" },
  { code: "vi", name: "Vietnamese" },
  { code: "th", name: "Thai" },
  { code: "id", name: "Indonesian" },
  { code: "ms", name: "Malay" },
  { code: "nl", name: "Dutch" },
  { code: "pl", name: "Polish" },
  { code: "uk", name: "Ukrainian" },
  { code: "ro", name: "Romanian" },
  { code: "el", name: "Greek" },
  { code: "sv", name: "Swedish" },
  { code: "da", name: "Danish" },
  { code: "no", name: "Norwegian" },
  { code: "fi", name: "Finnish" },
  { code: "cs", name: "Czech" },
  { code: "hu", name: "Hungarian" },
  { code: "he", name: "Hebrew" },
  { code: "fa", name: "Persian" },
  { code: "ta", name: "Tamil" },
  { code: "te", name: "Telugu" },
  { code: "mr", name: "Marathi" },
  { code: "gu", name: "Gujarati" },
  { code: "kn", name: "Kannada" },
  { code: "ml", name: "Malayalam" },
  { code: "pa", name: "Punjabi" },
  { code: "sw", name: "Swahili" },
  { code: "am", name: "Amharic" },
  { code: "ne", name: "Nepali" },
  { code: "si", name: "Sinhala" },
  { code: "my", name: "Burmese" },
  { code: "km", name: "Khmer" },
  { code: "lo", name: "Lao" },
  { code: "ka", name: "Georgian" },
  { code: "hy", name: "Armenian" },
  { code: "az", name: "Azerbaijani" },
];

export function LanguageTranslator() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [fromLanguage, setFromLanguage] = useState("en");
  const [toLanguage, setToLanguage] = useState("hi");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem("language-translator-history");
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const saveToHistory = (text: string, from: string, to: string, result: string) => {
    const newItem: HistoryItem = {
      text: text,
      from: from,
      to: to,
      result: result,
      timestamp: Date.now()
    };
    const updated = [newItem, ...history].slice(0, 50);
    setHistory(updated);
    localStorage.setItem("language-translator-history", JSON.stringify(updated));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("language-translator-history");
  };

  const translateText = async () => {
    if (!inputText.trim()) return;
    
    if (inputText.length > 2000) {
      toast({
        title: "Text too long",
        description: "Please limit your text to 2000 characters",
        variant: "destructive",
      });
      return;
    }

    setIsTranslating(true);
    try {
      const { data, error } = await supabase.functions.invoke('translate', {
        body: {
          text: inputText,
          fromLang: languages.find(l => l.code === fromLanguage)?.name || fromLanguage,
          toLang: languages.find(l => l.code === toLanguage)?.name || toLanguage,
        }
      });

      if (error) throw error;

      if (data?.error) {
        toast({
          title: "Translation failed",
          description: data.error,
          variant: "destructive",
        });
        return;
      }

      const translated = data.translation;
      setOutputText(translated);
      saveToHistory(inputText, fromLanguage, toLanguage, translated);
    } catch (error) {
      console.error("Translation error:", error);
      toast({
        title: "Translation failed",
        description: "Please try again",
        variant: "destructive",
      });
    } finally {
      setIsTranslating(false);
    }
  };

  const swapLanguages = () => {
    setFromLanguage(toLanguage);
    setToLanguage(fromLanguage);
    setInputText(outputText);
    setOutputText("");
  };

  const resetTranslator = () => {
    setInputText("");
    setOutputText("");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(outputText);
    toast({
      title: "Copied!",
      description: "Translation copied to clipboard",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <Button
          onClick={() => setShowHistory(!showHistory)}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
        >
          <History className="h-4 w-4" />
          History ({history.length})
        </Button>
        {history.length > 0 && (
          <Button
            onClick={clearHistory}
            variant="ghost"
            size="sm"
            className="flex items-center gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Clear
          </Button>
        )}
      </div>

      {showHistory && history.length > 0 && (
        <Card className="p-4 max-h-48 overflow-y-auto">
          <div className="space-y-2">
            {history.map((item, index) => (
              <div
                key={index}
                className="p-2 rounded hover:bg-muted/50 text-sm space-y-1"
              >
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">
                    {languages.find(l => l.code === item.from)?.name} → {languages.find(l => l.code === item.to)?.name}
                  </span>
                </div>
                <p className="text-xs line-clamp-1">{item.text}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Card className="p-6 bg-background border shadow-sm">
        <div className="space-y-6">
          <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-end">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-slate-600">From</Label>
              <Select value={fromLanguage} onValueChange={setFromLanguage}>
                <SelectTrigger className="h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((language) => (
                    <SelectItem key={language.code} value={language.code}>
                      {language.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={swapLanguages}
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-full"
            >
              <ArrowRightLeft className="h-4 w-4" />
            </Button>

            <div className="space-y-2">
              <Label className="text-sm font-medium text-slate-600">To</Label>
              <Select value={toLanguage} onValueChange={setToLanguage}>
                <SelectTrigger className="h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((language) => (
                    <SelectItem key={language.code} value={language.code}>
                      {language.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="input" className="text-sm font-medium text-slate-600">Text to Translate</Label>
              <Textarea
                id="input"
                placeholder="Enter text to translate (max 2000 characters)..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                maxLength={2000}
                className="min-h-[200px] text-base border-slate-200 resize-none"
              />
              <div className="text-xs text-muted-foreground text-right">
                {inputText.length}/2000 characters
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="output" className="text-sm font-medium text-slate-600">Translation</Label>
                {outputText && (
                  <Button
                    onClick={copyToClipboard}
                    variant="ghost"
                    size="sm"
                    className="h-8"
                  >
                    <Copy className="h-4 w-4 mr-1" />
                    Copy
                  </Button>
                )}
              </div>
              <Textarea
                id="output"
                placeholder="Translation will appear here..."
                value={outputText}
                readOnly
                className="min-h-[200px] text-base border-slate-200 bg-slate-50 resize-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button
              onClick={translateText}
              disabled={!inputText.trim() || isTranslating}
              className="h-14 text-lg font-bold bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white"
            >
              {isTranslating ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Translating...
                </>
              ) : (
                "Translate"
              )}
            </Button>
            <Button
              onClick={resetTranslator}
              variant="outline"
              className="h-14 text-lg font-bold border-2"
            >
              Reset
            </Button>
          </div>

        </div>
      </Card>
    </div>
  );
}
