import Link from 'next/link';

const Footer = () => {
  return (
    <footer className='relative overflow-hidden bg-gradient-to-br from-background/95 via-background/90 to-accent/5 border-t border-border/30'>
      {/* Gradient accent line */}
      <div className='absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-secondary'></div>

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-8'>
          {/* Logo and Tagline */}
          <div className='text-center md:text-left'>
            <div className='inline-flex items-center gap-2 mb-4'>
              <h2 className='text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'>
                SmartExpense
              </h2>
            </div>
            <p className='text-muted-foreground leading-relaxed max-w-sm'>
              Intelligent financial management powered by AI. Track your
              expenses, manage your budget, and gain insights into your spending
              patterns.
            </p>
          </div>

          {/* Navigation Links */}
          <div className='text-center md:text-left'>
            <h3 className='text-lg font-semibold text-foreground mb-4'>
              Quick Links
            </h3>
            <div className='flex flex-col space-y-3'>
              <Link
                href='/'
                className='group inline-flex items-center gap-2 text-muted-foreground hover:text-primary text-sm font-medium transition-colors duration-200'
              >
                <span className='w-1.5 h-1.5 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200'></span>
                Home
              </Link>
              <Link
                href='/about'
                className='group inline-flex items-center gap-2 text-muted-foreground hover:text-primary text-sm font-medium transition-colors duration-200'
              >
                <span className='w-1.5 h-1.5 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200'></span>
                About
              </Link>
              <Link
                href='/contact'
                className='group inline-flex items-center gap-2 text-muted-foreground hover:text-primary text-sm font-medium transition-colors duration-200'
              >
                <span className='w-1.5 h-1.5 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200'></span>
                Contact
              </Link>
            </div>
          </div>

          {/* Features */}
          <div className='text-center md:text-left'>
            <h3 className='text-lg font-semibold text-foreground mb-4'>
              Features
            </h3>
            <div className='space-y-3'>
              <div className='flex items-center gap-3 text-muted-foreground text-sm'>
                <div className='w-5 h-5 bg-gradient-to-br from-primary to-accent rounded-md flex items-center justify-center shadow-sm'>
                  <span className='text-primary-foreground text-xs'>🤖</span>
                </div>
                AI-Powered Insights
              </div>
              <div className='flex items-center gap-3 text-muted-foreground text-sm'>
                <div className='w-5 h-5 bg-gradient-to-br from-primary/80 to-accent/80 rounded-md flex items-center justify-center shadow-sm'>
                  <span className='text-primary-foreground text-xs'>✨</span>
                </div>
                Smart Categorization
              </div>
              <div className='flex items-center gap-3 text-muted-foreground text-sm'>
                <div className='w-5 h-5 bg-gradient-to-br from-accent to-primary rounded-md flex items-center justify-center shadow-sm'>
                  <span className='text-primary-foreground text-xs'>📊</span>
                </div>
                Analytics Dashboard
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className='w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-8'></div>

        {/* Copyright and Social */}
        <div className='flex flex-col md:flex-row justify-between items-center'>
          <div className='text-center md:text-left mb-4 md:mb-0'>
            <p className='text-muted-foreground text-sm'>
              &copy; {new Date().getFullYear()} SmartExpense. All rights reserved.
            </p>
          </div>

          <div className='flex items-center gap-4'>
            <div className='inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium'>
              <span className='w-1.5 h-1.5 bg-primary rounded-full animate-pulse'></span>
              Made by Piyush Bagdi
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
