document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('trip-form');
    const plannerFormSection = document.getElementById('planner-form-section');
    const loadingSection = document.getElementById('loading-section');
    const resultSection = document.getElementById('result-section');
    const resetBtn = document.getElementById('reset-btn');
    const itineraryContent = document.getElementById('itinerary-content');
    const resultSubtitle = document.getElementById('result-subtitle');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const destination = document.getElementById('destination').value;
        const budget = document.getElementById('budget').value;
        const start = new Date(document.getElementById('start-date').value);
        const end = new Date(document.getElementById('end-date').value);
        
        // Basic validation
        if(start > end) {
            alert('End date must be after start date.');
            return;
        }

        const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
        
        // Update result subtitle
        resultSubtitle.textContent = `${destination} • ${days} Days • ${budget.charAt(0).toUpperCase() + budget.slice(1)} Budget`;

        // Start planning process
        startPlanningProcess(destination);
    });

    resetBtn.addEventListener('click', () => {
        resultSection.classList.add('hidden');
        plannerFormSection.classList.remove('hidden');
        form.reset();
        
        // Reset agents
        document.querySelectorAll('.agent-item').forEach(item => {
            item.className = 'agent-item pending';
        });
    });

    function startPlanningProcess(destination) {
        plannerFormSection.classList.add('hidden');
        loadingSection.classList.remove('hidden');

        const agents = [
            { id: 'agent-1', delay: 1500 },
            { id: 'agent-2', delay: 2000 },
            { id: 'agent-3', delay: 1800 },
            { id: 'agent-4', delay: 2500 },
            { id: 'agent-5', delay: 1500 }
        ];

        let currentDelay = 0;

        agents.forEach((agent, index) => {
            setTimeout(() => {
                // Set current to active
                const el = document.getElementById(agent.id);
                el.classList.remove('pending');
                el.classList.add('active');

                // Set previous to done
                if (index > 0) {
                    const prevEl = document.getElementById(agents[index - 1].id);
                    prevEl.classList.remove('active');
                    prevEl.classList.add('done');
                }

                // If it's the last one, finish it after its delay
                if (index === agents.length - 1) {
                    setTimeout(() => {
                        el.classList.remove('active');
                        el.classList.add('done');
                        showResults(destination);
                    }, agent.delay);
                }

            }, currentDelay);

            currentDelay += agent.delay;
        });
    }

    function showResults(destination) {
        loadingSection.classList.add('hidden');
        resultSection.classList.remove('hidden');

        // Generate dummy itinerary based on destination
        itineraryContent.innerHTML = `
            <div class="meta-info">
                <div class="meta-card">
                    <h4>✈️ Transport Details</h4>
                    <p>Outbound: Flight AI-842 (Direct)<br>Inbound: Flight AI-843<br>Local: 7-Day Metro Pass Recommended</p>
                </div>
                <div class="meta-card">
                    <h4>🏨 Accommodation</h4>
                    <p><strong>The Grand Plaza Hotel</strong><br>Downtown District<br>Rating: 4.8/5 (Breakfast Included)</p>
                </div>
            </div>

            <div class="itinerary-card">
                <div class="day-header">
                    <h3>Day 1: Arrival & Exploration</h3>
                    <span>Local Culture Guide & Logistics Specialist</span>
                </div>
                <div class="activity">
                    <div class="time">10:00 AM</div>
                    <div class="details">
                        <h4>Airport Transfer & Check-in</h4>
                        <p>Private transfer arranged to The Grand Plaza Hotel. Drop off luggage.</p>
                    </div>
                </div>
                <div class="activity">
                    <div class="time">01:00 PM</div>
                    <div class="details">
                        <h4>Welcome Lunch</h4>
                        <p>Authentic local cuisine at "Hidden Gem Eatery" near the hotel.</p>
                    </div>
                </div>
                <div class="activity">
                    <div class="time">03:30 PM</div>
                    <div class="details">
                        <h4>City Center Walking Tour</h4>
                        <p>Guided exploration of the historic downtown area.</p>
                    </div>
                </div>
            </div>

            <div class="itinerary-card">
                <div class="day-header">
                    <h3>Day 2: Deep Dive into Culture</h3>
                    <span>Curated by Local Culture Guide</span>
                </div>
                <div class="activity">
                    <div class="time">09:00 AM</div>
                    <div class="details">
                        <h4>Museum / Historical Site Visit</h4>
                        <p>Skip-the-line tickets booked. Recommended 2-3 hours.</p>
                    </div>
                </div>
                <div class="activity">
                    <div class="time">01:00 PM</div>
                    <div class="details">
                        <h4>Street Food Market</h4>
                        <p>Budget Analyst recommendation: Great value and authentic taste.</p>
                    </div>
                </div>
                <div class="activity">
                    <div class="time">07:00 PM</div>
                    <div class="details">
                        <h4>Dinner with a View</h4>
                        <p>Reserved table at Skyline Restaurant to watch the sunset over ${destination}.</p>
                    </div>
                </div>
            </div>
            
            <div class="meta-card" style="margin-top: 1.5rem; text-align: center; border-color: rgba(16, 185, 129, 0.3); background: rgba(16, 185, 129, 0.1);">
                <h4 style="color: var(--success);">💰 Budget Analyst Approved</h4>
                <p>This itinerary is currently <strong>12% under</strong> your selected budget threshold!</p>
            </div>
        `;
    }
});
