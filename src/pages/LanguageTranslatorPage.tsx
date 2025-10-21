import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { LanguageTranslator } from "@/components/calculators/LanguageTranslator";
import { AdBanner } from "@/components/AdBanner";
import { BottomAdBanner } from "@/components/BottomAdBanner";

export default function LanguageTranslatorPage() {
  return (
    <>
      <Helmet>
        <title>Language Translator - Translate Between Multiple Languages | CalcHub</title>
        <meta name="description" content="Free online language translator. Translate text between English, Hindi, Spanish, French, and 10+ other languages instantly." />
        <meta name="keywords" content="language translator, text translator, English to Hindi, Spanish to English, translation tool, multilingual converter" />
        <link rel="canonical" href="https://calchub.com/translator/language" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-background to-muted">
        <header className="bg-card border-b border-border shadow-sm">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <Link to="/">
              <Button variant="outline" className="mb-4 text-red-500 font-bold hover:text-red-600 border-red-500 hover:border-red-600">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back Home
              </Button>
            </Link>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-cyan-600 bg-clip-text text-transparent">
              Language Translator
            </h1>
            <p className="text-muted-foreground mt-2">
              Translate text between 50+ languages instantly - English, Hindi, Spanish, French, Arabic & many more
            </p>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-6 py-8">
          <AdBanner />
          
          <article className="bg-card rounded-2xl shadow-lg p-8 border border-border mt-6">
            <LanguageTranslator />
          </article>

          <BottomAdBanner />

          <section className="bg-card rounded-xl shadow-sm p-6 border border-border mt-8">
            <h2 className="text-2xl font-bold mb-4">Language Translator - Translate Text Between 50+ Languages Instantly</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Our language translator helps you communicate across language barriers with instant text translation between 50+ languages including English, Hindi, Spanish, French, German, Italian, Portuguese, Russian, Japanese, Korean, Chinese (Simplified & Traditional), Arabic, Bengali, Urdu, Turkish, Vietnamese, Thai, Indonesian, and many more European, Asian, African, and Middle Eastern languages. Whether you're learning new languages, communicating with international friends and colleagues, understanding foreign content, or conducting global business, this tool breaks down language barriers and facilitates clear cross-cultural communication worldwide.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">How to Use the Language Translator</h3>
              <p>
                Using our translator is simple and intuitive. Select your source language (the language you're translating from), then select your target language (the language you want to translate to). Type or paste the text you want to translate in the input box. Click the Translate button to instantly see the translated text in the output box. Use the swap languages button to quickly reverse translation direction - perfect when having back-and-forth conversations in different languages. The copy to clipboard feature lets you easily use translations in other applications, emails, messages, or documents. Translation history saves your recent translations for quick reference, eliminating the need to re-translate frequently used phrases or sentences.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Benefits of Instant Translation</h3>
              <p>
                Instant translation opens up a world of possibilities. Language learners use translators to understand new vocabulary, practice sentence construction, and verify their translations for homework and language exercises. International professionals translate business emails, contracts, presentations, and documents to communicate effectively with global clients and partners. Travelers translate signs, menus, directions, and local information when visiting foreign countries, making navigation and cultural immersion easier and more enjoyable. Social media users translate posts and comments from friends speaking different languages. Online shoppers translate product descriptions from international websites to make informed purchases. Students translate research papers, academic articles, and educational resources available only in foreign languages.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Translation for Global Communication</h3>
              <p>
                In our interconnected world, translation tools are essential for effective communication across cultural and linguistic boundaries. This translator supports both widely spoken languages like English, Spanish, and Mandarin Chinese with millions of speakers, and less common languages serving specific regions and communities, ensuring inclusive global communication. While automated translation provides convenient instant results for general understanding and basic communication, it's important to note that complex documents, legal contracts, medical information, and professional content may require human professional translators who understand cultural nuances, context, idioms, and specialized terminology. Use this tool for everyday translation needs, quick understanding of foreign text, language practice, casual communication, and preliminary translations. For critical business documents, legal agreements, medical records, and situations where precision and cultural sensitivity matter most, consider consulting certified professional translation services. The translator works seamlessly on desktop computers, tablets, and smartphones, providing instant multilingual capabilities wherever and whenever you need to bridge language gaps and connect with people worldwide.
              </p>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
