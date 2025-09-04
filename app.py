import os
import logging
from flask import Flask, render_template, request, flash, redirect, url_for

# Set up logging
logging.basicConfig(level=logging.DEBUG)

# Create the app
app = Flask(__name__)
app.secret_key = os.environ.get("SESSION_SECRET", "dev-secret-key")

# Sample blog posts data
blog_posts = [
    {
        'id': 1,
        'title': 'The Future of Web Development: Trends to Watch in 2025',
        'excerpt': 'Discover the latest trends shaping web development, from AI integration to progressive web apps.',
        'content': '''
        <h3>Introduction</h3>
        <p>Web development continues to evolve at a rapid pace. As we progress through 2025, several key trends are emerging that will shape the future of how we build and interact with web applications.</p>
        
        <h3>AI-Powered Development</h3>
        <p>Artificial Intelligence is revolutionizing how developers write code, with tools that can generate, debug, and optimize code automatically. This trend is making development more efficient and accessible.</p>
        
        <h3>Progressive Web Apps (PWAs)</h3>
        <p>PWAs continue to bridge the gap between web and mobile applications, offering native app-like experiences through web browsers with offline capabilities and push notifications.</p>
        
        <h3>Serverless Architecture</h3>
        <p>The shift towards serverless computing is enabling developers to focus on code rather than infrastructure management, leading to more scalable and cost-effective solutions.</p>
        
        <h3>Conclusion</h3>
        <p>Staying ahead of these trends will be crucial for businesses looking to maintain a competitive edge in the digital landscape.</p>
        ''',
        'author': 'WisdomWeb Team',
        'date': '2025-01-15',
        'image': 'https://pixabay.com/get/gd93fd989552b0283f25034c666af6f0e0c635f3d2c50b05ef607d1f921e08343959a383091b4ab5c241a0cd9758c4bc617545856eb5664566b2e5474a59f32f0_1280.jpg'
    },
    {
        'id': 2,
        'title': 'SEO Best Practices for Modern Websites',
        'excerpt': 'Learn essential SEO strategies to improve your website\'s visibility and ranking in search engines.',
        'content': '''
        <h3>Understanding Modern SEO</h3>
        <p>Search Engine Optimization has evolved significantly over the years. Today's SEO is about creating valuable content that genuinely helps users while following technical best practices.</p>
        
        <h3>Technical SEO Fundamentals</h3>
        <p>Ensure your website has proper meta tags, structured data, fast loading times, and mobile responsiveness. These technical factors form the foundation of good SEO.</p>
        
        <h3>Content Strategy</h3>
        <p>Create high-quality, relevant content that addresses your audience's needs. Focus on user intent and provide comprehensive answers to common questions in your industry.</p>
        
        <h3>Local SEO</h3>
        <p>For businesses serving local markets, optimizing for local search is crucial. This includes Google My Business optimization and local keyword targeting.</p>
        ''',
        'author': 'SEO Specialist',
        'date': '2025-01-10',
        'image': 'https://pixabay.com/get/g2ac07816b1cc765cbe3397442317efe15a09403cdbb6328efa46db81ea726c2cbb0d2f795858b42e475ae35ef88f5561775d33be96323049db589839cada4fc5_1280.jpg'
    },
    {
        'id': 3,
        'title': 'Mobile App Development: Native vs Cross-Platform',
        'excerpt': 'Explore the pros and cons of different mobile app development approaches to make the right choice for your project.',
        'content': '''
        <h3>The Mobile Development Landscape</h3>
        <p>Choosing the right development approach for your mobile app is crucial for success. Let's examine the main options available today.</p>
        
        <h3>Native Development</h3>
        <p>Native apps offer the best performance and platform-specific features but require separate development for iOS and Android, increasing time and cost.</p>
        
        <h3>Cross-Platform Solutions</h3>
        <p>Frameworks like React Native and Flutter allow you to write once and deploy to multiple platforms, reducing development time while maintaining good performance.</p>
        
        <h3>Making the Right Choice</h3>
        <p>Consider your budget, timeline, target audience, and required features when deciding between native and cross-platform development.</p>
        ''',
        'author': 'Mobile Development Team',
        'date': '2025-01-05',
        'image': 'https://pixabay.com/get/g829c771f880e570ae36a3e0d4d377986516e4c9639908e7f5ee97090ac5f429be40770206d644d3550d1e047ce0e96c39f89b01d1b13024757eb69fe83ad1aee_1280.jpg'
    }
]

