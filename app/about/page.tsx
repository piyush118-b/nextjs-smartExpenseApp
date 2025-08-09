import Link from 'next/link';

const AboutPage = () => {
  return (
    <div className='min-h-screen bg-background text-foreground transition-colors duration-300'>
      {/* Hero Section */}
      <section className='relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background to-muted/30'>
        <div className='absolute inset-0 bg-grid-pattern opacity-5 dark:opacity-10' />
        <div className='relative max-w-4xl mx-auto text-center'>
          <div className='inline-flex items-center gap-2 bg-muted/80 text-sm font-medium px-3 py-1.5 rounded-full mb-6 backdrop-blur-sm border border-border/50'>
            <span className='w-2 h-2 bg-primary rounded-full' />
            AI-Powered Financial Management
          </div>
          <h1 className='text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight'>
            About{' '}
            <span className='bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'>
              SmartExpense
            </span>
          </h1>
          <p className='text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed'>
            Your intelligent companion for tracking expenses and managing your
            finances with cutting-edge AI-powered insights.
          </p>
          <div className='mt-8 flex flex-wrap justify-center gap-4'>
            <Link
              href='/sign-up'
              className='px-6 py-2.5 bg-gradient-to-r from-primary to-accent text-white text-sm font-medium rounded-md hover:opacity-90 transition-all shadow-sm hover:shadow-md transform hover:-translate-y-0.5'
            >
              Get Started
            </Link>
            <Link
              href='#features'
              className='px-6 py-2.5 text-sm font-medium rounded-md border border-border hover:bg-muted transition-colors'
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className='py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30'>
        <div className='max-w-4xl mx-auto'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl sm:text-4xl font-bold mb-4'>
              Transforming Financial Management with{' '}
              <span className='text-primary'>AI</span>
            </h2>
            <div className='w-16 h-1 bg-gradient-to-r from-primary to-accent mx-auto my-6' />
            <p className='text-muted-foreground max-w-3xl mx-auto leading-relaxed'>
              At SmartExpense, we leverage cutting-edge artificial intelligence to
              revolutionize how individuals achieve financial wellness. Our AI
              analyzes your spending patterns to deliver personalized
              recommendations and actionable insights.
            </p>
          </div>
          
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mt-12'>
            {[
              { value: '10K+', label: 'Active Users', color: 'from-primary/10 to-primary/5' },
              { value: '₹2Cr+', label: 'Money Tracked', color: 'from-accent/10 to-accent/5' },
              { value: '99%', label: 'Satisfaction', color: 'from-primary/10 to-accent/10' }
            ].map((stat, index) => (
              <div 
                key={index}
                className={`p-6 rounded-xl border bg-gradient-to-br ${stat.color} border-border/50 backdrop-blur-sm`}
              >
                <div className='text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'>
                  {stat.value}
                </div>
                <div className='text-muted-foreground font-medium'>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id='features' className='py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background'>
        <div className='max-w-6xl mx-auto'>
          <div className='text-center mb-16'>
            <div className='inline-flex items-center gap-2 bg-muted/80 text-sm font-medium px-3 py-1.5 rounded-full mb-6 mx-auto backdrop-blur-sm border border-border/50'>
              <span className='w-2 h-2 bg-primary rounded-full' />
              Features
            </div>
            <h2 className='text-3xl sm:text-4xl font-bold mb-6'>
              Why Choose{' '}
              <span className='bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'>
                SmartExpense?
              </span>
            </h2>
            <div className='w-16 h-1 bg-gradient-to-r from-primary to-accent mx-auto my-6' />
            <p className='text-muted-foreground max-w-2xl mx-auto'>
              Discover the features that make SmartExpense the best choice for
              managing your finances.
            </p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {[
              {
                title: 'Smart Tracking',
                description: 'Automatically categorize and track your expenses with our intelligent AI system.',
                icon: (
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2'
                  />
                )
              },
              {
                title: 'AI Insights',
                description: 'Get personalized financial insights and recommendations based on your spending habits.',
                icon: (
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M13 7h8m0 0v8m0-8l-8 8-4-4-6 6'
                  />
                )
              },
              {
                title: 'Time Saving',
                description: 'Save hours of manual work with our automated expense tracking and reporting.',
                icon: (
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
                  />
                )
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className='p-6 rounded-xl border bg-card hover:border-primary/30 transition-colors group'
              >
                <div className='w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors'>
                  <svg
                    className='w-5 h-5 text-primary'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    {feature.icon}
                  </svg>
                </div>
                <h3 className='text-lg font-semibold mb-2'>{feature.title}</h3>
                <p className='text-muted-foreground text-sm'>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className='py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden'>
        <div className='absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/5 to-accent/5 rounded-full blur-2xl -mr-32 -mt-32' />
        <div className='absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-br from-accent/5 to-primary/5 rounded-full blur-2xl -ml-32 -mb-32' />

        <div className='max-w-4xl mx-auto relative z-10'>
          <div className='text-center mb-12'>
            <div className='inline-flex items-center gap-2 bg-muted/80 text-sm font-medium px-3 py-1.5 rounded-full mb-6 mx-auto backdrop-blur-sm border border-border/50'>
              <span className='w-2 h-2 bg-primary rounded-full' />
              Our Story
            </div>
            <h2 className='text-3xl sm:text-4xl font-bold mb-4'>
              Built for the{' '}
              <span className='text-primary'>Future</span>
            </h2>
            <div className='w-16 h-1 bg-gradient-to-r from-primary to-accent mx-auto my-6' />
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-8 items-center'>
            <div className='space-y-6'>
              <p className='text-muted-foreground leading-relaxed'>
                SmartExpense was born from the vision of creating truly
                intelligent financial management tools. Our team of financial
                experts, data scientists, and technologists came together to
                solve a critical problem: making personal finance management
                smarter, more intuitive, and more effective.
              </p>
              <p className='text-muted-foreground leading-relaxed'>
                Since our launch, we've helped thousands of users achieve
                better budgeting and improve their overall financial health
                through the power of artificial intelligence. Every feature is
                designed with user experience and financial wellness in mind.
              </p>
              <div className='flex items-center gap-4 pt-4'>
                <div className='flex -space-x-2'>
                  <div className='w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full border-2 border-background' />
                  <div className='w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-full border-2 border-background' />
                  <div className='w-10 h-10 bg-gradient-to-br from-primary/80 to-accent/80 rounded-full border-2 border-background' />
                </div>
                <div className='text-sm text-muted-foreground'>
                  <div className='font-medium'>Trusted by 10,000+ users</div>
                  <div>Join our growing community</div>
                </div>
              </div>
            </div>

            <div className='bg-card p-6 rounded-xl border border-border/50'>
              <div className='space-y-4'>
                {[
                  { text: 'Founded in 2024', color: 'from-primary/10 to-primary/5' },
                  { text: 'AI-First Approach', color: 'from-accent/10 to-accent/5' },
                  { text: 'Global Impact', color: 'from-primary/10 to-accent/10' },
                  { text: 'User-Centric Design', color: 'from-accent/5 to-primary/10' }
                ].map((item, index) => (
                  <div key={index} className='flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors'>
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${item.color}`} />
                    <div className='font-medium'>{item.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className='py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden'>
        <div className='absolute inset-0 bg-grid-pattern opacity-5 dark:opacity-10' />
        <div className='absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent' />

        <div className='max-w-4xl mx-auto text-center relative z-10'>
          <div className='inline-flex items-center gap-2 bg-muted/80 text-sm font-medium px-4 py-1.5 rounded-full mb-6 mx-auto backdrop-blur-sm border border-border/50'>
            <span className='w-2 h-2 bg-primary rounded-full animate-pulse' />
            Ready to Transform Your Finances?
          </div>

          <h2 className='text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight'>
            Take Control of Your{' '}
            <span className='bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'>
              Financial Future
            </span>
          </h2>

          <p className='text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed'>
            Join thousands of users who have already transformed their financial
            habits with SmartExpense. Start your journey towards smarter
            budgeting today.
          </p>

          <div className='flex flex-wrap justify-center gap-4'>
            <Link
              href='/sign-up'
              className='px-6 py-3 bg-gradient-to-r from-primary to-accent text-white font-medium rounded-md hover:opacity-90 transition-all shadow-sm hover:shadow-md transform hover:-translate-y-0.5'
            >
              Get Started Free
            </Link>
            <Link
              href='/contact'
              className='px-6 py-3 text-foreground font-medium rounded-md border border-border hover:bg-muted transition-colors'
            >
              Contact Us
            </Link>
          </div>

          <div className='mt-12 grid grid-cols-1 md:grid-cols-3 gap-8'>
            {[
              { value: 'Free', description: 'No credit card required', color: 'from-primary/10 to-primary/5' },
              { value: '24/7', description: 'AI-powered support', color: 'from-accent/10 to-accent/5' },
              { value: 'Instant', description: 'Setup in minutes', color: 'from-primary/10 to-accent/10' }
            ].map((item, index) => (
              <div key={index} className='p-4 rounded-xl border bg-card/50 backdrop-blur-sm'>
                <div className='text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2'>
                  {item.value}
                </div>
                <div className='text-sm text-muted-foreground'>{item.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
