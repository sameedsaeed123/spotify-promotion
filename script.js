document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Reveal Elements on Scroll
    const reveal = () => {
        document.querySelectorAll('.reveal').forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) el.classList.add('active');
        });
    };
    window.addEventListener('scroll', reveal);
    reveal();

    // 2. Load Pricing Data from "Backend" (localStorage)
    const loadPricing = () => {
        const prices = JSON.parse(localStorage.getItem('pb_prices')) || {
            starter: "$59",
            silver: "$449",
            platinum: "$1,119"
        };
        if(document.getElementById('price-starter')) {
            document.getElementById('price-starter').innerText = prices.starter;
            document.getElementById('price-silver').innerText = prices.silver;
            document.getElementById('price-platinum').innerText = prices.platinum;
        }
    };
    loadPricing();

    // 3. Load Approved Testimonials
    const loadTestimonials = () => {
        const track = document.getElementById('testimonial-track');
        if (!track) return;
        
        const reviews = JSON.parse(localStorage.getItem('pb_reviews')) || [];
        const approved = reviews.filter(r => r.status === 'approved');
        
        if (approved.length > 0) {
            // In a real app, we'd clear and rebuild, but here we append new ones
            approved.forEach(rev => {
                const div = document.createElement('div');
                div.className = "testimonial-card";
                div.innerHTML = `
                    <div class="p-8 bg-white/[0.02] border border-white/10 rounded-3xl w-[350px] mx-4">
                        <p class="italic text-slate-300 mb-6">"${rev.text}"</p>
                        <p class="font-bold text-white">${rev.name}</p>
                    </div>
                `;
                track.prepend(div);
            });
        }
    };
    loadTestimonials();

    // 4. Handle Review Submission
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newReview = {
                id: Date.now(),
                name: document.getElementById('revName').value,
                text: document.getElementById('revText').value,
                status: 'pending'
            };
            
            const existing = JSON.parse(localStorage.getItem('pb_reviews')) || [];
            existing.push(newReview);
            localStorage.setItem('pb_reviews', JSON.stringify(existing));
            
            alert('Review submitted! It will appear once approved by admin.');
            reviewForm.reset();
        });
    }
});