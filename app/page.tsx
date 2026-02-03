'use client';

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Sticky CTA Bar */}
      <div className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between py-3 gap-4">
            <div className="flex items-center gap-2">
              <span className="font-semibold">🚀 AI-first Sales: Transform Your B2B Sales Pipeline</span>
              <Badge className="bg-primary-foreground text-primary">Limited Time Offer</Badge>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button 
                className="bg-primary-foreground text-primary hover:bg-gray-100 font-semibold"
                onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get Started Now
              </Button>
              <Button 
                variant="ghost" 
                className="text-primary-foreground hover:bg-primary-foreground/20"
                onClick={() => document.getElementById('preview')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Preview
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <Badge className="bg-primary text-primary-foreground mb-6">
                🎯 AI-Powered Sales Transformation
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                AI-first Sales: 2x Qualified Leads & 1.7x Closed-Won Rates in 90 Days
              </h1>
              <p className="text-xl text-primary mb-8 max-w-2xl mx-auto lg:mx-0">
                Transform B2B lead scoring, outreach personalization, and pipeline forecasting with our revolutionary digital download.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  className="bg-primary text-primary-foreground hover:bg-foreground text-lg px-8 py-6 font-semibold"
                  onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Download Now - $197
                </Button>
                <Button 
                  variant="outline" 
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 py-6 font-semibold"
                  onClick={() => document.getElementById('preview')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View Free Preview
                </Button>
              </div>
              <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 text-sm text-primary">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <Image
                      key={i}
                      src={`https://i.pravatar.cc/40?img=${i}`}
                      alt={`Customer ${i}`}
                      width={40}
                      height={40}
                      className="rounded-full border-2 border-background"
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
              <div className="bg-card rounded-lg shadow-2xl overflow-hidden border-2 border-primary">
                <div className="bg-primary p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="text-primary-foreground text-sm font-semibold">AI Lead Insights Dashboard</div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <p className="text-sm text-primary">Total Leads</p>
                      <p className="text-2xl font-bold">12,847</p>
                    </div>
                    <div>
                      <p className="text-sm text-primary">Qualified Leads</p>
                      <p className="text-2xl font-bold text-green-600">3,241</p>
                    </div>
                    <div>
                      <p className="text-sm text-primary">Conversion Rate</p>
                      <p className="text-2xl font-bold">25.2%</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">AC</div>
                        <div>
                          <p className="font-semibold">Acme Corp</p>
                          <p className="text-sm text-primary">Enterprise Software</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">High Quality</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">ST</div>
                        <div>
                          <p className="font-semibold">Stellar Tech</p>
                          <p className="text-sm text-primary">SaaS Provider</p>
                        </div>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-800">Medium Quality</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">GT</div>
                        <div>
                          <p className="font-semibold">Global Traders</p>
                          <p className="text-sm text-primary">Manufacturing</p>
                        </div>
                      </div>
                      <Badge className="bg-red-100 text-red-800">Low Quality</Badge>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -top-6 -left-6 w-48 h-48 bg-foreground/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-primary text-primary-foreground mb-4">✨ Core Features</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Why AI-first Sales Works</h2>
            <p className="text-xl text-primary max-w-3xl mx-auto">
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
              <Card key={index} className="border-primary hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center text-2xl mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-primary">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-primary text-primary-foreground mb-4">👥 Verified Customer Testimonials</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">What Sales Teams Are Saying</h2>
            <p className="text-xl text-primary max-w-3xl mx-auto">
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
              <Card key={index} className="border-primary hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    {[...Array(testimonial.stars)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-primary mb-6 italic">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-4">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      width={60}
                      height={60}
                      className="rounded-full border-2 border-primary"
                    />
                    <div>
                      <p className="font-bold">{testimonial.name}</p>
                      <p className="text-sm text-primary">{testimonial.role}</p>
                      <p className="text-sm text-primary">{testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-primary text-primary-foreground mb-4">💲 Simple Pricing</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Choose Your Plan</h2>
            <p className="text-xl text-primary max-w-3xl mx-auto">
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
                className={`border-2 ${plan.popular ? 'border-foreground shadow-lg' : 'border-primary'} hover:shadow-lg transition-shadow`}
              >
                <CardContent className="pt-6">
                  {plan.popular && (
                    <Badge className="bg-foreground text-primary-foreground mb-4">Most Popular</Badge>
                  )}
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-primary">/one-time</span>
                  </div>
                  <p className="text-primary mb-6">{plan.description}</p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-primary">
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
                        ? 'bg-foreground text-primary-foreground hover:bg-primary' 
                        : 'bg-primary text-primary-foreground hover:bg-foreground'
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
      <section id="preview" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-primary text-primary-foreground mb-4">👀 Free Preview</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">See AI-first Sales in Action</h2>
              <p className="text-xl text-primary mb-8">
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
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold mt-1">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-primary">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <Button 
                  className="bg-primary text-primary-foreground hover:bg-foreground text-lg px-8 py-6 font-semibold"
                >
                  Get Free Preview Access
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-card rounded-lg shadow-2xl overflow-hidden border-2 border-primary">
                <div className="bg-primary p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="text-primary-foreground text-sm font-semibold">AI Sales Preview</div>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-secondary rounded-lg">
                      <p className="text-3xl font-bold text-green-600">2x</p>
                      <p className="text-sm text-primary">Qualified Leads</p>
                    </div>
                    <div className="text-center p-4 bg-secondary rounded-lg">
                      <p className="text-3xl font-bold text-green-600">1.7x</p>
                      <p className="text-sm text-primary">Closed-Won Rates</p>
                    </div>
                    <div className="text-center p-4 bg-secondary rounded-lg">
                      <p className="text-3xl font-bold text-green-600">90 Days</p>
                      <p className="text-sm text-primary">To Results</p>
                    </div>
                    <div className="text-center p-4 bg-secondary rounded-lg">
                      <p className="text-3xl font-bold text-green-600">92%</p>
                      <p className="text-sm text-primary">Lead Scoring Accuracy</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">📊</div>
                        <div>
                          <p className="font-semibold">Forecast Accuracy</p>
                          <p className="text-sm text-primary">87% vs Industry 65%</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">22% Better</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">📈</div>
                        <div>
                          <p className="font-semibold">Revenue Growth</p>
                          <p className="text-sm text-primary">45% Increase</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Excellent</Badge>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -top-6 -left-6 w-48 h-48 bg-foreground/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-foreground text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-primary-foreground text-foreground mb-4">🚀 Limited Time Offer</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to Transform Your B2B Sales?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join 250+ sales teams who have already 2x'd their qualified leads and 1.7x'd their closed-won rates with AI-first Sales.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              className="bg-primary text-primary-foreground hover:bg-secondary hover:text-foreground text-lg px-8 py-6 font-semibold"
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get AI-first Sales - $197
            </Button>
            <Button 
              variant="outline" 
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-foreground text-lg px-8 py-6 font-semibold"
              onClick={() => document.getElementById('preview')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Free Preview
            </Button>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            30-Day Money-Back Guarantee • Instant Download • Lifetime Updates
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">AI-first Sales</h3>
              <p className="text-muted-foreground mb-4">
                Transform your B2B sales process with AI-powered lead scoring, outreach personalization, and pipeline forecasting.
              </p>
               <div className="flex gap-4">
                {[
                  { name: 'twitter', icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                  ) },
                  { name: 'linkedin', icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  ) },
                  { name: 'facebook', icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  ) },
                  { name: 'instagram', icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                    </svg>
                  ) }
                ].map((social) => (
                  <a
                    key={social.name}
                    href={`https://${social.name}.com`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center hover:bg-primary-foreground/30 transition-colors"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                {['Features', 'Pricing', 'Preview', 'Case Studies', 'Testimonials'].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="text-muted-foreground hover:text-primary-foreground transition-colors">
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
                    <a href="#" className="text-muted-foreground hover:text-primary-foreground transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-2">
                <li className="text-muted-foreground">Email: support@aifirstsales.com</li>
                <li className="text-muted-foreground">Phone: +1 (555) 123-4567</li>
                <li className="text-muted-foreground">Address: 123 Sales Street, Tech City</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center text-muted-foreground">
            <p>© 2024 AI-first Sales. All rights reserved.</p>
            <div className="flex justify-center gap-4 mt-4">
              <a href="#" className="text-muted-foreground hover:text-primary-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="text-muted-foreground hover:text-primary-foreground transition-colors">Terms of Service</a>
              <a href="#" className="text-muted-foreground hover:text-primary-foreground transition-colors">Refund Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
