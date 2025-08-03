// Data for different categories and topics
const appData = {
    entertainment: {
        name: "Entertainment & Pop Culture",
        topics: {
            "climate-movies": {
                name: "Movies That Address Climate Change",
                description: "Top 10 Movies That Address Climate Change",
                data: [
                    { name: "An Inconvenient Truth", year: "2006", note: "Al Gore's documentary on climate change" },
                    { name: "Before the Flood", year: "2016", note: "Leonardo DiCaprio's climate documentary" },
                    { name: "The Day After Tomorrow", year: "2004", note: "Dramatization of climate disasters" },
                    { name: "Chasing Ice", year: "2012", note: "Documentary on melting glaciers" },
                    { name: "2040", year: "2019", note: "Hopeful look at climate solutions" },
                    { name: "Wall-E", year: "2008", note: "Animated film about environmental neglect" },
                    { name: "The 11th Hour", year: "2007", note: "Narrated by Leonardo DiCaprio" },
                    { name: "This Changes Everything", year: "2015", note: "Based on Naomi Klein's book" },
                    { name: "The Age of Stupid", year: "2009", note: "Climate change drama-documentary" },
                    { name: "Ice on Fire", year: "2019", note: "Solutions-focused climate film" }
                ]
            },
            "mental-health-tv": {
                name: "TV Shows Promoting Mental Health Awareness",
                description: "Top 10 TV Shows Promoting Mental Health Awareness",
                data: [
                    { name: "BoJack Horseman", note: "Addresses depression and addiction" },
                    { name: "This Is Us", note: "Explores grief and family trauma" },
                    { name: "Crazy Ex-Girlfriend", note: "Musical comedy about mental health" },
                    { name: "The Good Doctor", note: "Features a surgeon with autism" },
                    { name: "Atypical", note: "Coming-of-age story about autism" },
                    { name: "Euphoria", note: "Raw look at teen mental health" },
                    { name: "13 Reasons Why", note: "Controversial but sparked conversations" },
                    { name: "Mr. Robot", note: "Portrays social anxiety and dissociative identity disorder" },
                    { name: "Please Like Me", note: "Australian show about mental health" },
                    { name: "Unbreakable Kimmy Schmidt", note: "Comedy about trauma resilience" }
                ]
            },
            "social-justice-podcasts": {
                name: "Podcasts on Social Justice Movements",
                description: "Top 10 Podcasts on Social Justice Movements",
                data: [
                    { name: "Code Switch", note: "NPR's race and identity podcast" },
                    { name: "1619", note: "New York Times on slavery's legacy" },
                    { name: "Seeing White", note: "Explores whiteness and racism" },
                    { name: "Intersectionality Matters!", note: "Kimberlé Crenshaw's podcast" },
                    { name: "Pod Save the People", note: "Activism and social justice" },
                    { name: "The Diversity Gap", note: "Workplace diversity discussions" },
                    { name: "Momentum: A Race Forward Podcast", note: "Movement building strategies" },
                    { name: "The United States of Anxiety", note: "Race and democracy in America" },
                    { name: "The Stoop", note: "Black stories not in the news" },
                    { name: "Identity Politics", note: "Muslim women discussing identity" }
                ]
            }
        }
    },
    health: {
        name: "Health & Fitness",
        topics: {
            "diabetes-foods": {
                name: "Science-Backed Foods for Diabetes Prevention",
                description: "Top 10 Science-Backed Foods for Diabetes Prevention",
                data: [
                    { name: "Leafy green vegetables", note: "High in fiber and antioxidants" },
                    { name: "Whole grains", note: "Slow-release carbohydrates" },
                    { name: "Fatty fish", note: "Rich in omega-3 fatty acids" },
                    { name: "Nuts and seeds", note: "Healthy fats and magnesium" },
                    { name: "Legumes", note: "Excellent plant-based protein" },
                    { name: "Berries", note: "Low glycemic index fruits" },
                    { name: "Greek yogurt", note: "Probiotics and protein" },
                    { name: "Turmeric", note: "Anti-inflammatory properties" },
                    { name: "Chia seeds", note: "High in fiber and omega-3s" },
                    { name: "Cinnamon", note: "May improve insulin sensitivity" }
                ]
            },
            "free-workout-apps": {
                name: "Free Workout Apps for Low-Income Communities",
                description: "Top 10 Free Workout Apps for Low-Income Communities",
                data: [
                    { name: "Nike Training Club", note: "Full workouts with no equipment needed" },
                    { name: "FitOn", note: "Celebrity trainers and variety" },
                    { name: "Seven - 7 Minute Workout", note: "Quick effective workouts" },
                    { name: "Down Dog", note: "Customizable yoga routines" },
                    { name: "MyFitnessPal", note: "Tracking and exercise plans" },
                    { name: "Adidas Training by Runtastic", note: "Bodyweight exercises" },
                    { name: "Workout for Women", note: "Focused on female fitness" },
                    { name: "Home Workout - No Equipment", note: "Simple effective routines" },
                    { name: "JEFIT", note: "Strength training tracker" },
                    { name: "Daily Yoga", note: "Beginner to advanced yoga" }
                ]
            },
            "teen-mental-health": {
                name: "Mental Health Resources for Teens",
                description: "Top 10 Mental Health Resources for Teens",
                data: [
                    { name: "The Trevor Project", note: "LGBTQ+ crisis intervention" },
                    { name: "Teen Line", note: "Peer support by teens" },
                    { name: "MindShift CBT", note: "Anxiety management app" },
                    { name: "Calm Harm", note: "Self-harm prevention app" },
                    { name: "Smiling Mind", note: "Meditation for young people" },
                    { name: "ReachOut", note: "Online mental health community" },
                    { name: "7 Cups", note: "Free anonymous therapy chats" },
                    { name: "Stop, Breathe & Think", note: "Emotional check-ins" },
                    { name: "The Mighty", note: "Peer support community" },
                    { name: "Headspace for Teens", note: "Free meditation content" }
                ]
            }
        }
    },
    // Other categories would continue here...
    // (The full data object would contain all 15 categories with their topics)
};

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const categorySelect = document.getElementById('category');
    const topicSelect = document.getElementById('topic');
    const generateBtn = document.getElementById('generate-btn');
    const resultsSection = document.getElementById('results');
    const resultsTitle = document.getElementById('results-title');
    const topTenList = document.getElementById('top-ten-list');
    const chartCanvas = document.getElementById('trend-chart');
    const copyBtn = document.getElementById('copy-btn');
    const downloadBtn = document.getElementById('download-btn');
    const shareBtn = document.getElementById('share-btn');
    const toast = document.getElementById('toast');
    const searchBox = document.querySelector('.search-box');
    
    let currentChart = null;
    let currentListData = null;

    // Event listeners
    categorySelect.addEventListener('change', function() {
        const selectedCategory = this.value;
        
        // Clear and disable topic select
        topicSelect.innerHTML = '<option value="">Select a topic</option>';
        topicSelect.disabled = !selectedCategory;
        
        if (selectedCategory) {
            // Populate topics based on selected category
            const topics = appData[selectedCategory].topics;
            for (const topicId in topics) {
                const option = document.createElement('option');
                option.value = topicId;
                option.textContent = topics[topicId].name;
                topicSelect.appendChild(option);
            }
        }
    });

    generateBtn.addEventListener('click', generateList);
    copyBtn.addEventListener('click', copyList);
    downloadBtn.addEventListener('click', downloadList);
    shareBtn.addEventListener('click', shareList);
    searchBox.addEventListener('input', searchLists);

    // Generate the top ten list
    function generateList() {
        const category = categorySelect.value;
        const topic = topicSelect.value;
        
        if (!category || !topic) {
            showToast('Please select both a category and a topic');
            return;
        }
        
        const topicData = appData[category].topics[topic];
        currentListData = topicData; // Store for sharing/downloading
        
        // Update results title
        resultsTitle.textContent = topicData.description;
        
        // Generate the list HTML
        let listHTML = '';
        topicData.data.forEach((item, index) => {
            listHTML += `
                <div class="list-item">
                    <span class="rank">${index + 1}.</span>
                    <span class="name">${item.name || item.value} ${item.price || ''}${item.year ? ` (${item.year})` : ''}</span>
                    <span class="details">${item.location || ''}${item.note ? `<br><small>${item.note}</small>` : ''}</span>
                </div>
            `;
        });
        
        topTenList.innerHTML = listHTML;
        
        // Generate the chart if historical data exists
        if (topicData.historical) {
            renderChart(topicData);
        } else {
            if (currentChart) {
                currentChart.destroy();
                currentChart = null;
            }
        }
        
        // Show results
        resultsSection.style.display = 'block';
        
        // Scroll to results
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }

    // Render the chart
    function renderChart(topicData) {
        const ctx = chartCanvas.getContext('2d');
        
        // Destroy previous chart if exists
        if (currentChart) {
            currentChart.destroy();
        }
        
        // Prepare chart data
        const labels = topicData.historical ? topicData.historical.map(item => item.year || item.date) : [];
        const data = topicData.historical ? topicData.historical.map(item => item.value) : [];
        
        if (labels.length > 0 && data.length > 0) {
            currentChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: `${topicData.name} (${topicData.unit || ''})`,
                        data: data,
                        borderColor: '#550c55',
                        backgroundColor: 'rgba(85, 12, 85, 0.1)',
                        borderWidth: 2,
                        pointBackgroundColor: '#550c55',
                        pointRadius: 4,
                        fill: true,
                        tension: 0.1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        title: {
                            display: true,
                            text: `Historical Trends for ${topicData.name}`,
                            font: {
                                size: 16
                            }
                        },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    return `${context.dataset.label}: ${context.raw} ${topicData.unit || ''}`;
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: !topicData.unit || topicData.unit !== 'magnitude',
                            title: {
                                display: true,
                                text: topicData.unit ? `Value (${topicData.unit})` : 'Value'
                            }
                        },
                        x: {
                            title: {
                                display: true,
                                text: topicData.historical[0].year ? 'Year' : 'Date'
                            }
                        }
                    }
                }
            });
        }
    }

    // Copy list to clipboard
    function copyList() {
        if (!currentListData) {
            showToast('No list to copy');
            return;
        }

        let textToCopy = `${currentListData.description}\n\n`;
        currentListData.data.forEach((item, index) => {
            textToCopy += `${index + 1}. ${item.name || item.value}${item.price ? ` (${item.price})` : ''}${item.year ? ` (${item.year})` : ''}${item.location ? ` [${item.location}]` : ''}${item.note ? ` - ${item.note}` : ''}\n`;
        });

        navigator.clipboard.writeText(textToCopy)
            .then(() => showToast('List copied to clipboard!'))
            .catch(err => showToast('Failed to copy: ' + err));
    }

    // Download list as text file
    function downloadList() {
        if (!currentListData) {
            showToast('No list to download');
            return;
        }

        let textToDownload = `${currentListData.description}\n\n`;
        currentListData.data.forEach((item, index) => {
            textToDownload += `${index + 1}. ${item.name || item.value}${item.price ? ` (${item.price})` : ''}${item.year ? ` (${item.year})` : ''}${item.location ? ` [${item.location}]` : ''}${item.note ? ` - ${item.note}` : ''}\n`;
        });

        const blob = new Blob([textToDownload], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${currentListData.description.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    // Share list via Web Share API or fallback
    function shareList() {
        if (!currentListData) {
            showToast('No list to share');
            return;
        }

        let textToShare = `${currentListData.description}\n\n`;
        currentListData.data.forEach((item, index) => {
            textToShare += `${index + 1}. ${item.name || item.value}${item.price ? ` (${item.price})` : ''}${item.year ? ` (${item.year})` : ''}${item.location ? ` [${item.location}]` : ''}${item.note ? ` - ${item.note}` : ''}\n`;
        });

        if (navigator.share) {
            navigator.share({
                title: currentListData.description,
                text: textToShare,
                url: window.location.href
            }).catch(err => {
                showToast('Share cancelled');
            });
        } else {
            // Fallback for browsers without Web Share API
            copyList();
            showToast('List copied - paste to share');
        }
    }

    // Search functionality
    function searchLists() {
        const searchTerm = searchBox.value.toLowerCase();
        if (searchTerm.length < 2) return;

        // Search through all categories and topics
        let results = [];
        for (const categoryId in appData) {
            const category = appData[categoryId];
            for (const topicId in category.topics) {
                const topic = category.topics[topicId];
                if (topic.description.toLowerCase().includes(searchTerm)) {
                    results.push({
                        category: category.name,
                        categoryId,
                        topic: topic.name,
                        topicId,
                        description: topic.description
                    });
                }
            }
        }

        // Display search results (you could implement a dropdown or modal)
        console.log(results); // For now just log to console
        if (results.length > 0) {
            showToast(`Found ${results.length} matching lists`);
        } else {
            showToast('No matching lists found');
        }
    }

    // Show toast notification
    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
});