# Portfolio projects data
portfolio_projects = [
    {
        'id': 1,
        'title': 'E-Commerce Platform',
        'description': 'A full-featured e-commerce platform with payment integration, inventory management, and analytics.',
        'technologies': ['React', 'Node.js', 'MongoDB', 'Stripe'],
        'image': 'https://pixabay.com/get/gd93fd989552b0283f25034c666af6f0e0c635f3d2c50b05ef607d1f921e08343959a383091b4ab5c241a0cd9758c4bc617545856eb5664566b2e5474a59f32f0_1280.jpg',
        'category': 'Web Development'
    },
    {
        'id': 2,
        'title': 'Mobile Fitness App',
        'description': 'Cross-platform mobile app for fitness tracking with social features and workout plans.',
        'technologies': ['React Native', 'Firebase', 'Redux'],
        'image': 'https://pixabay.com/get/g829c771f880e570ae36a3e0d4d377986516e4c9639908e7f5ee97090ac5f429be40770206d644d3550d1e047ce0e96c39f89b01d1b13024757eb69fe83ad1aee_1280.jpg',
        'category': 'Mobile Development'
    },
    {
        'id': 3,
        'title': 'SEO Dashboard',
        'description': 'Comprehensive SEO analytics dashboard with keyword tracking and competitor analysis.',
        'technologies': ['Vue.js', 'Python', 'PostgreSQL', 'Chart.js'],
        'image': 'https://pixabay.com/get/g2ac07816b1cc765cbe3397442317efe15a09403cdbb6328efa46db81ea726c2cbb0d2f795858b42e475ae35ef88f5561775d33be96323049db589839cada4fc5_1280.jpg',
        'category': 'SEO Tools'
    },
    {
        'id': 4,
        'title': 'Educational Platform UI/UX',
        'description': 'Complete UI/UX design for an online learning platform focusing on user engagement and accessibility.',
        'technologies': ['Figma', 'Adobe XD', 'Prototyping'],
        'image': 'https://pixabay.com/get/g7d932f4841cdea16125590be8cdefc188f46ebf24e33924149f6f5f107838375193215bd51762ae51c1039293536498b610b9d0e0e40f9e42e3d60d2763d53bf_1280.jpg',
        'category': 'UI/UX Design'
    }
]

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/services')
def services():
    return render_template('services.html')

@app.route('/services/seo')
def seo():
    return render_template('seo.html')

@app.route('/services/web-development')
def web_development():
    return render_template('web-development.html')

@app.route('/services/app-development')
def app_development():
    return render_template('app-development.html')

@app.route('/services/ui-ux')
def ui_ux():
    return render_template('ui-ux.html')

@app.route('/blog')
def blog():
    return render_template('blog.html', posts=blog_posts)

@app.route('/blog/<int:post_id>')
def blog_post(post_id):
    post = next((post for post in blog_posts if post['id'] == post_id), None)
    if not post:
        flash('Blog post not found.', 'error')
        return redirect(url_for('blog'))
    return render_template('blog-post.html', post=post)

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/contact', methods=['GET', 'POST'])
def contact():
    if request.method == 'POST':
        name = request.form.get('name')
        email = request.form.get('email')
        service = request.form.get('service')
        message = request.form.get('message')
        
        # Basic validation
        if not all([name, email, message]):
            flash('Please fill in all required fields.', 'error')
        else:
            # In a real application, you would save this to a database or send an email
            flash(f'Thank you {name}! Your message has been received. We will contact you soon.', 'success')
            return redirect(url_for('contact'))
    
    return render_template('contact.html')

@app.route('/portfolio')
def portfolio():
    return render_template('portfolio.html', projects=portfolio_projects)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
