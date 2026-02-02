import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { MessageCircle, Zap, Users, Settings, Code, Sparkles, RefreshCw, ArrowRight, Target, ShoppingCart, Calendar, Package, HelpCircle, Eye, Gift, ClipboardCheck, UserPlus, Search, Palette } from "lucide-react";
import { motion } from "framer-motion";
import nikeAirMaxImage from "@assets/stock_images/nike_air_max_90_snea_6823c7b1.jpg";
import shopifyLogo from "@assets/image_1764857510021.png";
import sourceShoe from "@assets/stock_images/red_high_heel_shoe_e_3d462f5e.jpg";
import perfectMatch from "@assets/stock_images/red_embroidered_high_776fb38b.jpg";
import similarMatch from "@assets/stock_images/red_stiletto_high_he_ce31121d.jpg";
import modelNecklace from "@assets/neckl_1769026878527.jpg";
import modelRing from "@assets/hjsis_1769026878526.jpeg";
import shopifyProduct1 from "@assets/stock_images/e-commerce_products__b8a7e17c.jpg";
import shopifyProduct2 from "@assets/stock_images/e-commerce_products__391ae9f6.jpg";
import shopifyProduct3 from "@assets/stock_images/e-commerce_products__a4ba67c6.jpg";
import shopifyProduct4 from "@assets/stock_images/e-commerce_products__ecc1a97d.jpg";

