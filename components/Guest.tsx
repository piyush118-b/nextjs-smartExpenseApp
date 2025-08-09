import { SignInButton } from '@clerk/nextjs';

const quotes = [
  {
    text: "The art is not in making money, but in keeping it.",
    author: "Proverb"
  },
  {
    text: "Beware of little expenses; a small leak will sink a great ship.",
    author: "Benjamin Franklin"
  },
  {
    text: "It's not how much money you make, but how much money you keep.",
    author: "Robert Kiyosaki"
  },
  {
    text: "The goal isn't more money. The goal is living life on your terms.",
    author: "Chris Brogan"
  }
];

const features = [
  {
    icon: '📊',
    title: 'Smart Analytics',
    description: 'Get deep insights into your spending patterns with beautiful visualizations.'
  },
  {
    icon: '🤖',
    title: 'AI Assistant',
    description: 'Our AI helps you make better financial decisions with personalized advice.'
  },
  {
    icon: '🔒',
    title: 'Bank-Level Security',
    description: 'Your data is encrypted and protected with enterprise-grade security.'
  },
  {
    icon: '📱',
    title: 'Cross-Platform',
    description: 'Access your finances from any device, anywhere, anytime.'
  }
];

const testimonials = [
  {
    name: 'Alex J.',
    role: 'Freelancer',
    content: "This app completely transformed how I manage my finances. The AI insights helped me save 30% more each month!"
  },
  {
    name: 'Maria K.',
    role: 'Small Business Owner',
    content: "The expense categorization is incredibly accurate. I've tried many apps, but this one stands out."
  },
  {
    name: 'David T.',
    role: 'Student',
    content: "Perfect for tracking my budget as a student. The interface is clean and super intuitive."
  }
];

const Guest = () => {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/10">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              Take Control of Your Finances
            </h1>
            
            <div className="mt-8 max-w-2xl mx-auto">
              <blockquote className="text-xl italic text-muted-foreground">
                "{randomQuote.text}"
                <footer className="mt-2 text-sm font-medium text-foreground">
                  — {randomQuote.author}
                </footer>
              </blockquote>
            </div>

            <div className="mt-12">
              <SignInButton>
                <button className="inline-flex items-center px-8 py-4 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all duration-200 transform hover:scale-105">
                  Start Your Journey
                  <svg className="ml-2 -mr-1 w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </SignInButton>
              
              <p className="mt-4 text-sm text-muted-foreground">
                No credit card required • 30-day free trial
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">
              Powerful Features for Your Financial Success
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-muted-foreground mx-auto">
              Everything you need to take control of your finances in one place
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <div key={index} className="pt-6">
                <div className="flow-root bg-card rounded-lg px-6 pb-8 h-full">
                  <div className="-mt-6">
                    <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-md shadow-lg">
                      <span className="text-3xl">{feature.icon}</span>
                    </div>
                    <h3 className="mt-4 text-lg font-medium text-foreground">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-base text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-foreground text-center mb-12">
            Trusted by Thousands
          </h2>
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-card p-6 rounded-lg shadow-sm border border-border/50">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                      {testimonial.name.charAt(0)}
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-sm font-medium text-foreground">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-muted-foreground">
                  "{testimonial.content}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-accent py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Ready to transform your financial life?
          </h2>
          <p className="mt-4 text-xl text-primary-foreground/90">
            Join thousands of users who have already taken control of their finances.
          </p>
          <div className="mt-8">
            <SignInButton>
              <button className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-primary bg-white hover:bg-gray-100 transition-colors duration-200">
                Get Started for Free
              </button>
            </SignInButton>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border/50">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-base text-muted-foreground">
              &copy; {new Date().getFullYear()} SmartExpense. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Guest;
