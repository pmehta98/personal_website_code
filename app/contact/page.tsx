import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export default function Contact() {
  return (
    <main className="animate-fade-in-up">
      <h1 className="text-4xl font-bold mb-8 text-neutral-900 dark:text-white">
        <span className="text-accent mr-2">*</span>
        <span>contact</span>
      </h1>
      
      <p className="text-neutral-600 dark:text-gray-400 mb-12 leading-relaxed">
        Feel free to reach out. I'm always open to conversations about technology and potential collaborations.
      </p>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
            <span className="text-accent mr-2">*</span> send a message
          </h2>
          
          <form className="space-y-6" action="https://formspree.io/f/xbdjyejg" method="POST">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-neutral-600 dark:text-gray-400 mb-2">
                name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-4 py-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-gray-500 focus:outline-none focus:border-accent transition-colors shadow-sm"
                placeholder="your name"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-600 dark:text-gray-400 mb-2">
                email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-gray-500 focus:outline-none focus:border-accent transition-colors shadow-sm"
                placeholder="your.email@example.com"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-neutral-600 dark:text-gray-400 mb-2">
                message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                className="w-full px-4 py-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-gray-500 focus:outline-none focus:border-accent transition-colors resize-none shadow-sm"
                placeholder="your message here..."
              />
            </div>
            
            <button
              type="submit"
              className="w-full px-6 py-3 bg-accent text-white font-semibold rounded hover:bg-accent/90 transition-colors"
            >
              send message
            </button>
          </form>
        </div>

        {/* Social Media Links */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
            <span className="text-accent mr-2">*</span> social media
          </h2>
          
          <div className="space-y-4">
            <Link
              href="mailto:pranavmehta98@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 border border-neutral-200 dark:border-neutral-800 rounded hover:border-accent/50 transition-colors group"
            >
              <div className="p-2 bg-neutral-100 dark:bg-neutral-900 rounded group-hover:bg-accent/10 transition-colors">
                <Mail className="w-5 h-5 text-neutral-600 dark:text-gray-400 group-hover:text-accent transition-colors" />
              </div>
              <div className="flex-1">
                <p className="text-neutral-900 dark:text-white font-medium capitalize">email</p>
                <p className="text-sm text-neutral-600 dark:text-gray-400">pranavmehta98@gmail.com</p>
              </div>
            </Link>

            <Link
              href="https://github.com/pmehta98"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 border border-neutral-200 dark:border-neutral-800 rounded hover:border-accent/50 transition-colors group"
            >
              <div className="p-2 bg-neutral-100 dark:bg-neutral-900 rounded group-hover:bg-accent/10 transition-colors">
                <Github className="w-5 h-5 text-neutral-600 dark:text-gray-400 group-hover:text-accent transition-colors" />
              </div>
              <div className="flex-1">
                <p className="text-neutral-900 dark:text-white font-medium capitalize">github</p>
                <p className="text-sm text-neutral-600 dark:text-gray-400">github.com/pmehta98</p>
              </div>
            </Link>

            <Link
              href="https://www.linkedin.com/in/pm0437g/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 border border-neutral-200 dark:border-neutral-800 rounded hover:border-accent/50 transition-colors group"
            >
              <div className="p-2 bg-neutral-100 dark:bg-neutral-900 rounded group-hover:bg-accent/10 transition-colors">
                <Linkedin className="w-5 h-5 text-neutral-600 dark:text-gray-400 group-hover:text-accent transition-colors" />
              </div>
              <div className="flex-1">
                <p className="text-neutral-900 dark:text-white font-medium capitalize">linkedin</p>
                <p className="text-sm text-neutral-600 dark:text-gray-400">linkedin.com/in/pm0437g</p>
              </div>
            </Link>

            <Link
              href="https://x.com/Pranav0437"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 border border-neutral-200 dark:border-neutral-800 rounded hover:border-accent/50 transition-colors group"
            >
              <div className="p-2 bg-neutral-100 dark:bg-neutral-900 rounded group-hover:bg-accent/10 transition-colors">
                <Twitter className="w-5 h-5 text-neutral-600 dark:text-gray-400 group-hover:text-accent transition-colors" />
              </div>
              <div className="flex-1">
                <p className="text-neutral-900 dark:text-white font-medium capitalize">𝕏</p>
                <p className="text-sm text-neutral-600 dark:text-gray-400">x.com/Pranav0437</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

