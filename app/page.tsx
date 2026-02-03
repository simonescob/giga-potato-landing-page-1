'use client';

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#0E273C] font-sans">
      {/* Sticky CTA Bar */}
      <div className="sticky top-0 z-50 bg-[#4C5F6B] text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between py-3 gap-4">
            <div className="flex items-center gap-2">
              <span className="font-semibold">🚀 AI-first Sales: Transform Your B2B Sales Pipeline</span>
              <Badge className="bg-white text-[#4C5F6B]">Limited Time Offer</Badge>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                className="bg-white text-[#4C5F6B] hover:bg-gray-100 font-semibold"
                onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get Started Now
              </Button>
              <Button 
                variant="ghost" 
                className="text-white hover:bg-white/20"
                onClick={() => document.getElementById('preview')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Preview
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <Badge className="bg-[#4C5F6B] text-white mb-6">
                🎯 AI-Powered Sales Transformation
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                AI-first Sales: 2x Qualified Leads & 1.7x Closed-Won Rates in 90 Days
              </h1>
              <p className="text-xl text-[#4C5F6B] mb-8 max-w-2xl mx-auto lg:mx-0">
                Transform B2B lead scoring, outreach personalization, and pipeline forecasting with our revolutionary digital download.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  className="bg-[#4C5F6B] text-white hover:bg-[#0E273C] text-lg px-8 py-6 font-semibold"
                  onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Download Now - $197
                </Button>
                <Button 
                  variant="outline" 
                  className="border-[#4C5F6B] text-[#4C5F6B] hover:bg-[#4C5F6B] hover:text-white text-lg px-8 py-6 font-semibold"
                  onClick={() => document.getElementById('preview')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View Free Preview
                </Button>
              </div>
              <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 text-sm text-[#4C5F6B]">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <Image
                      key={i}
                      src={`https://i.pravatar.cc/40?img=${i}`}
                      alt={`Customer ${i}`}
                      width={40}
                      height={40}
                      className="rounded-full border-2 border-white"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p>250+ Sales Teams Trust Us</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-lg shadow-2xl overflow-hidden border-2 border-[#4C5F6B]">
                <div className="bg-[#4C5F6B] p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="text-white text-sm font-semibold">AI Lead Insights Dashboard</div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <p className="text-sm text-[#4C5F6B]">Total Leads</p>
                      <p className="text-2xl font-bold">12,847</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#4C5F6B]">Qualified Leads</p>
                      <p className="text-2xl font-bold text-green-600">3,241</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#4C5F6B]">Conversion Rate</p>
                      <p className="text-2xl font-bold">25.2%</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-[#F0F2F5] rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#4C5F6B] rounded-full flex items-center justify-center text-white font-bold">AC</div>
                        <div>
                          <p className="font-semibold">Acme Corp</p>
                          <p className="text-sm text-[#4C5F6B]">Enterprise Software</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">High Quality</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-[#F0F2F5] rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#4C5F6B] rounded-full flex items-center justify-center text-white font-bold">ST</div>
                        <div>
                          <p className="font-semibold">Stellar Tech</p>
                          <p className="text-sm text-[#4C5F6B]">SaaS Provider</p>
                        </div>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-800">Medium Quality</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-[#F0F2F5] rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#4C5F6B] rounded-full flex items-center justify-center text-white font-bold">GT</div>
                        <div>
                          <p className="font-semibold">Global Traders</p>
                          <p className="text-sm text-[#4C5F6B]">Manufacturing</p>
                        </div>
                      </div>
                      <Badge className="bg-red-100 text-red-800">Low Quality</Badge>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#4C5F6B]/10 rounded-full blur-3xl"></div>
              <div className="absolute -top-6 -left-6 w-48 h-48 bg-[#0E273C]/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F0F2F5]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-[#4C5F6B] text-white mb-4">✨ Core Features</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Why AI-first Sales Works</h2>
            <p className="text-xl text-[#4C5F6B] max-w-3xl mx-auto">
              Our comprehensive digital download includes everything you need to transform your B2B sales process
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "🎯",
                title: "AI-Powered Lead Scoring",
                description: "Identify high-quality leads with 92% accuracy using machine learning algorithms that analyze behavior patterns and engagement signals."
              },
              {
                icon: "📧",
                title: "Personalized Outreach",
                description: "Generate hyper-personalized emails and messages in seconds based on prospect data, industry trends, and pain points."
              },
              {
                icon: "📊",
                title: "Predictive Pipeline Forecasting",
                description: "Get accurate pipeline forecasts using AI that analyzes historical data and market conditions to predict revenue outcomes."
              },
              {
                icon: "⚡",
                title: "Automated Follow-Up",
                description: "Set up intelligent follow-up sequences that engage prospects at the right time with the right message."
              },
              {
                icon: "📈",
                title: "Performance Analytics",
                description: "Track key metrics in real-time with visual dashboards that show what's working and where to improve."
              },
              {
                icon: "🎓",
                title: "Comprehensive Training",
                description: "Access step-by-step guides and video tutorials to ensure you get the most out of every feature."
              }
            ].map((feature, index) => (
              <Card key={index} className="border-[#4C5F6B] hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 bg-[#4C5F6B] rounded-lg flex items-center justify-center text-2xl mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-[#4C5F6B]">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-[#4C5F6B] text-white mb-4">👥 Verified Customer Testimonials</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">What Sales Teams Are Saying</h2>
            <p className="text-xl text-[#4C5F6B] max-w-3xl mx-auto">
              Join hundreds of B2B sales teams who have transformed their pipelines
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "CEO, TechFlow Solutions",
                company: "TechFlow Solutions",
                avatar: "https://i.pravatar.cc/150?img=12",
                quote: "AI-first Sales transformed our lead scoring process. We've seen a 2x increase in qualified leads and our closed-won rate is up by 70%.",
                stars: 5
              },
              {
                name: "Michael Chen",
                role: "Sales Manager, Enterprise Systems",
                company: "Enterprise Systems",
                avatar: "https://i.pravatar.cc/150?img=25",
                quote: "The personalized outreach feature has saved us hours of manual work. Our response rates have increased by 45% in just 30 days.",
                stars: 5
              },
              {
                name: "Emily Rodriguez",
                role: "SDR Team Lead, Cloud Innovations",
                company: "Cloud Innovations",
                avatar: "https://i.pravatar.cc/150?img=33",
                quote: "Predictive pipeline forecasting has given us unprecedented visibility into our sales process. We're now able to make data-driven decisions with confidence.",
                stars: 5
              },
              {
                name: "David Kim",
                role: "VP of Sales, Digital Solutions",
                company: "Digital Solutions",
                avatar: "https://i.pravatar.cc/150?img=42",
                quote: "The training materials are comprehensive and easy to follow. Our team was up and running in less than a week.",
                stars: 4
              }
            ].map((testimonial, index) => (
              <Card key={index} className="border-[#4C5F6B] hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    {[...Array(testimonial.stars)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-[#4C5F6B] mb-6 italic">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-4">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      width={60}
                      height={60}
                      className="rounded-full border-2 border-[#4C5F6B]"
                    />
                    <div>
                      <p className="font-bold">{testimonial.name}</p>
                      <p className="text-sm text-[#4C5F6B]">{testimonial.role}</p>
                      <p className="text-sm text-[#4C5F6B]">{testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F0F2F5]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-[#4C5F6B] text-white mb-4">💲 Simple Pricing</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Choose Your Plan</h2>
            <p className="text-xl text-[#4C5F6B] max-w-3xl mx-auto">
              Flexible pricing options designed for sales teams of all sizes
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                name: "Starter",
                price: "$197",
                description: "Perfect for small sales teams looking to get started with AI",
                features: [
                  "AI-Powered Lead Scoring",
                  "Basic Outreach Personalization",
                  "Pipeline Forecasting",
                  "500 Monthly Lead Credits",
                  "Email Support",
                  "1 User License"
                ],
                buttonText: "Get Starter Plan",
                popular: false
              },
              {
                name: "Professional",
                price: "$397",
                description: "For growing sales teams that need more features and support",
                features: [
                  "All Starter Features",
                  "Advanced Outreach Personalization",
                  "Predictive Analytics",
                  "2,000 Monthly Lead Credits",
                  "Priority Email & Phone Support",
                  "5 User Licenses",
                  "Custom Integrations",
                  "API Access"
                ],
                buttonText: "Get Professional Plan",
                popular: true
              }
            ].map((plan, index) => (
              <Card 
                key={index} 
                className={`border-2 ${plan.popular ? 'border-[#0E273C] shadow-lg' : 'border-[#4C5F6B]'} hover:shadow-lg transition-shadow`}
              >
                <CardContent className="pt-6">
                  {plan.popular && (
                    <Badge className="bg-[#0E273C] text-white mb-4">Most Popular</Badge>
                  )}
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-[#4C5F6B]">/one-time</span>
                  </div>
                  <p className="text-[#4C5F6B] mb-6">{plan.description}</p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-[#4C5F6B]">
                        <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full text-lg py-6 font-semibold ${
                      plan.popular 
                        ? 'bg-[#0E273C] text-white hover:bg-[#4C5F6B]' 
                        : 'bg-[#4C5F6B] text-white hover:bg-[#0E273C]'
                    }`}
                  >
                    {plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Preview Section */}
      <section id="preview" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-[#4C5F6B] text-white mb-4">👀 Free Preview</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">See AI-first Sales in Action</h2>
              <p className="text-xl text-[#4C5F6B] mb-8">
                Get a taste of what AI-first Sales can do for your team with our free preview. See how our AI-powered features work in real-time.
              </p>
              <div className="space-y-6">
                {[
                  {
                    title: "Interactive Demo",
                    description: "Explore our dashboard and see how AI scores leads in real-time"
                  },
                  {
                    title: "Sample Reports",
                    description: "Download sample reports to see the kind of insights you'll get"
                  },
                  {
                    title: "Case Studies",
                    description: "Read detailed case studies of how other companies have succeeded"
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#4C5F6B] rounded-full flex items-center justify-center text-white font-bold mt-1">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-[#4C5F6B]">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <Button 
                  className="bg-[#4C5F6B] text-white hover:bg-[#0E273C] text-lg px-8 py-6 font-semibold"
                >
                  Get Free Preview Access
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-lg shadow-2xl overflow-hidden border-2 border-[#4C5F6B]">
                <div className="bg-[#4C5F6B] p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="text-white text-sm font-semibold">AI Sales Preview</div>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-[#F0F2F5] rounded-lg">
                      <p className="text-3xl font-bold text-green-600">2x</p>
                      <p className="text-sm text-[#4C5F6B]">Qualified Leads</p>
                    </div>
                    <div className="text-center p-4 bg-[#F0F2F5] rounded-lg">
                      <p className="text-3xl font-bold text-green-600">1.7x</p>
                      <p className="text-sm text-[#4C5F6B]">Closed-Won Rates</p>
                    </div>
                    <div className="text-center p-4 bg-[#F0F2F5] rounded-lg">
                      <p className="text-3xl font-bold text-green-600">90 Days</p>
                      <p className="text-sm text-[#4C5F6B]">To Results</p>
                    </div>
                    <div className="text-center p-4 bg-[#F0F2F5] rounded-lg">
                      <p className="text-3xl font-bold text-green-600">92%</p>
                      <p className="text-sm text-[#4C5F6B]">Lead Scoring Accuracy</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-[#F0F2F5] rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[#4C5F6B] rounded-full flex items-center justify-center text-white font-bold text-sm">📊</div>
                        <div>
                          <p className="font-semibold">Forecast Accuracy</p>
                          <p className="text-sm text-[#4C5F6B]">87% vs Industry 65%</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">22% Better</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-[#F0F2F5] rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[#4C5F6B] rounded-full flex items-center justify-center text-white font-bold text-sm">📈</div>
                        <div>
                          <p className="font-semibold">Revenue Growth</p>
                          <p className="text-sm text-[#4C5F6B]">45% Increase</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Excellent</Badge>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#4C5F6B]/10 rounded-full blur-3xl"></div>
              <div className="absolute -top-6 -left-6 w-48 h-48 bg-[#0E273C]/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0E273C] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-white text-[#0E273C] mb-4">🚀 Limited Time Offer</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to Transform Your B2B Sales?</h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Join 250+ sales teams who have already 2x'd their qualified leads and 1.7x'd their closed-won rates with AI-first Sales.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              className="bg-[#4C5F6B] text-white hover:bg-[#F0F2F5] hover:text-[#0E273C] text-lg px-8 py-6 font-semibold"
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get AI-first Sales - $197
            </Button>
            <Button 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-[#0E273C] text-lg px-8 py-6 font-semibold"
              onClick={() => document.getElementById('preview')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Free Preview
            </Button>
          </div>
          <p className="mt-8 text-sm text-gray-400">
            30-Day Money-Back Guarantee • Instant Download • Lifetime Updates
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-[#4C5F6B] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">AI-first Sales</h3>
              <p className="text-gray-300 mb-4">
                Transform your B2B sales process with AI-powered lead scoring, outreach personalization, and pipeline forecasting.
              </p>
              <div className="flex gap-4">
                {['twitter', 'linkedin', 'facebook', 'instagram'].map((social) => (
                  <div key={social} className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                    <span className="text-sm">{social.charAt(0).toUpperCase() + social.slice(1)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                {['Features', 'Pricing', 'Preview', 'Case Studies', 'Testimonials'].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="text-gray-300 hover:text-white transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Resources</h4>
              <ul className="space-y-2">
                {['Documentation', 'Training', 'Blog', 'Support', 'FAQ'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-300 hover:text-white transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-2">
                <li className="text-gray-300">Email: support@aifirstsales.com</li>
                <li className="text-gray-300">Phone: +1 (555) 123-4567</li>
                <li className="text-gray-300">Address: 123 Sales Street, Tech City</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/20 text-center text-gray-300">
            <p>© 2024 AI-first Sales. All rights reserved.</p>
            <div className="flex justify-center gap-4 mt-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Refund Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