function SequentialTypingText({ texts, speed = 30 }: { texts: string[]; speed?: number }) {
  const [displayedTexts, setDisplayedTexts] = useState<string[]>([]);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);

  useEffect(() => {
    setDisplayedTexts([]);
    setCurrentTextIndex(0);
    setCurrentCharIndex(0);
  }, [texts]);

  useEffect(() => {
    if (currentTextIndex < texts.length) {
      const currentText = texts[currentTextIndex];
      
      if (currentCharIndex < currentText.length) {
        const timeout = setTimeout(() => {
          setDisplayedTexts(prev => {
            const newTexts = [...prev];
            if (!newTexts[currentTextIndex]) {
              newTexts[currentTextIndex] = "";
            }
            newTexts[currentTextIndex] = currentText.substring(0, currentCharIndex + 1);
            return newTexts;
          });
          setCurrentCharIndex(prev => prev + 1);
        }, speed);

        return () => clearTimeout(timeout);
      } else {
        setCurrentTextIndex(prev => prev + 1);
        setCurrentCharIndex(0);
      }
    }
  }, [currentTextIndex, currentCharIndex, texts, speed]);

  return (
    <>
      {displayedTexts.map((text, index) => (
        <p key={index} className="text-gray-800 text-sm sm:text-base mt-3 first:mt-0">
          {text}
        </p>
      ))}
    </>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("sales");
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  
  useEffect(() => {
    const hash = window.location.hash.substring(1);
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const tabs = ["sales", "support", "lead", "faq", "upsell"];
    const interval = setInterval(() => {
      setActiveTab(currentTab => {
        const currentIndex = tabs.indexOf(currentTab);
        const nextIndex = (currentIndex + 1) % tabs.length;
        return tabs[nextIndex];
      });
    }, 7000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    setIsAutoPlaying(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>AI Chroney – AI Chatbot Widget for Sales, Support & Lead Generation</title>
        <meta name="description" content="Embeddable AI chatbot widget that automates sales, provides 24/7 support, and captures leads. Powered by GPT, Claude & Gemini. See live chat examples and try free demo." />
        <link rel="canonical" href="https://aichroney.com/" />
      </Helmet>
      <Navigation />
      <main>
        <section className="pt-24 pb-16 sm:pt-32 sm:pb-24 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#FF4D4D] to-[#9333EA] mb-6 sm:mb-8">
              <MessageCircle className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#0C1445] mb-4 sm:mb-6">
              AI that talks <span className="bg-gradient-to-r from-[#FF4D4D] to-[#9333EA] bg-clip-text text-transparent">business</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-8 sm:mb-10 max-w-2xl mx-auto">
              AI Chroney helps brands boost conversions and automate customer support — all through intelligent, human-like conversations.
            </p>
            <Link href="/contact">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-[#FF4D4D] to-[#9333EA] hover:opacity-90 text-white text-base sm:text-lg px-8 sm:px-12 py-5 sm:py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Grow My Business
              </Button>
            </Link>
          </div>
        </section>

        {/* AI Agents Section */}
        <section className="py-20 sm:py-28 px-4 bg-gradient-to-b from-gray-50/50 to-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14 sm:mb-20">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0C1445] mb-5"
              >
                <span className="bg-gradient-to-r from-[#FF4D4D] to-[#9333EA] bg-clip-text text-transparent">50+</span> AI Agents for Every Use Case
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-lg text-gray-500 max-w-2xl mx-auto"
              >
                Pre-built agents ready to deploy, or create custom ones tailored to your business.
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Lead Qualification Agent */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white h-full group hover:-translate-y-2 rounded-2xl overflow-hidden">
                  <CardContent className="p-0">
                    <div className="bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-6 h-[200px] flex flex-col justify-center">
                      <div className="space-y-4">
                        <div className="bg-white/80 backdrop-blur rounded-2xl p-4 shadow-sm border border-gray-100/50">
                          <p className="text-sm text-gray-600">What brings you here today?</p>
                        </div>
                        <div className="flex justify-end">
                          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl px-4 py-3 text-sm text-white shadow-md">
                            Enterprise pricing
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">High Intent</span>
                          <span className="text-xs text-gray-400">Score: 85</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 border-t border-gray-50">
                      <h3 className="text-lg font-semibold text-[#0C1445] mb-1">Lead Qualification</h3>
                      <p className="text-gray-500 text-sm">Smart questions. Real-time scoring.</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Product Recommendation Agent */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white h-full group hover:-translate-y-2 rounded-2xl overflow-hidden">
                  <CardContent className="p-0">
                    <div className="bg-gradient-to-br from-purple-50 via-white to-pink-50 p-6 h-[200px] flex flex-col justify-center">
                      <div className="space-y-4">
                        <div className="bg-white/80 backdrop-blur rounded-2xl p-4 shadow-sm border border-gray-100/50">
                          <p className="text-sm text-gray-600">Based on your style, try these:</p>
                        </div>
                        <div className="flex gap-3 justify-center">
                          <div className="w-14 h-14 rounded-xl bg-white shadow-sm overflow-hidden border border-gray-100">
                            <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop" alt="Watch" className="w-full h-full object-cover" />
                          </div>
                          <div className="w-14 h-14 rounded-xl bg-white shadow-sm overflow-hidden border border-gray-100">
                            <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop" alt="Headphones" className="w-full h-full object-cover" />
                          </div>
                          <div className="w-14 h-14 rounded-xl bg-white shadow-sm overflow-hidden border border-gray-100">
                            <img src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=100&h=100&fit=crop" alt="Camera" className="w-full h-full object-cover" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 border-t border-gray-50">
                      <h3 className="text-lg font-semibold text-[#0C1445] mb-1">Product Recommendations</h3>
                      <p className="text-gray-500 text-sm">Personalized picks that convert.</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Appointment Booking Agent */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white h-full group hover:-translate-y-2 rounded-2xl overflow-hidden">
                  <CardContent className="p-0">
                    <div className="bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-6 h-[200px] flex flex-col justify-center">
                      <div className="space-y-4">
                        <div className="flex gap-2 justify-center">
                          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
                            <div key={day} className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-medium ${i === 1 ? 'bg-emerald-500 text-white shadow-md' : 'bg-white text-gray-500 shadow-sm'}`}>
                              {day}
                            </div>
                          ))}
                        </div>
                        <div className="bg-white/80 backdrop-blur rounded-2xl p-4 shadow-sm border border-gray-100/50 text-center">
                          <p className="text-sm text-gray-600">Booked for <span className="font-medium text-emerald-600">Tue, 10:30 AM</span></p>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 border-t border-gray-50">
                      <h3 className="text-lg font-semibold text-[#0C1445] mb-1">Appointment Booking</h3>
                      <p className="text-gray-500 text-sm">Zero back-and-forth scheduling.</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Order Tracking Agent */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.25 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white h-full group hover:-translate-y-2 rounded-2xl overflow-hidden">
                  <CardContent className="p-0">
                    <div className="bg-gradient-to-br from-amber-50 via-white to-orange-50 p-6 h-[200px] flex flex-col justify-center">
                      <div className="space-y-4">
                        <div className="bg-white/80 backdrop-blur rounded-2xl p-4 shadow-sm border border-gray-100/50">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium text-gray-700">Order #3782</span>
                            <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-full text-xs">In Transit</span>
                          </div>
                          <p className="text-xs text-gray-400">Arrives in 3 days</p>
                        </div>
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-8 h-1 rounded-full bg-emerald-500"></div>
                          <div className="w-8 h-1 rounded-full bg-emerald-500"></div>
                          <div className="w-8 h-1 rounded-full bg-amber-400"></div>
                          <div className="w-8 h-1 rounded-full bg-gray-200"></div>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 border-t border-gray-50">
                      <h3 className="text-lg font-semibold text-[#0C1445] mb-1">Order Tracking</h3>
                      <p className="text-gray-500 text-sm">Real-time delivery updates.</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Visual Support Agent */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white h-full group hover:-translate-y-2 rounded-2xl overflow-hidden">
                  <CardContent className="p-0">
                    <div className="bg-gradient-to-br from-teal-50 via-white to-cyan-50 p-6 h-[200px] flex flex-col justify-center">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 justify-center">
                          <div className="w-16 h-12 rounded-xl bg-white shadow-sm overflow-hidden border border-gray-100">
                            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=75&fit=crop" alt="Product" className="w-full h-full object-cover" />
                          </div>
                          <span className="text-xs text-teal-600 font-medium">Image received</span>
                        </div>
                        <div className="bg-white/80 backdrop-blur rounded-2xl p-4 shadow-sm border border-gray-100/50 text-center">
                          <p className="text-sm text-gray-600">Issue resolved. Replacement on the way!</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 border-t border-gray-50">
                      <h3 className="text-lg font-semibold text-[#0C1445] mb-1">Visual Support</h3>
                      <p className="text-gray-500 text-sm">Image-based issue resolution.</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Offer & Discount Agent */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.35 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white h-full group hover:-translate-y-2 rounded-2xl overflow-hidden">
                  <CardContent className="p-0">
                    <div className="bg-gradient-to-br from-rose-50 via-white to-pink-50 p-6 h-[200px] flex flex-col justify-center">
                      <div className="space-y-4">
                        <div className="flex justify-end">
                          <div className="bg-gradient-to-r from-rose-400 to-pink-400 rounded-2xl px-4 py-2 text-sm text-white shadow-sm">
                            ₹25,000?
                          </div>
                        </div>
                        <div className="bg-white/80 backdrop-blur rounded-2xl p-4 shadow-sm border border-gray-100/50">
                          <p className="text-sm text-gray-600">Best I can do is <span className="font-medium text-rose-500">₹29,000</span></p>
                        </div>
                        <div className="flex justify-end">
                          <div className="bg-gradient-to-r from-rose-400 to-pink-400 rounded-2xl px-4 py-2 text-sm text-white shadow-sm">
                            Deal!
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 border-t border-gray-50">
                      <h3 className="text-lg font-semibold text-[#0C1445] mb-1">Smart Negotiations</h3>
                      <p className="text-gray-500 text-sm">Dynamic offers that close deals.</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

            </div>

          </div>
        </section>

        {/* AI Assistant Demo Section */}
        <section id="features" className="py-16 sm:py-20 px-4 bg-purple-50">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0C1445] mb-3 sm:mb-4">
                See how <span className="bg-gradient-to-r from-[#FF4D4D] to-[#9333EA] bg-clip-text text-transparent">Chroney</span> chats.
              </h2>
              <p className="text-lg sm:text-xl text-gray-600">
                Always here to help
              </p>
            </div>

            {/* Tabbed Chat Examples - Apple Inspired */}
            <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
              <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 mb-10 h-auto gap-3 bg-transparent p-0">
                <TabsTrigger 
                  value="sales" 
                  className="text-sm sm:text-base py-3.5 px-4 rounded-full font-semibold transition-all duration-300 data-[state=active]:shadow-xl data-[state=inactive]:bg-white/80 data-[state=inactive]:backdrop-blur-sm data-[state=inactive]:text-[#4a4a4a] data-[state=inactive]:hover:bg-white data-[state=inactive]:hover:shadow-md border border-transparent data-[state=inactive]:border-gray-200"
                  style={{
                    background: activeTab === 'sales' ? 'linear-gradient(135deg, #ffffff 0%, #fff5f9 50%, #f8f5ff 100%)' : undefined,
                    color: activeTab === 'sales' ? '#1d1d1f' : undefined
                  }}
                >
                  Sales
                </TabsTrigger>
                <TabsTrigger 
                  value="support" 
                  className="text-sm sm:text-base py-3.5 px-4 rounded-full font-semibold transition-all duration-300 data-[state=active]:shadow-xl data-[state=inactive]:bg-white/80 data-[state=inactive]:backdrop-blur-sm data-[state=inactive]:text-[#4a4a4a] data-[state=inactive]:hover:bg-white data-[state=inactive]:hover:shadow-md border border-transparent data-[state=inactive]:border-gray-200"
                  style={{
                    background: activeTab === 'support' ? 'linear-gradient(135deg, #ffffff 0%, #fff5f9 50%, #f8f5ff 100%)' : undefined,
                    color: activeTab === 'support' ? '#1d1d1f' : undefined
                  }}
                >
                  Support
                </TabsTrigger>
                <TabsTrigger 
                  value="lead" 
                  className="text-sm sm:text-base py-3.5 px-4 rounded-full font-semibold transition-all duration-300 data-[state=active]:shadow-xl data-[state=inactive]:bg-white/80 data-[state=inactive]:backdrop-blur-sm data-[state=inactive]:text-[#4a4a4a] data-[state=inactive]:hover:bg-white data-[state=inactive]:hover:shadow-md border border-transparent data-[state=inactive]:border-gray-200"
                  style={{
                    background: activeTab === 'lead' ? 'linear-gradient(135deg, #ffffff 0%, #fff5f9 50%, #f8f5ff 100%)' : undefined,
                    color: activeTab === 'lead' ? '#1d1d1f' : undefined
                  }}
                >
                  Lead Capture
                </TabsTrigger>
                <TabsTrigger 
                  value="faq" 
                  className="text-sm sm:text-base py-3.5 px-4 rounded-full font-semibold transition-all duration-300 data-[state=active]:shadow-xl data-[state=inactive]:bg-white/80 data-[state=inactive]:backdrop-blur-sm data-[state=inactive]:text-[#4a4a4a] data-[state=inactive]:hover:bg-white data-[state=inactive]:hover:shadow-md border border-transparent data-[state=inactive]:border-gray-200"
                  style={{
                    background: activeTab === 'faq' ? 'linear-gradient(135deg, #ffffff 0%, #fff5f9 50%, #f8f5ff 100%)' : undefined,
                    color: activeTab === 'faq' ? '#1d1d1f' : undefined
                  }}
                >
                  FAQ
                </TabsTrigger>
                <TabsTrigger 
                  value="upsell" 
                  className="text-sm sm:text-base py-3.5 px-4 rounded-full font-semibold transition-all duration-300 data-[state=active]:shadow-xl data-[state=inactive]:bg-white/80 data-[state=inactive]:backdrop-blur-sm data-[state=inactive]:text-[#4a4a4a] data-[state=inactive]:hover:bg-white data-[state=inactive]:hover:shadow-md border border-transparent data-[state=inactive]:border-gray-200"
                  style={{
                    background: activeTab === 'upsell' ? 'linear-gradient(135deg, #ffffff 0%, #fff5f9 50%, #f8f5ff 100%)' : undefined,
                    color: activeTab === 'upsell' ? '#1d1d1f' : undefined
                  }}
                >
                  Upsell
                </TabsTrigger>
              </TabsList>

              {/* Sales Example */}
              <TabsContent value="sales">
                <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-10 border border-gray-100 min-h-[350px] sm:min-h-[380px]">
                  <div className="space-y-6">
                    <div className="flex justify-end">
                      <div className="max-w-[80%] bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-3xl rounded-tr-lg px-6 py-4 shadow-md">
                        <p className="text-sm sm:text-base">Do you have Nike Air Max 90 in stock?</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-[#E95C7B] to-[#9333EA] flex items-center justify-center shadow-md">
                          <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-semibold text-[#0C1445] text-sm sm:text-base">Chroney</span>
                        </div>
                        <div className="bg-gray-50 rounded-3xl rounded-tl-lg px-6 py-4 shadow-sm">
                          <div className="flex gap-4 items-start">
                            <img 
                              src={nikeAirMaxImage} 
                              alt="Nike Air Max 90" 
                              className="rounded-2xl max-w-[120px] shadow-md flex-shrink-0"
                            />
                            <div className="flex-1 flex flex-col gap-3">
                              <SequentialTypingText texts={[
                                "Yes! Nike Air Max 90 is available in sizes 7–11.",
                                "Would you like to see the color options or add it to your cart?"
                              ]} />
                              <motion.button
                                className="bg-gradient-to-r from-[#FF4D4D] to-[#9333EA] text-white text-sm font-semibold px-4 py-2 rounded-xl hover:opacity-90 transition-opacity shadow-md self-start"
                                initial={{ scale: 1 }}
                                animate={{
                                  scale: [1, 0.95, 1],
                                }}
                                transition={{
                                  duration: 0.3,
                                  repeat: Infinity,
                                  repeatDelay: 3,
                                  delay: 2
                                }}
                              >
                                Add to cart
                              </motion.button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Support Example */}
              <TabsContent value="support">
                <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-10 border border-gray-100 min-h-[350px] sm:min-h-[380px]">
                  <div className="space-y-6">
                    <div className="flex justify-end">
                      <div className="max-w-[80%] bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-3xl rounded-tr-lg px-6 py-4 shadow-md">
                        <p className="text-sm sm:text-base">Where's my recent order?</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-[#E95C7B] to-[#9333EA] flex items-center justify-center shadow-md">
                          <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-semibold text-[#0C1445] text-sm sm:text-base">Chroney</span>
                        </div>
                        <div className="bg-gray-50 rounded-3xl rounded-tl-lg px-6 py-4 shadow-sm">
                          <SequentialTypingText texts={[
                            "I can help with that.",
                            "Please share your order ID, or check your order status here."
                          ]} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Lead Capture Example */}
              <TabsContent value="lead">
                <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-10 border border-gray-100 min-h-[350px] sm:min-h-[380px]">
                  <div className="space-y-6">
                    <div className="flex justify-end">
                      <div className="max-w-[80%] bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-3xl rounded-tr-lg px-6 py-4 shadow-md">
                        <p className="text-sm sm:text-base">I'm interested in adding this chatbot to my website.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-[#E95C7B] to-[#9333EA] flex items-center justify-center shadow-md">
                          <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-semibold text-[#0C1445] text-sm sm:text-base">Chroney</span>
                        </div>
                        <div className="bg-gray-50 rounded-3xl rounded-tl-lg px-6 py-4 shadow-sm">
                          <SequentialTypingText texts={[
                            "That's great! Could you share your email or contact number so our team can help you set up Chroney?"
                          ]} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* FAQ Example */}
              <TabsContent value="faq">
                <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-10 border border-gray-100 min-h-[350px] sm:min-h-[380px]">
                  <div className="space-y-6">
                    <div className="flex justify-end">
                      <div className="max-w-[80%] bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-3xl rounded-tr-lg px-6 py-4 shadow-md">
                        <p className="text-sm sm:text-base">What can Chroney do for my business?</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-[#E95C7B] to-[#9333EA] flex items-center justify-center shadow-md">
                          <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-semibold text-[#0C1445] text-sm sm:text-base">Chroney</span>
                        </div>
                        <div className="bg-gray-50 rounded-3xl rounded-tl-lg px-6 py-4 shadow-sm">
                          <SequentialTypingText texts={[
                            "Chroney automates product inquiries, customer support, and lead capture — all through chat.",
                            "Want to see a quick demo of how it works?"
                          ]} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Upsell Example */}
              <TabsContent value="upsell">
                <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-10 border border-gray-100 min-h-[350px] sm:min-h-[380px]">
                  <div className="space-y-6">
                    <div className="flex justify-end">
                      <div className="max-w-[80%] bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-3xl rounded-tr-lg px-6 py-4 shadow-md">
                        <p className="text-sm sm:text-base">Tell me more about the React Infinity shoes.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-[#E95C7B] to-[#9333EA] flex items-center justify-center shadow-md">
                          <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-semibold text-[#0C1445] text-sm sm:text-base">Chroney</span>
                        </div>
                        <div className="bg-gray-50 rounded-3xl rounded-tl-lg px-6 py-4 shadow-sm">
                          <SequentialTypingText texts={[
                            "The Nike React Infinity features lightweight foam for extra comfort.",
                            "Customers who bought this also liked the Air Max 90. Want me to show it?"
                          ]} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        <section className="py-12 sm:py-20 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              <Card className="border-none shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-8 sm:p-10 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-blue-100 to-cyan-100 mb-4 sm:mb-6">
                    <Zap className="w-6 h-6 sm:w-7 sm:h-7 text-blue-600" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0C1445] mb-3 sm:mb-4">Sell more via chat.</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Recommend products and close deals directly in the conversation.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-8 sm:p-10 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100 mb-4 sm:mb-6">
                    <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 text-purple-600" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0C1445] mb-3 sm:mb-4">Support instantly, 24/7.</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Answer questions and resolve issues anytime, without delays.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-8 sm:p-10 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-green-100 to-emerald-100 mb-4 sm:mb-6">
                    <Users className="w-6 h-6 sm:w-7 sm:h-7 text-green-600" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0C1445] mb-3 sm:mb-4">Turn conversations into leads.</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Capture contact info and qualify prospects automatically.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Shopify Integration Section - Apple Inspired */}
        <section className="relative overflow-hidden bg-purple-50" style={{ padding: 'clamp(120px, 12vw, 160px) 1rem' }}>
          <div className="max-w-[960px] mx-auto text-center">
            {/* Heading */}
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-[clamp(2.5rem,5vw,3.5rem)] font-semibold text-[#1d1d1f] mb-6 tracking-tight leading-[1.1]"
              style={{ letterSpacing: '-0.01em' }}
            >
              Seamlessly integrated with <span className="bg-gradient-to-r from-[#FF4D4D] to-[#9333EA] bg-clip-text text-transparent">Shopify</span>.
            </motion.h2>
            
            {/* Subheading */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[clamp(1.125rem,2vw,1.5rem)] font-normal text-[#6e6e73] mb-12 max-w-[720px] mx-auto leading-relaxed"
              style={{ letterSpacing: '0.02em' }}
            >
              Connect AI Chroney to Shopify — sync products, track orders, and chat with customers instantly.
            </motion.p>
            
            {/* Shopify Products Screenshot Mockup */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative mt-12 mb-8"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden max-w-4xl mx-auto"
              >
                {/* Browser Header */}
                <div className="bg-gray-100 px-4 py-3 flex items-center gap-3 border-b border-gray-200">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="bg-white rounded-lg px-4 py-1.5 flex items-center gap-2 text-sm text-gray-500 border border-gray-200">
                      <img src={shopifyLogo} alt="Shopify" className="w-4 h-4" />
                      <span>your-store.myshopify.com/admin/products</span>
                    </div>
                  </div>
                </div>
                
                {/* Product Grid */}
                <div className="p-6 bg-gray-50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">Products</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-500">Synced with AI Chroney</span>
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                      { img: shopifyProduct1, name: "Summer Collection", price: "₹7,499" },
                      { img: shopifyProduct2, name: "Classic Accessories", price: "₹3,799" },
                      { img: shopifyProduct3, name: "Premium Wear", price: "₹10,899" },
                      { img: shopifyProduct4, name: "Designer Items", price: "₹16,799" }
                    ].map((product, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + idx * 0.1 }}
                        className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                      >
                        <div className="aspect-square overflow-hidden">
                          <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-3">
                          <p className="text-sm font-medium text-gray-800 truncate">{product.name}</p>
                          <p className="text-sm text-[#9333EA] font-semibold">{product.price}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
              
              {/* Floating AI Chroney Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, type: "spring" }}
                className="absolute -bottom-4 -right-4 sm:right-8"
              >
                <div className="bg-gradient-to-br from-[#E95C7B] to-[#9333EA] rounded-full p-3 shadow-xl">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              </motion.div>
            </motion.div>
            
            {/* Tagline */}
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-base text-[#86868b] tracking-wide"
              style={{ letterSpacing: '0.04em' }}
            >
              Built for D2C brands. 100% Shopify compatible.
            </motion.p>
          </div>
        </section>

        {/* AI Vista Showcase Section */}
        <section className="py-16 sm:py-24 px-4 bg-gradient-to-br from-blue-50 via-purple-50 to-white relative overflow-hidden">
          <div className="absolute inset-0">
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.4, 0.2]
              }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute top-20 right-1/4 w-72 h-72 bg-blue-200/40 rounded-full blur-3xl"
            />
            <motion.div
              animate={{ 
                scale: [1.2, 1, 1.2],
                opacity: [0.2, 0.4, 0.2]
              }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute bottom-20 left-1/4 w-72 h-72 bg-purple-200/40 rounded-full blur-3xl"
            />
          </div>
          
          <div className="max-w-6xl mx-auto relative">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 bg-white/80 backdrop-blur border border-purple-200 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6 shadow-sm"
              >
                <Eye className="w-4 h-4" />
                Visual Intelligence Platform
              </motion.div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0C1445] mb-4">
                AI <span className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">Vista</span>
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
                Visual AI for e-commerce. Find products with image search and generate stunning creative content.
              </p>
            </motion.div>

            {/* Split Animated Showcase */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch mb-10">
              {/* Visual Product Search Card */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative h-full"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-white rounded-3xl shadow-2xl p-6 border border-gray-100 overflow-hidden h-full flex flex-col"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <Search className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0C1445]">Visual Product Search</div>
                      <div className="text-xs text-gray-500">Find products with images</div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 items-center flex-1">
                    <motion.div 
                      className="relative w-28 h-28 rounded-xl overflow-hidden border-2 border-blue-200 flex-shrink-0"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <img src={sourceShoe} alt="Source" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-blue-500/10" />
                    </motion.div>
                    
                    <motion.div
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="text-blue-500"
                    >
                      <ArrowRight className="w-6 h-6" />
                    </motion.div>
                    
                    <div className="flex gap-3 flex-1">
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                        className="relative w-24 h-24 rounded-lg overflow-hidden border-2 border-green-400"
                      >
                        <img src={perfectMatch} alt="Match" className="w-full h-full object-cover" />
                        <div className="absolute bottom-0 left-0 right-0 bg-green-500 text-white text-[8px] px-1 py-0.5 font-semibold text-center">Perfect Match</div>
                      </motion.div>
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                        className="relative w-24 h-24 rounded-lg overflow-hidden border-2 border-purple-400"
                      >
                        <img src={similarMatch} alt="Similar" className="w-full h-full object-cover" />
                        <div className="absolute bottom-0 left-0 right-0 bg-purple-500 text-white text-[8px] px-1 py-0.5 font-semibold text-center">Similar Match</div>
                      </motion.div>
                    </div>
                  </div>
                  
                  <motion.div 
                    className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden"
                  >
                    <motion.div
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                      animate={{ width: ["0%", "100%"] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                    />
                  </motion.div>
                  <div className="flex justify-between mt-2 text-xs text-gray-500">
                    <span>Searching catalog...</span>
                    <span className="text-green-600 font-medium">2 matches found</span>
                  </div>
                </motion.div>
              </motion.div>

              {/* Vista Studio Card */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative h-full"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="bg-gradient-to-br from-slate-900 to-purple-900 rounded-3xl shadow-2xl p-6 border border-purple-500/30 overflow-hidden h-full flex flex-col"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center"
                    >
                      <Palette className="w-5 h-5 text-white" />
                    </motion.div>
                    <div>
                      <div className="font-semibold text-white">Vista Studio</div>
                      <div className="text-xs text-gray-400">AI-powered content creation</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 flex-1">
                    <motion.div 
                      className="relative rounded-xl overflow-hidden"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 }}
                    >
                      <img src={modelNecklace} alt="Generated" className="w-full h-full object-cover aspect-square" />
                      <motion.div 
                        className="absolute inset-0 bg-gradient-to-t from-amber-500/40 to-transparent"
                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <div className="absolute bottom-1 left-1 bg-amber-500 text-white text-[8px] px-1.5 py-0.5 rounded font-medium">AI Generated</div>
                    </motion.div>
                    <motion.div 
                      className="relative rounded-xl overflow-hidden"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 }}
                    >
                      <img src={modelRing} alt="Generated" className="w-full h-full object-cover aspect-square" />
                      <motion.div 
                        className="absolute inset-0 bg-gradient-to-t from-orange-500/40 to-transparent"
                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                      />
                      <div className="absolute bottom-1 left-1 bg-orange-500 text-white text-[8px] px-1.5 py-0.5 rounded font-medium">AI Generated</div>
                    </motion.div>
                  </div>
                  
                  <motion.div 
                    className="mt-4 flex items-center gap-2"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span className="text-xs text-gray-300">Generating premium portfolio...</span>
                  </motion.div>
                  <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                      animate={{ width: ["0%", "100%"] }}
                      transition={{ duration: 3, repeat: Infinity, repeatDelay: 1 }}
                    />
                  </div>
                </motion.div>
              </motion.div>
            </div>

            <div className="text-center">
              <Link href="/products/ai-vista">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:opacity-90 text-white text-base px-8 py-6 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 group"
                >
                  Explore AI Vista
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24 bg-gray-50 overflow-hidden">
          <div className="max-w-6xl mx-auto text-center px-4 mb-10 sm:mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0C1445] mb-6 sm:mb-8">
              Trusted by <span className="bg-gradient-to-r from-[#FF4D4D] to-[#9333EA] bg-clip-text text-transparent">Industry Leaders</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto">
              Powering conversations for leading brands across education, finance, and more
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-gray-50 to-transparent z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-gray-50 to-transparent z-10"></div>
            <div className="flex animate-scroll">
              <div className="flex gap-6 px-3">
                <span className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 font-semibold text-lg shadow-md hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap border border-purple-200">LG</span>
                <span className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 font-semibold text-lg shadow-md hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap border border-blue-200">Jaro Education</span>
                <span className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-100 to-rose-100 text-pink-700 font-semibold text-lg shadow-md hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap border border-pink-200">Liquiloans</span>
                <span className="px-6 py-3 rounded-full bg-gradient-to-r from-slate-100 to-gray-100 text-slate-700 font-semibold text-lg shadow-md hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap border border-slate-200">Meckavo Sports</span>
                <span className="px-6 py-3 rounded-full bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-700 font-semibold text-lg shadow-md hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap border border-teal-200">Liquibonds</span>
                <span className="px-6 py-3 rounded-full bg-gradient-to-r from-violet-100 to-purple-100 text-violet-700 font-semibold text-lg shadow-md hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap border border-violet-200">Symbiosis</span>
                <span className="px-6 py-3 rounded-full bg-gradient-to-r from-indigo-100 to-blue-100 text-indigo-700 font-semibold text-lg shadow-md hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap border border-indigo-200">Avinash College of Commerce</span>
              </div>
              <div className="flex gap-6 px-3">
                <span className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 font-semibold text-lg shadow-md hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap border border-purple-200">LG</span>
                <span className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 font-semibold text-lg shadow-md hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap border border-blue-200">Jaro Education</span>
                <span className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-100 to-rose-100 text-pink-700 font-semibold text-lg shadow-md hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap border border-pink-200">Liquiloans</span>
                <span className="px-6 py-3 rounded-full bg-gradient-to-r from-slate-100 to-gray-100 text-slate-700 font-semibold text-lg shadow-md hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap border border-slate-200">Meckavo Sports</span>
                <span className="px-6 py-3 rounded-full bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-700 font-semibold text-lg shadow-md hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap border border-teal-200">Liquibonds</span>
                <span className="px-6 py-3 rounded-full bg-gradient-to-r from-violet-100 to-purple-100 text-violet-700 font-semibold text-lg shadow-md hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap border border-violet-200">Symbiosis</span>
                <span className="px-6 py-3 rounded-full bg-gradient-to-r from-indigo-100 to-blue-100 text-indigo-700 font-semibold text-lg shadow-md hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap border border-indigo-200">Avinash College of Commerce</span>
              </div>
            </div>
          </div>
          <p className="mt-10 text-gray-400 text-sm text-center">and many more...</p>
        </section>

      </main>
      <Footer />
    </div>
  );
}
