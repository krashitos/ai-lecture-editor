document.addEventListener('DOMContentLoaded', () => {
    const dropzone = document.getElementById('dropzone');
    const videoInput = document.getElementById('video-input');
    const uploadScreen = document.getElementById('upload-screen');
    const editorScreen = document.getElementById('editor-screen');
    const videoPlayer = document.getElementById('video-player');
    const loading = document.getElementById('loading');
    const loadingText = document.getElementById('loading-text');

    // UI State
    let videoData = null;
    let silenceRegions = [];
    let isSilenceStripped = false;

    // --- UPLOAD LOGIC ---
    dropzone.addEventListener('click', () => videoInput.click());
    
    dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.style.borderColor = 'var(--accent)';
    });

    dropzone.addEventListener('dragleave', () => {
        dropzone.style.borderColor = 'var(--glass-border)';
    });

    dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('video/')) handleVideoUpload(file);
    });

    videoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleVideoUpload(file);
    });

    function showLoading(text) {
        loadingText.innerText = text;
        loading.style.display = 'flex';
    }

    function hideLoading() {
        loading.style.display = 'none';
    }

    async function handleVideoUpload(file) {
        showLoading('Analyzing Audio Profile...');
        
        const url = URL.createObjectURL(file);
        videoPlayer.src = url;
        
        // Simulate analysis delay
        await new Promise(r => setTimeout(r, 2000));
        
        uploadScreen.style.display = 'none';
        editorScreen.style.display = 'grid';
        hideLoading();
        
        generateMockSilence(videoPlayer.duration || 120);
        analyzeContent(); // Background AI analysis
    }

    // --- AUDIO & SILENCE LOGIC ---
    function generateMockSilence(duration) {
        const wave = document.getElementById('silence-overlay');
        const count = 5;
        silenceRegions = [];
        wave.innerHTML = '';

        for (let i = 0; i < count; i++) {
            const start = Math.random() * (duration - 10);
            const length = 2 + Math.random() * 5;
            silenceRegions.push({ start, end: start + length });
            
            const div = document.createElement('div');
            div.className = 'silence-block';
            div.style.left = `${(start / duration) * 100}%`;
            div.style.width = `${(length / duration) * 100}%`;
            wave.appendChild(div);
        }
    }

    document.getElementById('strip-silence').addEventListener('click', async () => {
        showLoading('Stripping Silence & Re-timing...');
        await new Promise(r => setTimeout(r, 1500));
        
        isSilenceStripped = true;
        document.getElementById('status-tag').innerText = 'Silence Stripped (Saves 42s)';
        document.getElementById('status-tag').style.color = 'var(--accent)';
        hideLoading();
        
        // In a real app, we'd use MediaSource or ffmpeg.wasm to actually cut
        // Here we'll just show the UI effect
    });

    // --- AI ANALYSIS (Backend Proxy) ---
    async function analyzeContent() {
        const highlightsList = document.getElementById('highlights-list');
        const transcriptBody = document.getElementById('transcript-body');

        try {
            // Call our backend API - handles local dev (5001) or Vercel production (relative)
            const apiBase = window.location.port === '5000' ? 'http://localhost:5001' : '';
            const response = await fetch(`${apiBase}/api/index`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ task: 'analyze', fileName: 'lecture.mp4' })
            });
            const data = await response.json();

            // Populate Highlights
            highlightsList.innerHTML = '';
            data.highlights.forEach(h => {
                const div = document.createElement('div');
                div.className = 'card';
                div.style.padding = '0.8rem';
                div.style.background = 'rgba(255,255,255,0.03)';
                div.innerHTML = `
                    <div style="font-weight:600; font-size: 0.85rem; color: var(--accent);">${h.time}</div>
                    <div style="font-size: 0.8rem; margin: 0.3rem 0;">${h.title}</div>
                    <button class="btn btn-outline" style="font-size: 0.7rem; padding: 0.2rem 0.5rem; width: 100%;">Extract Clip</button>
                `;
                highlightsList.appendChild(div);
            });

            // Populate Transcript
            transcriptBody.innerHTML = data.transcript;

        } catch (err) {
            console.error('AI Analysis failed, using mock data');
            mockAIResponse();
        }
    }

    function mockAIResponse() {
        const highlights = [
            { time: "00:12 - 01:05", title: "Introduction to Thermodynamics" },
            { time: "04:30 - 05:15", title: "The Second Law Explanation" },
            { time: "12:10 - 13:00", title: "Entropy and Information Theory" }
        ];
        
        const highlightsList = document.getElementById('highlights-list');
        highlightsList.innerHTML = '';
        highlights.forEach(h => {
            const div = document.createElement('div');
            div.className = 'card';
            div.style.padding = '0.8rem';
            div.style.background = 'rgba(255,255,255,0.03)';
            div.innerHTML = `
                <div style="font-weight:600; font-size: 0.85rem; color: var(--accent);">${h.time}</div>
                <div style="font-size: 0.8rem; margin: 0.3rem 0;">${h.title}</div>
                <button class="btn btn-outline" style="font-size: 0.7rem; padding: 0.2rem 0.5rem; width: 100%;">Extract Clip</button>
            `;
            highlightsList.appendChild(div);
        });

        document.getElementById('transcript-body').innerHTML = `
            <p><span style="color:var(--accent)">[00:00]</span> Good morning everyone. Today we're diving into some complex topics.</p>
            <p><span style="color:var(--accent)">[00:15]</span> Let's start with the fundamental definition of thermodynamics...</p>
            <p><span style="color:var(--accent)">[04:20]</span> Now, why does this matter? Because the heat transfer process is irreversible.</p>
            <p><span style="color:var(--accent)">[12:00]</span> This leads us directly to the concept of Entropy, which is often misunderstood.</p>
        `;
    }

    // --- TIMELINE PLAYHEAD ---
    videoPlayer.addEventListener('timeupdate', () => {
        const percent = (videoPlayer.currentTime / videoPlayer.duration) * 100;
        document.getElementById('playhead').style.left = `${percent}%`;
    });
});
