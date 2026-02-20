from flask import Flask, request, jsonify
import json
import random

app = Flask(__name__)

@app.route('/api/index', methods=['POST'])
def analyze_video():
    data = request.json
    task = data.get('task', 'analyze')
    
    # In a real-world scenario, you might send the transcript or audio to an AI
    # Here we simulate the AI processing of a "lecture"
    
    highlights = [
        {"time": "00:15 - 01:10", "title": "Core Concept: Visual Perception"},
        {"time": "03:45 - 04:30", "title": "Experimental Methodology"},
        {"time": "08:12 - 09:45", "title": "Conclusion and Q&A"}
    ]
    
    transcript = """
    <p><span style='color:#00E5FF'>[00:00]</span> Welcome to the Advanced AI Systems lecture.</p>
    <p><span style='color:#00E5FF'>[00:10]</span> Today we look at how neural networks process visual information.</p>
    <p><span style='color:#00E5FF'>[03:40]</span> Notice the variance in the gradient descent behavior here.</p>
    <p><span style='color:#00E5FF'>[08:00]</span> That concludes the main segment. Any questions?</p>
    """
    
    return jsonify({
        "status": "success",
        "highlights": highlights,
        "transcript": transcript
    })

# Add catch-all for local development
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def catch_all(path):
    return "Lectura AI Backend is Active"

if __name__ == '__main__':
    app.run(debug=True)
