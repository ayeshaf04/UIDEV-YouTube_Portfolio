document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links li');
    
    burger.addEventListener('click', () => {
        // Toggle Nav
        navLinks.classList.toggle('active');
        
        // Burger Animation
        burger.classList.toggle('toggle');
    });
    
    // Close mobile menu when clicking a nav item
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            burger.classList.remove('toggle');
        });
    });
    
    // Smooth Scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Update active nav link
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
    
    // Highlight active section in navigation
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        
        document.querySelectorAll('section').forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
    
    // Countdown Timer
    function updateCountdown() {
        // Set the date we're counting down to (next Friday at 5 PM)
        const now = new Date();
        const nextFriday = new Date();
        
        // Set to next Friday
        nextFriday.setDate(now.getDate() + (5 + 7 - now.getDay()) % 7);
        nextFriday.setHours(17, 0, 0, 0); // 5 PM
        
        // If today is Friday and it's before 5 PM
        if (now.getDay() === 5 && now.getHours() < 17) {
            nextFriday.setDate(now.getDate());
        }
        
        const distance = nextFriday - now;
        
        // Time calculations
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Display the result
        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
        
        // If the countdown is finished
        if (distance < 0) {
            clearInterval(countdownTimer);
            document.querySelector('.countdown').innerHTML = '<div class="countdown-ended">New video is live!</div>';
        }
    }
    
    // Update countdown every second
    updateCountdown();
    const countdownTimer = setInterval(updateCountdown, 1000);
    
    // Video Gallery
    const videoGallery = document.querySelector('.video-gallery');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Sample video data (replace with your actual videos)
    const videos = [
        {
            id: 1,
            title: 'My Most Popular Video',
            thumbnail: 'https://via.placeholder.com/300x169',
            views: '1.2M',
            date: '2 weeks ago',
            category: 'popular'
        },
        {
            id: 2,
            title: 'Latest Tutorial - Part 1',
            thumbnail: 'https://via.placeholder.com/300x169',
            views: '45K',
            date: '3 days ago',
            category: 'recent'
        },
        {
            id: 3,
            title: 'Funny Moments Compilation',
            thumbnail: 'https://via.placeholder.com/300x169',
            views: '856K',
            date: '1 month ago',
            category: 'popular'
        },
        {
            id: 4,
            title: 'Getting Started Guide',
            thumbnail: 'https://via.placeholder.com/300x169',
            views: '120K',
            date: '2 months ago',
            category: 'all'
        },
        {
            id: 5,
            title: 'Latest Tutorial - Part 2',
            thumbnail: 'https://via.placeholder.com/300x169',
            views: '32K',
            date: '1 day ago',
            category: 'recent'
        },
        {
            id: 6,
            title: 'Q&A Session',
            thumbnail: 'https://via.placeholder.com/300x169',
            views: '78K',
            date: '3 weeks ago',
            category: 'all'
        }
    ];
    
    // Display all videos initially
    displayVideos(videos);
    
    // Filter videos
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.dataset.filter;
            
            if (filter === 'all') {
                displayVideos(videos);
            } else {
                const filteredVideos = videos.filter(video => video.category === filter);
                displayVideos(filteredVideos);
            }
        });
    });
    
    function displayVideos(videosToDisplay) {
        videoGallery.innerHTML = '';
        
        videosToDisplay.forEach(video => {
            const videoCard = document.createElement('div');
            videoCard.className = 'video-card';
            videoCard.innerHTML = `
                <div class="video-thumbnail">
                    <img src="${video.thumbnail}" alt="${video.title}">
                    <div class="play-btn">
                        <i class="fas fa-play"></i>
                    </div>
                </div>
                <div class="video-info">
                    <h3>${video.title}</h3>
                    <div class="video-meta">
                        <span>${video.views} views</span>
                        <span>${video.date}</span>
                    </div>
                </div>
            `;
            
            videoCard.addEventListener('click', () => {
                // In a real implementation, this would open the video
                alert(`Playing: ${video.title}`);
            });
            
            videoGallery.appendChild(videoCard);
        });
    }
    
    // Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if (!name || !email || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        // In a real implementation, you would send this data to a server
        console.log('Form submitted:', { name, email, message });
        
        // Show success message
        alert('Thank you for your message! I will get back to you soon.');
        
        // Reset form
        contactForm.reset();
    });
});